"use client";

import { useEffect, useRef } from "react";
import { dean, runup, shoal } from "@/lib/waves";

// Tangalle in the south-west monsoon: a long swell, a shorter one from the other side and a wind sea.
// Crossing trains of different periods make wave groups and surf beat, so no two sets arrive alike.
const BETA = 1 / 12; // the foreshore the swash runs up
const FAR = 140; // metres of sea tabulated out from the waterline
const STEP = 0.25;
const TAU = Math.PI * 2;
const WRAP = TAU * 64; // phases wrap here so floats keep their precision; the shader's spread repeats on it
const SWELLS = [
  { period: 11, height: 0.55, angle: 0.12, offset: 0 },
  { period: 8, height: 0.35, angle: -0.17, offset: 1.7 },
  { period: 6, height: 0.2, angle: 0.26, offset: 4.1 },
];
// Each train shoaled over a Dean beach, with its own swash length up the sand (Stockdon), in metres.
const TRAINS = SWELLS.map((t) => ({ ...shoal(t, dean, FAR, STEP), swash: runup(t.height, t.period, BETA).incident / BETA }));
const SEA = runup(Math.hypot(...SWELLS.map((s) => s.height)), 11, BETA);
const SETUP = SEA.setup / BETA;
const BEAT = SEA.infragravity / BETA / 2;
const REACH = SETUP + BEAT + Math.max(...TRAINS.map((t) => t.swash)) * 0.65; // the highest the water gets: wet sand below

const VERT = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;

// Per pixel: where it lies on the beach, the sum of the three trains there (height, slope, breaking),
// foam torn by noise, then the swash running up and draining off the sand.
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uTab;
uniform vec4 uTr[3];
uniform vec4 uRun;
uniform vec3 uGround,uSea;
uniform float uDark,uT,uScale,uW,uH,uN,uFar,uStep;
out vec4 o;
const float TAU=6.2831853,BETA=${BETA};
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){return .5*vn(p)+.3*vn(p*2.13+7.1)+.2*vn(p*4.37+3.3);}
float dean(float d){return max(min(d*BETA,.1*pow(max(d,0.),2./3.)),.02);}
vec4 tab(int r,float d){
  float fi=(uFar-d)/uStep;
  if(fi<=0.){vec4 a=texelFetch(uTab,ivec2(0,r),0);a.x+=fi*uStep*a.z;return a;}
  fi=min(fi,uN-1.);
  int i0=int(fi),i1=min(i0+1,int(uN)-1);
  return mix(texelFetch(uTab,ivec2(i0,r),0),texelFetch(uTab,ivec2(i1,r),0),fi-float(i0));
}
// Swash over one wave period: a quick run up, then a slow drain back down.
float saw(float u){return u<.3?sin(u/.3*1.5707963):pow(1.-(u-.3)/.7,1.6);}
void main(){
  float ppm=uRun.w;
  float x=gl_FragCoord.x*uScale,y=uH-gl_FragCoord.y*uScale,xm=x/ppm;
  float shore=uH*.66+uH*.03*cos((x/uW-.5)*3.1415927)+3.*sin(xm/180.*TAU+1.)*ppm;
  float d0=(shore-y)/ppm;
  // Beach cusps scallop the sand; a sandbar 42 m out, cut by rip channels, makes the outer break.
  float d=d0+(1.2*sin(xm/28.*TAU)+.7*sin(xm/71.*TAU+1.))*exp(-max(d0,0.)/6.);
  float rip=smoothstep(.75,.95,.5+.5*sin(xm/170.*TAU+.6));
  float h=max(dean(d)-.35*exp(-pow((d-42.)/9.,2.))*(1.-rip),.02);
  // Surf beat: the two long trains drift in and out of step, lifting the whole swash zone every half minute.
  float e=-d,base=uRun.x+uRun.y*cos((uTr[0].x-uTr[0].z)-(uTr[1].x-uTr[1].z)-(uTr[0].y-uTr[1].y)*xm);
  float ex=0.,ed=0.,F=1.,surf=0.,run=-1e9,tip=0.,sheen=0.;
  for(int i=0;i<3;i++){
    vec4 tr=uTr[i],r=tab(i,d);
    float fi=float(i),th=tr.x-tr.y*xm-r.x,c=th/TAU;
    // Directional spread: each crest is taller in some stretches, so it breaks in sections.
    float sp=.72+.28*sin(xm/53.+c*1.07992+fi)*sin(xm/131.-c*.49087+2.*fi);
    float Hi=sp*r.y,ratio=Hi/(.78*h),brk=smoothstep(.9,1.15,ratio)*smoothstep(0.,2.,d); // on the sand the swash takes over from the bore
    float a=.5*min(Hi,.78*h),q=.25*clamp(ratio,0.,1.),s1=sin(th),c1=cos(th);
    float g=a*(-s1-4.*q*s1*c1); // slope of a Stokes wave, steepening as it nears breaking
    ex-=g*tr.y;ed+=g*r.z;
    float u=fract(c),fw=clamp(fwidth(th)/TAU*1.5,.002,.2);
    float D=brk*max(smoothstep(1.-fw,1.,u),exp(-6.*u)); // a bore's sharp front and its fading wake
    float n=fbm(vec2(xm*.25+17.*fi,(d+.3*uT)*.5));
    F*=1.-smoothstep(0.,.3,D-(1.-n)*.9);
    surf=max(surf,brk);
    // Each train's swash tongue: a foamy edge while it climbs, glassy sand where it just drained.
    float us=fract((tr.x-tr.y*xm-tr.z)/TAU),rr=tr.w*(saw(us)-.35)*(.7+.3*sin(xm/23.+2.1*fi));
    float si=base+rr-e;
    float lace=smoothstep(.2,.6,fbm(vec2(xm*.18+9.*fi,e*.6+uT*.15)));
    tip=max(tip,exp(-max(si,0.)/1.5)*clamp(si*ppm+.5,0.,1.)*mix(.25,1.,max(1.-smoothstep(.2,.4,us),smoothstep(.85,1.,us)))*lace);
    sheen=max(sheen,si<0.?exp(si/1.2)*smoothstep(.25,.4,us)*(1.-smoothstep(.85,1.,us)):0.); // both fade at the wrap: no seam
    run=max(run,rr);
  }
  float fr=base+run; // setup, surf beat and the biggest swash: the water's reach
  float hw=max((d>1.?h:d*BETA)+fr*BETA,0.);
  float wet=smoothstep(uRun.z+1.5,uRun.z-1.5,e+(fbm(vec2(xm*.15,3.7))-.5)*3.);
  vec3 N=normalize(vec3(-3.*ex,-3.*ed,1.)),L=vec3(.15,.55,.82)/.9987;
  float shade=dot(N,L)-L.z,dk=uDark;
  vec3 G=uGround,S=uSea,turq=mix(S,vec3(.35,.8,.78),.5);
  vec3 deep=mix(mix(G,S,.5),mix(G,S,.22),dk),shal=mix(mix(G,turq,.35),mix(G,turq,.3),dk);
  vec3 dry=mix(G*vec3(.985,.955,.9),G+vec3(.045,.04,.03),dk),wetS=mix(G*vec3(.88,.84,.77),G+vec3(.012,.012,.01),dk);
  vec3 foamC=mix(vec3(1),mix(G,vec3(.86,.92,.9),.6),dk);
  vec3 sand=mix(dry,wetS,wet)+(hash(floor(gl_FragCoord.xy))-.5)*.025+sheen*.06;
  vec3 water=mix(mix(shal,deep,1.-exp(-hw/1.2)),foamC,.14*surf)+shade*mix(.35,.18,dk);
  vec3 col=mix(sand,water,1.-exp(-hw/.2));
  float foam=max((1.-F)*smoothstep(0.,.04,hw),tip);
  col=mix(col,foamC,foam*.92);
  float alpha=1.-smoothstep(uH*.78,uH,y);
  o=vec4(col*alpha,alpha);
}`;

// The bay seen from above, drawn by a WebGL2 shader on a canvas inside .sea (styles in globals.css):
// real wave trains shoaling over a sandbar, breaking into foam and running up wet sand.
// Without WebGL2 the canvas keeps its CSS gradient.
export function Sea() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const root = document.documentElement;
    const moving = root.classList.contains("motion");
    let W = 0;
    let H = 0;
    let t = 400 + Math.random() * 400; // seconds of sea already passed: each visit starts on a different set
    let frame = 0;
    let last = 0;
    let shown = true;
    let ink = { ground: [0.97, 0.96, 0.93], sea: [0.25, 0.45, 0.44], dark: 0 };
    let draw: (() => void) | null = null;
    let free = () => {};

    // Any CSS colour to 0-1 RGB, by painting it.
    const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    const rgb = (name: string, fallback: number[]) => {
      const v = getComputedStyle(root).getPropertyValue(name).trim();
      if (!v) return fallback;
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = v;
      probe.fillRect(0, 0, 1, 1);
      return [...probe.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((c) => c / 255);
    };
    const theme = () => {
      ink = { ground: rgb("--ground", ink.ground), sea: rgb("--sea", ink.sea), dark: root.dataset.theme === "dark" ? 1 : 0 };
    };

    const init = () => {
      const gl = cv.getContext("webgl2", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      });
      if (!gl) return null;
      const shader = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const vs = shader(gl.VERTEX_SHADER, VERT);
      const fs = shader(gl.FRAGMENT_SHADER, FRAG);
      const prog = gl.createProgram()!;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        if (!gl.isContextLost()) console.warn("Sea shader:", gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(prog));
        return null;
      }
      gl.useProgram(prog);

      // One row per train: phase, height and cross-shore wavenumber by distance from the waterline.
      const N = TRAINS[0].d.length;
      const data = new Float32Array(N * TRAINS.length * 4);
      TRAINS.forEach((tr, r) => {
        for (let j = 0; j < N; j++) data.set([tr.phase[j], tr.height[j], tr.ky[j], 0], (r * N + j) * 4);
      });
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, N, TRAINS.length, 0, gl.RGBA, gl.FLOAT, data);

      const u = (n: string) => gl.getUniformLocation(prog, n);
      const [uTr, uRun, uGround, uSea, uDark, uT, uScale, uW, uH] = [
        "uTr", "uRun", "uGround", "uSea", "uDark", "uT", "uScale", "uW", "uH",
      ].map(u);
      gl.uniform1i(u("uTab"), 0);
      gl.uniform1f(u("uN"), N);
      gl.uniform1f(u("uFar"), FAR);
      gl.uniform1f(u("uStep"), STEP);
      const tr = new Float32Array(12);
      free = () => {
        gl.deleteTexture(tex);
        gl.deleteProgram(prog);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
      cv.style.background = "none";

      return () => {
        if (!W || !H) return;
        TRAINS.forEach((s, i) => tr.set([(((s.w * t - s.offset) % WRAP) + WRAP) % WRAP, s.kx, s.total, s.swash], i * 4));
        gl.viewport(0, 0, cv.width, cv.height);
        gl.uniform4fv(uTr, tr);
        gl.uniform4f(uRun, SETUP, BEAT, REACH, (H * 0.66) / 120); // 120 m of sea above the waterline
        gl.uniform3fv(uGround, ink.ground);
        gl.uniform3fv(uSea, ink.sea);
        gl.uniform1f(uDark, ink.dark);
        gl.uniform1f(uT, t % 1000);
        gl.uniform1f(uScale, W / cv.width);
        gl.uniform1f(uW, W);
        gl.uniform1f(uH, H);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
    };

    const size = () => {
      W = cv.clientWidth;
      H = cv.clientHeight;
      const dpr = Math.min(devicePixelRatio, 1.25); // soft water needs few pixels
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      draw?.();
    };
    // 30 frames a second is plenty for water moving a few pixels a second, and halves the cost.
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      t += Math.min((now - last) / 1000, 0.1);
      last = now;
      draw?.();
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (draw && moving && shown && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const lost = (e: Event) => {
      e.preventDefault();
      draw = null;
      run();
      cv.style.background = "";
    };
    const restored = () => {
      draw = init();
      size();
      run();
    };

    theme();
    draw = init();
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      shown = e.isIntersecting;
      run();
    });
    io.observe(cv);
    const mo = new MutationObserver(() => {
      theme();
      draw?.();
    });
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    document.addEventListener("visibilitychange", run);
    cv.addEventListener("webglcontextlost", lost);
    cv.addEventListener("webglcontextrestored", restored);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", run);
      cv.removeEventListener("webglcontextlost", lost);
      cv.removeEventListener("webglcontextrestored", restored);
      free();
    };
  }, []);

  return <canvas ref={ref} />;
}
