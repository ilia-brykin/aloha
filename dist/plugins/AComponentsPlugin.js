import { isDev as e } from "../utils/isDev.js";
import { forEach as t, isPlainObject as n } from "lodash-es";
//#region src/plugins/AComponentsPlugin.js
var r = {}, i = {
	AModalForm: "AModal",
	AModalWizard: "AModal",
	ASelectIcon: "ASelect",
	ASelectStyle: "ASelect"
};
function a(e) {
	let t = r[e];
	return t && Object.hasOwn(t, "extends") ? t.extends : i[e];
}
function o({ componentName: e, propName: t, defaultValue: n }) {
	let i = [], o = e;
	for (; o && i.indexOf(o) === -1;) {
		i.push(o);
		let e = r[o]?.props;
		if (e && Object.hasOwn(e, t)) return e[t];
		o = a(o);
	}
	return n;
}
function s(e, t, n) {
	let i = r[e];
	return i && Object.hasOwn(i, t) ? i[t] : n;
}
var c = { install: (i, a = {}) => {
	t(a, (i, a) => {
		if (!n(i)) {
			e() && console.warn(`AComponentsPlugin: the settings of ${a} must be an object`);
			return;
		}
		let o = r[a] || {}, s = { ...o };
		t(i, (e, t) => {
			s[t] = n(e) && n(o[t]) ? {
				...o[t],
				...e
			} : e;
		}), r[a] = s;
	});
} };
//#endregion
export { i as COMPONENTS_PARENTS, r as componentsPluginOptions, c as default, s as getComponentOption, o as getPropDefault };
