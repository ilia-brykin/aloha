import { computed as e, toRef as t } from "vue";
import { isEmpty as n, isNil as r, isPlainObject as i } from "lodash-es";
//#region src/AElement/compositionAPI/TextAPI.js
function a(a) {
	let o = t(a, "html"), s = t(a, "htmlScreenReader"), c = t(a, "safeHtml"), l = t(a, "safeHtmlScreenReader"), u = t(a, "text"), d = t(a, "textScreenReader"), f = e(() => i(u.value) ? !n(u.value) : !r(u.value) && u.value !== ""), p = e(() => i(c.value) ? !n(c.value) : !r(c.value) && c.value !== ""), m = e(() => i(o.value) ? !n(o.value) : !r(o.value) && o.value !== ""), h = e(() => f.value || p.value || m.value), g = e(() => i(d.value) ? !n(d.value) : !r(d.value) && d.value !== ""), _ = e(() => i(l.value) ? !n(l.value) : !r(l.value) && l.value !== ""), v = e(() => i(s.value) ? !n(s.value) : !r(s.value) && s.value !== "");
	return {
		isTextOrHtmlVisible: h,
		isTextOrHtmlScreenReaderVisible: e(() => g.value || _.value || v.value)
	};
}
//#endregion
export { a as default };
