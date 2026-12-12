// src/get_type.ts
function e(e) {
	return Object.prototype.toString.call(e).slice(8, -1);
}
export { e as get_type };
