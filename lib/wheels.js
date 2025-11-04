// wheels.js - three wheels, a reflector, and a board of crossed wires.
const WHEELS = { I: ["EKMFLGDQVZNTOWYHXUSPAIBRCJ", "Q"], II: ["AJDKSIRUXBLHWTMCQGZNPYFVOE", "E"],
  III: ["BDFHJLCPRTXVZNYEIWGAKMQOUS", "V"], IV: ["ESOVPZJAYQUIRHXLNFTGKDCMWB", "J"],
  V: ["VZBRGITYUPSDNHLWMKCQXOFEJA", "Z"] };
const REFLECTOR = "YRUHQSLDPXNGOKMIEBFZCWVJAT";
// order: three wheel names left to right; rings and windows: three letters; plugs: e.g. "AB CD EF"
function wheels(text, order, rings = "AAA", windows = "AAA", plugs = "") {
  const A = 65, code = c => c.charCodeAt(0) - A;
  const fw = order.map(w => [...WHEELS[w][0]].map(code));
  const bw = fw.map(f => { const b = []; f.forEach((v, j) => b[v] = j); return b; });
  const notch = order.map(w => code(WHEELS[w][1]));
  const rg = [...rings].map(code), p = [...windows].map(code), ref = [...REFLECTOR].map(code);
  const pb = [...Array(26).keys()];
  plugs.split(/\s+/).filter(Boolean).forEach(pr => { const a = code(pr[0]), b = code(pr[1]); pb[a] = b; pb[b] = a; });
  let out = "";
  for (const ch of text.toUpperCase().replace(/[^A-Z]/g, "")) {
    if (p[1] === notch[1]) { p[1] = (p[1] + 1) % 26; p[0] = (p[0] + 1) % 26; }
    else if (p[2] === notch[2]) p[1] = (p[1] + 1) % 26;
    p[2] = (p[2] + 1) % 26;
    let x = pb[code(ch)];
    for (const i of [2, 1, 0]) x = (fw[i][(x + p[i] - rg[i] + 26) % 26] - p[i] + rg[i] + 26) % 26;
    x = ref[x];
    for (const i of [0, 1, 2]) x = (bw[i][(x + p[i] - rg[i] + 26) % 26] - p[i] + rg[i] + 26) % 26;
    out += String.fromCharCode(pb[x] + A);
  }
  return out;
}
if (typeof module !== "undefined") module.exports = { wheels };
