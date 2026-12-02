import { createHash } from "node:crypto";
import { SITE_URL } from "@/data/site";
import { SKILL_DESCRIPTION, SKILL_MD, SKILL_NAME } from "@/lib/agent-skill";

export function GET() {
  return Response.json({
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [
      {
        name: SKILL_NAME,
        type: "skill-md",
        description: SKILL_DESCRIPTION,
        url: `${SITE_URL}/.well-known/agent-skills/${SKILL_NAME}/SKILL.md`,
        digest: `sha256:${createHash("sha256").update(SKILL_MD).digest("hex")}`,
      },
    ],
  });
}
