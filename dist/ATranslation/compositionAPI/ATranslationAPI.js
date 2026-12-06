import { computed as e, ref as t, watch as n } from "vue";
import { isUndefined as r } from "lodash-es";
//#region src/ATranslation/compositionAPI/ATranslationAPI.js
var i = t("de"), a = {}, o = t(/* @__PURE__ */ new Date()), s = t(/* @__PURE__ */ new Date()), c = {}, l = t(!0), u = e(() => [
	i.value,
	o.value,
	l.value
]);
n(u, () => {
	_();
}, { immediate: !0 });
function d() {
	return {
		isTranslate: l,
		language: i,
		setI18n: f,
		setLanguage: h,
		toggleTranslate: g,
		translationChanges: s,
		updateI18n: p,
		updateI18nForLanguage: m,
		updateTranslation: v
	};
}
function f(e = {}) {
	a = e;
}
function p(e = {}) {
	a = {
		...a,
		...e
	};
}
function m({ i18n: e = {}, language: t }) {
	a[t] = a[t] || {}, a[t] = {
		...a[t] || {},
		...e
	};
}
function h(e = "") {
	i.value = e;
}
function g(e) {
	l.value = r(e) ? !l.value : !!e;
}
function _() {
	c = a[i.value], s.value = /* @__PURE__ */ new Date();
}
function v() {
	o.value = /* @__PURE__ */ new Date();
}
//#endregion
export { d as default, a as i18n, l as isTranslate, f as setI18n, h as setLanguage, s as timeTranslationLastChanged, g as toggleTranslate, c as translation, p as updateI18n, m as updateI18nForLanguage, v as updateTranslation, u as watchList };
