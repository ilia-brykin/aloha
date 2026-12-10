import { isMobileWidth as e } from "../../compositionAPI/AMobileAPI.js";
import { isPlaceholderTranslate as t } from "./UtilsAPI.js";
import { timeTranslationLastChanged as n, translation as r } from "./ATranslationAPI.js";
import { computed as i } from "vue";
import { isArray as a, isPlainObject as o } from "lodash-es";
// src/ATranslation/compositionAPI/MissingTranslationAPI.js
var s = (t) => o(t) ? t[e.value ? "mobile" : "desktop"] : t;
function c({ text: e, safeHtml: t, html: n }) {
	let r = (e) => a(e) ? e.length > 0 : s(e) !== void 0;
	return r(e) ? e : r(t) ? t : n;
}
function l(e) {
	return n.value ? e.some((e) => [].concat(s(e)).some((e) => {
		if (!t(e)) return !1;
		let n = r?.[e];
		return n == null || n === "";
	})) : !1;
}
function u(e, { values: t = () => [c(e)] } = {}) {
	return { hasMissingTranslation: i(() => !!e.hideWithoutTranslation && l(t())) };
}
export { u as default, c as getTranslationContent, l as hasMissingTranslation };
