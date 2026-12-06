import { isMobileWidth as e } from "../../compositionAPI/AMobileAPI.js";
import { timeTranslationLastChanged as t, translation as n } from "./ATranslationAPI.js";
import { isPlaceholderTranslate as r } from "./UtilsAPI.js";
import { computed as i } from "vue";
import { isArray as a, isPlainObject as o } from "lodash-es";
//#region src/ATranslation/compositionAPI/MissingTranslationAPI.js
var s = (t) => o(t) ? t[e.value ? "mobile" : "desktop"] : t;
function c({ text: e, safeHtml: t, html: n }) {
	let r = (e) => a(e) ? e.length > 0 : s(e) !== void 0;
	return r(e) ? e : r(t) ? t : n;
}
function l(e) {
	return t.value ? e.some((e) => [].concat(s(e)).some((e) => {
		if (!r(e)) return !1;
		let t = n?.[e];
		return t == null || t === "";
	})) : !1;
}
function u(e, { values: t = () => [c(e)] } = {}) {
	return { hasMissingTranslation: i(() => !!e.hideWithoutTranslation && l(t())) };
}
//#endregion
export { u as default, c as getTranslationContent, l as hasMissingTranslation };
