import { computed as e, toRef as t } from "vue";
import { assign as n, isPlainObject as r, isString as i } from "lodash-es";
//#region src/ADropdown/compositionAPI/ClassAPI.js
function a(a) {
	let o = t(a, "buttonClass"), s = t(a, "class"), c = t(a, "readonly");
	return { buttonClassLocal: e(() => {
		let e = {};
		return o.value && (i(o.value) ? e[o.value] = !0 : r(o.value) && (e = n(e, o.value))), s.value && (i(s.value) ? e[s.value] = !0 : r(s.value) && (e = n(e, s.value))), c.value && (e.readonly = !0), e;
	}) };
}
//#endregion
export { a as default };
