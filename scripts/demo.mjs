import { readFile } from "node:fs/promises";
import { buildRecoveryRunbook } from "../core.mjs";

const input = JSON.parse(await readFile(new URL("../examples/failed-run.json", import.meta.url)));
console.log(JSON.stringify(buildRecoveryRunbook(input), null, 2));
