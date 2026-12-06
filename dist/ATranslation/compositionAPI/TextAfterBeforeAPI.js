import e from "../../compositionAPI/AMobileAPI.js";
import { computed as t, toRef as n } from "vue";
import { isNil as r, isPlainObject as i } from "lodash-es";
//#region src/ATranslation/compositionAPI/TextAfterBeforeAPI.js
function a(a) {
	let o = n(a, "textAfter"), s = n(a, "textBefore"), { isMobileWidth: c } = e(), l = t(() => i(o.value) ? c.value ? o.value.mobile : o.value.desktop : o.value), u = t(() => i(s.value) ? c.value ? s.value.mobile : s.value.desktop : s.value);
	return {
		hasTextAfter: t(() => !r(l.value) && l.value !== ""),
		hasTextBefore: t(() => !r(u.value) && u.value !== ""),
		textAfterForCurrentDevice: l,
		textBeforeForCurrentDevice: u
	};
}
//#endregion
export { a as default };
