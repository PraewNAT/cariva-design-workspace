// Source files for the "Components used" docs page. Stories and the standalone entry are left out: they are not the screen.
import { prototypeComponents } from "../../../../../workspace/presentation/prototypeComponents";

const files = import.meta.glob<string>(["./*.tsx", "!./*.stories.tsx", "!./main.tsx"], { query: "?raw", import: "default", eager: true });

export const componentsUsed = prototypeComponents(files, ["Dashboard"]);
