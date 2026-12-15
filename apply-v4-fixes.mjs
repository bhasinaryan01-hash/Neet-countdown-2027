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


for (const file of ["App.jsx", "more.jsx", "extras.jsx", "features.jsx"]) {
  edit(file, source => {
    if (/^import React(?:,| from)/m.test(source)) return source;
    return 'import React from "react";\\n' + source;
  });
}
edit("main.jsx", s => {
  const start = s.indexOf("import React from \"react\";");
  if (start < 0) throw new Error("main.jsx entry point not found");
  return `import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { Lock } from "./extras";
import { migrate } from "./more";

function showFatalError(title, detail) {
  const root = document.getElementById("root");
  if (!root) return;
  root.innerHTML = "";
  const panel = document.createElement("div");
  panel.style.cssText = "min-height:100vh;background:#101522;color:#f8fafc;padding:28px 20px;font:14px system-ui;box-sizing:border-box;overflow-wrap:anywhere";
  const heading = document.createElement("h2");
  heading.textContent = title;
  heading.style.cssText = "color:#fb7185;font-size:22px";
  const message = document.createElement("pre");
  message.textContent = String(detail || "No additional error details were provided.");
  message.style.cssText = "white-space:pre-wrap;background:#1e293b;padding:14px;border-radius:12px;line-height:1.5";
  const note = document.createElement("p");
  note.textContent = "Please take a screenshot of this screen and send it to support.";
  panel.append(heading, message, note);
  root.append(panel);
}

window.addEventListener("error", event => {
  showFatalError("NEET Countdown error", event.error?.stack || event.message || "Unknown JavaScript error");
});
window.addEventListener("unhandledrejection", event => {
  showFatalError("NEET Countdown startup error", event.reason?.stack || event.reason || "Unhandled promise rejection");
});

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error("App render failed", error, info); }
  render() {
    if (this.state.error) {
      return React.createElement("div", { style: { minHeight: "100vh", background: "#101522", color: "#f8fafc", padding: 24, fontFamily: "system-ui", overflowWrap: "anywhere" } },
        React.createElement("h2", { style: { color: "#fb7185" } }, "NEET Countdown could not start"),
        React.createElement("pre", { style: { whiteSpace: "pre-wrap", background: "#1e293b", padding: 14, borderRadius: 12 } }, this.state.error.stack || String(this.state.error)),
        React.createElement("p", null, "Please take a screenshot of this screen and send it.")
      );
    }
    return this.props.children;
  }
}

try {
  migrate();
  ReactDOM.createRoot(document.getElementById("root")).render(
    React.createElement(React.StrictMode, null,
      React.createElement(AppErrorBoundary, null,
        React.createElement(Lock, null, React.createElement(App))
      )
    )
  );
} catch (error) {
  showFatalError("NEET Countdown startup failed", error?.stack || error);
}
`;
});
