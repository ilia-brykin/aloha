// src/utils/isDev.js
function e() {
	try {
		return process.env.NODE_ENV !== "production";
	} catch {
		return !1;
	}
}
export { e as isDev };
