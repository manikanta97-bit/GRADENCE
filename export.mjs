import { cpSync, readFileSync, writeFileSync } from "node:fs";
cpSync("client/dist", "static", { recursive: true });
const index = "static/index.html";
writeFileSync(
  index,
  readFileSync(index, "utf8").replace(
    "<head>",
    '<head><meta name="gradence-static" content="yes">',
  ),
);
cpSync("preview.mjs", "static/preview.mjs");
