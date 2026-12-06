import { isBrowser as e } from "../utils/isBrowser.js";
import { ref as t } from "vue";
import { isNumber as n } from "lodash-es";
//#region src/compositionAPI/ARemPxAPI.js
var r = t(o()), i = t(16);
function a() {
	return {
		remPx: r,
		scalePxWithRem: s
	};
}
function o() {
	if (!e()) return 16;
	let t = document.createElement("div");
	t.style.height = "1rem", t.style.position = "absolute", t.style.visibility = "hidden", document.body.appendChild(t);
	let n = t.offsetHeight;
	return t.remove(), n;
}
function s(e, { baseRemPx: t = i.value } = {}) {
	return n(e) ? e * (r.value / t) : e;
}
//#endregion
export { a as default, i as defaultRemPx, r as remPx, s as scalePxWithRem };
