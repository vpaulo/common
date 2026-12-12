// src/event_bus.ts
var e = new EventTarget(), t = /* @__PURE__ */ new Map();
function n(n, r) {
	let i = {
		callback: r,
		listener: ((e) => r(e))
	};
	return e.addEventListener(n, i.listener), t.has(n) || t.set(n, /* @__PURE__ */ new Set()), t.get(n).add(i), i;
}
function r(n, r) {
	e.removeEventListener(n, r.listener);
	let i = t.get(n);
	i?.delete(r), i?.size === 0 && t.delete(n);
}
var i = {
	emit(t, n = {}) {
		e.dispatchEvent(new CustomEvent(t, { detail: n })), window.dispatchEvent(new CustomEvent("vp:event", { detail: {
			name: t,
			payload: n,
			timestamp: (/* @__PURE__ */ new Date()).toISOString()
		} }));
	},
	subscribe(e, t, i) {
		let a = i?.signal;
		if (a?.aborted) return () => {};
		let o = n(e, t), s = () => {
			r(e, o), a?.removeEventListener("abort", s);
		};
		return a?.addEventListener("abort", s, { once: !0 }), s;
	},
	once(e, t, i) {
		let a = i?.signal;
		if (a?.aborted) return () => {};
		let o = () => {}, s = n(e, (...e) => {
			o(), t(...e);
		});
		return o = () => {
			r(e, s), a?.removeEventListener("abort", o);
		}, a?.addEventListener("abort", o, { once: !0 }), o;
	},
	clear(n) {
		let r = t.get(n);
		if (r) {
			for (let t of r) e.removeEventListener(n, t.listener);
			t.delete(n);
		}
	},
	clear_all() {
		for (let [n, r] of t) for (let t of r) e.removeEventListener(n, t.listener);
		t.clear();
	},
	listener_count(e) {
		return t.get(e)?.size ?? 0;
	}
};
export { i as event_bus };
