import { isTranslate as e, timeTranslationLastChanged as t, translation as n } from "./ATranslationAPI.js";
import { translateConfig as r } from "../../plugins/AI18nPlugin.js";
import { get as i, isFunction as a, isNil as o, isPlainObject as s, isString as c } from "lodash-es";
//#region src/ATranslation/compositionAPI/UtilsAPI.js
function l() {
	return {
		getTranslatedAttributes: h,
		getTranslatedText: d,
		getTranslationAttributes: m,
		isPlaceholderTranslate: u,
		replaceText: f,
		spliceString: p
	};
}
function u(e = "") {
	return !(!c(e) || e[0] !== "_" || e[e.length - 1] !== "_");
}
function d({ placeholder: r, translationObj: i = n, extra: a, alwaysTranslate: s = !1 }) {
	let c = t.value;
	if (!i || !c) return r;
	let l;
	return l = !s && !e.value || o(i[r]) ? r : i[r], a ? f({
		text: l,
		object: a
	}) : l;
}
function f({ text: e = "", object: t }) {
	if (a(r.value?.replaceText)) return r.value?.replaceText({
		text: e,
		object: t
	});
	if (!s(t)) return e;
	let n = e, o = 0;
	for (;;) {
		let e = n.indexOf("{{", o), r = n.indexOf("}}", o);
		if (e === -1 || r === -1) break;
		let a = n.slice(e + 2, r).trim(), s = i(t, a);
		n = p({
			text: n,
			replaceText: s,
			firstIndex: e,
			lastindex: r + 2
		}), o = e + `${s}`.length;
	}
	return n;
}
function p({ text: e = "", replaceText: t = "", firstIndex: n, lastindex: r }) {
	return `${e.slice(0, n)}${t}${e.slice(r, e.length)}`;
}
function m({ attr: e = "", value: t = "", translation: n = "", isTranslate: r = !0 }) {
	let i = {};
	return o(n) || (i[e] = n), r && (i[`data-translate-${e}`] = t), i;
}
function h({ attr: e = "", placeholder: t = "", extra: r, translationObj: i = n }) {
	let a = u(t);
	return m({
		attr: e,
		value: t,
		translation: d({
			placeholder: t,
			extra: r,
			translationObj: i,
			alwaysTranslate: !0
		}),
		isTranslate: a
	});
}
//#endregion
export { l as default, h as getTranslatedAttributes, d as getTranslatedText, m as getTranslationAttributes, u as isPlaceholderTranslate };
