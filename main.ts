import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One star. No atmosphere, no water, and it still managed to flood my basement twice a month.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (() => {
    const i = process.argv.indexOf("--output");
    return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : "/output";
  })();

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
// entry.txt holds exactly the line above: no trailing newline, no extra bytes.
