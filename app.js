/* FOUNDRY-BUILT · Base64 File Encoder — Foundry Tools (web surface).
   Encode any file to Base64 / data: URI, or decode Base64 back into a downloadable
   file. Native btoa/atob over file bytes — nothing is uploaded. */
(function () {
  "use strict";
  const { el, copy, download, dropzone, bytes, readFile } = RW;
  const app = document.getElementById("app");
  let mode = "encode";

  const b64FromBytes = u8 => { let s = ""; const chunk = 0x8000; for (let i = 0; i < u8.length; i += chunk) s += String.fromCharCode.apply(null, u8.subarray(i, i + chunk)); return btoa(s); };
  const bytesFromB64 = b => { const s = atob(b.replace(/\s/g, "")); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };

  function render() {
    app.replaceChildren(el("div.rw-card", null,
      el("div.rw-row", { style: { marginBottom: ".7rem" } },
        el("button.rw-btn", { id: "e", onclick: () => set("encode") }, "File → Base64"),
        el("button.rw-btn.ghost", { id: "d", onclick: () => set("decode") }, "Base64 → File")),
      el("div", { id: "body" })));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
    set("encode");
  }
  function set(m) {
    mode = m;
    document.getElementById("e").className = m === "encode" ? "rw-btn" : "rw-btn ghost";
    document.getElementById("d").className = m === "decode" ? "rw-btn" : "rw-btn ghost";
    document.getElementById("body").replaceChildren(m === "encode" ? encodeUI() : decodeUI());
  }

  function encodeUI() {
    const out = el("div", { id: "out" });
    const dz = el("div.rw-drop", null, "Drop a file to encode, or click to choose. ", el("div.rw-note", { style: { marginTop: ".3rem" } }, "Stays on your device."));
    dropzone(dz, async files => {
      const f = files[0]; const u8 = new Uint8Array(await readFile(f, "buffer"));
      const b64 = b64FromBytes(u8); const mime = f.type || "application/octet-stream";
      out.replaceChildren(
        el("p", null, el("b", null, f.name), " ", el("span.rw-note", null, `· ${bytes(f.size)} → ${bytes(b64.length)} Base64`)),
        el("textarea", { readonly: "", value: b64, style: { minHeight: "180px" } }),
        el("div.rw-row", { style: { marginTop: ".5rem" } },
          el("button.rw-btn.ghost", { onclick: () => copy(b64) }, "Copy Base64"),
          el("button.rw-btn.ghost", { onclick: () => copy(`data:${mime};base64,${b64}`) }, "Copy data: URI"),
          el("button.rw-btn.ghost", { onclick: () => download(b64, f.name + ".b64.txt", "text/plain") }, "Download .txt")));
    });
    return el("div", null, dz, out);
  }

  function decodeUI() {
    const ta = el("textarea", { id: "in", placeholder: "Paste Base64 or a data: URI…", style: { minHeight: "180px" } });
    const name = el("input", { id: "fn", type: "text", value: "decoded.bin", style: { maxWidth: "220px" } });
    return el("div", null,
      el("label.rw-label", null, "Base64 / data: URI"), ta,
      el("div.rw-row", { style: { marginTop: ".6rem" } },
        el("label.rw-label", { style: { margin: 0 } }, "Save as:"), name,
        el("button.rw-btn", { onclick: () => {
          let v = ta.value.trim(); let mime = "application/octet-stream";
          const m = v.match(/^data:([^;]+);base64,(.*)$/s); if (m) { mime = m[1]; v = m[2]; }
          try { download(new Blob([bytesFromB64(v)], { type: mime }), name.value || "decoded.bin"); }
          catch (e) { alert("Invalid Base64: " + e.message); }
        } }, "Decode & download")));
  }
  render();
})();
