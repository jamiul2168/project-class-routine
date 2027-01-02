/* iPhone-er HEIC/HEIF chobi Chrome o Android porte pare na, tai upload-er age JPG kora hoy.
   Converter (3 MB) shudhu HEIC dile tokhon-i load hoy. */
(() => {
  let lib: Promise<any> | null = null;
  const load = () => lib || (lib = new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = "/vendor/heic-to.js";
    s.onload = () => ok((window as any).HeicToLib.heicTo);
    s.onerror = () => { lib = null; s.remove(); no(new Error("heic")); };
    document.head.appendChild(s);
  }));
  const isHeic = async (f: File) => {
    const h = String.fromCharCode(...new Uint8Array(await f.slice(4, 12).arrayBuffer()));
    if (!h.startsWith("ftyp")) return false;
    const brand = h.slice(4);
    return /^(heic|heix|hevc|hevx|heim|heis)$/.test(brand) || (/^(mif1|msf1)$/.test(brand) && (/hei[cf]/i.test(f.type) || /\.hei[cf]$/i.test(f.name)));
  };
  // HEIC na hole ba convert na hole asol file-i ferot (tokhon ager error message dekhabe)
  (window as any).crHeic = async (f: File) => {
    try {
      if (!(await isHeic(f))) return f;
      const out = await (await load())({ blob: f, type: "image/jpeg", quality: 0.92 });
      return new File([out], f.name.replace(/\.hei[cf]$/i, "") + ".jpg", { type: "image/jpeg" });
    } catch (e) { console.error(e); return f; }
  };
})();
