import { computed as e, toRef as t } from "vue";
import { isPlainObject as n } from "lodash-es";
//#region src/ATableForm/compositionAPI/StylesAPI.js
function r(e) {
	if (e != null && e !== "") return typeof e == "number" ? `${e}px` : e;
}
function i(i) {
	let a = t(i, "column");
	return { columnStyles: e(() => {
		let e = {}, t = r(a.value.width), i = r(a.value.maxWidth), o = r(a.value.minWidth);
		return t && (e.width = t), i && (e.maxWidth = i), o && (e.minWidth = o), n(a.value.style) ? {
			...e,
			...a.value.style
		} : a.value.style ? [e, a.value.style] : e;
	}) };
}
//#endregion
export { i as default };
