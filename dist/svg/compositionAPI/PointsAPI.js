import { computed as e, toRef as t } from "vue";
import { isArray as n, isString as r, map as i } from "lodash-es";
// src/svg/compositionAPI/PointsAPI.js
function a(a) {
	let o = t(a, "points"), s = (e) => i(e, (e) => {
		let t = "";
		return r(e) ? t = e : n(e) && (t = e.join(",")), t;
	}).join(" ");
	return { pointsLocal: e(() => r(o.value) ? o.value : n(o.value) ? s(o.value) : "") };
}
export { a as default };
