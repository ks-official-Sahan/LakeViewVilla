"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import builtLoader from "@/lib/image-loader.mjs";

// next/image through Vercel's resizer first. That resizer is metered and answers 402 once its
// quota runs out, so a photo that fails to load switches to the copy resized at build (public/w/).
export function Img(props: ImageProps) {
  const [built, setBuilt] = useState(false);
  return (
    <Image
      {...props}
      loader={built ? builtLoader : undefined}
      onError={built ? props.onError : () => setBuilt(true)}
    />
  );
}
