import { computed as e, toRef as t } from "vue";
import { isArray as n, isEmpty as r, isNil as i, isPlainObject as a, isUndefined as o } from "lodash-es";
//#region src/AElement/compositionAPI/TitleAPI.js
function s(s, { isTextOrHtmlScreenReaderVisible: c = e(() => !1), isTextOrHtmlVisible: l = e(() => !1) } = {}) {
	let u = t(s, "ariaLabel"), d = t(s, "title"), f = e(() => n(d.value) && d.value.length > 0 ? !0 : a(d.value) ? !r(d.value) : !o(d.value));
	return {
		isTitleScreenReaderFallback: e(() => f.value && !l.value && !c.value && (i(u.value) || u.value === "")),
		isTitleVisible: f
	};
}
//#endregion
export { s as default };
