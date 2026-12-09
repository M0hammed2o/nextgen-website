import type { LegalDoc } from "../types";
import { terms } from "./terms";
import { privacy } from "./privacy";
import { dataDeletion } from "./data-deletion";
import { cookies } from "./cookies";
import { acceptableUse } from "./acceptable-use";
import { responsibleAi } from "./responsible-ai";

export const legalDocs: LegalDoc[] = [terms, privacy, dataDeletion, cookies, acceptableUse, responsibleAi];

export const getLegalDoc = (path: string): LegalDoc | undefined => legalDocs.find((d) => d.path === path);

export { terms, privacy, dataDeletion, cookies, acceptableUse, responsibleAi };
