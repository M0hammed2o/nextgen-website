import { mkdirSync, writeFileSync } from "node:fs";
import { buildRegister } from "../../src/content/register";
import { buildClientRegister, buildKnowledgeDoc } from "../../src/content/discoverability";
import { buildIndexData } from "../../src/content/index-builder";
import { buildRenderYaml } from "../../src/content/render-config";

writeFileSync("src/content/generated/index-data.ts", buildIndexData());
writeFileSync("render.yaml", buildRenderYaml());
writeFileSync("docs/CAPABILITY_REGISTER.md", buildRegister());
writeFileSync("docs/CLIENT_REGISTER.md", buildClientRegister());
writeFileSync("docs/BUSINESS_AGENT_KNOWLEDGE.md", buildKnowledgeDoc());
mkdirSync("docs/business-hub", { recursive: true });
writeFileSync("docs/business-hub/NEXTGEN_BUSINESS_AGENT.md", buildKnowledgeDoc(true));
console.log("register: wrote docs/CAPABILITY_REGISTER.md, docs/CLIENT_REGISTER.md, docs/BUSINESS_AGENT_KNOWLEDGE.md");
