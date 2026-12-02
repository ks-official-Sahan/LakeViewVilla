import { SKILL_MD } from "@/lib/agent-skill";

export function GET() {
  return new Response(SKILL_MD, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
