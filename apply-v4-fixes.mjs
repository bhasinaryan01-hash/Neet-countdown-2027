import fs from "node:fs";
import path from "node:path";
const root = path.resolve("source/NEET-Countdown/src");
function edit(file, transform) {
  const p = path.join(root, file);
  const before = fs.readFileSync(p, "utf8");
  const after = transform(before);
  if (after === before) throw new Error("Patch did not apply: " + file);
  fs.writeFileSync(p, after);
}
edit("store.js", s => s.replace(
  'try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }',
  'try { const value = JSON.parse(localStorage.getItem(key)); if (value == null) return initial; if (Array.isArray(initial)) return Array.isArray(value) ? value : initial; if (typeof initial === "object") return typeof value === "object" && !Array.isArray(value) ? value : initial; return typeof value === typeof initial ? value : initial; } catch { return initial; }'
));
for (const file of ["more.jsx", "extras.jsx"]) {
  edit(file, s => s.replace(
    'const load = (k, d = []) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };',
    'const load = (k, d = []) => { try { const value = JSON.parse(localStorage.getItem(k)); if (value == null) return d; if (Array.isArray(d)) return Array.isArray(value) ? value : d; if (typeof d === "object") return typeof value === "object" && !Array.isArray(value) ? value : d; return typeof value === typeof d ? value : d; } catch { return d; } };'
  ));
}
edit("App.jsx", s => s.replace(
  'const mcqTotal = JSON.parse(localStorage.getItem("neet-mcq") || "[]").reduce((t, r) => t + r.c + r.w + r.s, 0);',
  'const savedMcq = (() => { try { const value = JSON.parse(localStorage.getItem("neet-mcq") || "[]"); return Array.isArray(value) ? value : []; } catch { return []; } })();\n  const mcqTotal = savedMcq.reduce((t, r) => t + (Number(r.c) || 0) + (Number(r.w) || 0) + (Number(r.s) || 0), 0);'
));
