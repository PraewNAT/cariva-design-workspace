import { prototypeComponents } from "../../../../../workspace/presentation/prototypeComponents";
const files = import.meta.glob<string>(["./*.tsx", "!./*.stories.tsx", "!./main.tsx"], { query: "?raw", import: "default", eager: true });
export const componentsUsed = prototypeComponents(files, ["Physician"]);
