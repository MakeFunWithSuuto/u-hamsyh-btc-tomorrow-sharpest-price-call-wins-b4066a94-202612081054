import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

const CALL =
  "Tomorrow (Dec 9 UTC), Coinbase BTC-USD breaks below $46,000 to $43,800 as a hawkish 19:00 UTC FOMC 2027 dot plot lifts 2Y Treasury yields, triggers spot de-risking, and sweeps leveraged long stops. Invalidated on any 1-hour close above $48,400.";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, `${CALL}\n`, "utf8");
