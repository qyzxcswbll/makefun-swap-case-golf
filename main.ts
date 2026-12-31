// ASCII-only case swap on raw bytes; UTF-8 multibyte bytes are never ASCII.
const fs = require("fs");
const I = process.env.MAKEFUN_INPUT_DIR || "/input";
const O = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const f = fs.readdirSync(I).find(n => n.endsWith(".in"));
const b = fs.readFileSync(I + "/" + f);
for (let i = 0; i < b.length; i++) {
  const c = b[i];
  if ((c > 64 && c < 91) || (c > 96 && c < 123)) b[i] = c ^ 32;
}
fs.mkdirSync(O, { recursive: true });
fs.writeFileSync(O + "/" + f.slice(0, -3) + ".out", b);
