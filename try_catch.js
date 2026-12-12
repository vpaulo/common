// src/try_catch.ts
async function e(e, t) {
	try {
		return [null, await e];
	} catch (e) {
		return n(e, t);
	}
}
function t(e, t) {
	if (typeof e != "function") {
		let e = "First parameter is not a function";
		return [Error(t ? `Operation "${t}" failed: ${e}` : e)];
	}
	try {
		return [null, e()];
	} catch (e) {
		return n(e, t);
	}
}
function n(e, t) {
	let n = e instanceof Error ? e : Error(String(e));
	return t && (n.message = `Operation "${t}" failed: ${n.message}`), [n];
}
export { n as process_error, e as try_catch, t as try_catch_sync };
