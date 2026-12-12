// src/load_css.ts
var e = /* @__PURE__ */ new Map();
function t(t) {
	let n = e.get(t);
	if (n) return n;
	let r = (async () => {
		let e = await fetch(t);
		if (!e.ok) throw Error(`Failed to load CSS: ${t} (${e.status})`);
		let n = await e.text(), r = new CSSStyleSheet();
		return await r.replace(n), document.adoptedStyleSheets = [...document.adoptedStyleSheets, r], r;
	})();
	return e.set(t, r), r.catch(() => {
		e.get(t) === r && e.delete(t);
	}), r;
}
function n(t) {
	let n = e.get(t);
	if (n) return n;
	let r = (async () => {
		let e = new CSSStyleSheet();
		return await e.replace(t), document.adoptedStyleSheets = [...document.adoptedStyleSheets, e], e;
	})();
	return e.set(t, r), r.catch(() => e.delete(t)), r;
}
function r() {
	e.clear();
}
export { r as clear_css_cache, t as load_css, n as load_css_from_string };
