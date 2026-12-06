import { computed as e, ref as t, toRef as n } from "vue";
import { isNumber as r, isString as i } from "lodash-es";
//#region src/ui/ADatepicker/compositionAPI/AttributesAPI.js
function a(a, { popupVisible: o = t(!1) }) {
	let s = n(a, "id"), c = n(a, "type"), l = n(a, "width"), u = e(() => `${s.value}_panel`), d = e(() => [`${u.value}_0`, `${u.value}_1`]), f = e(() => `${!o.value}`), p = e(() => `${o.value}`), m = e(() => `${s.value}_calendar`), h = e(() => r(l.value) || i(l.value) && /^\d+$/.test(l.value) ? l.value + "px" : l.value);
	return {
		ariaExpandedForCalendar: p,
		ariaHiddenForCalendar: f,
		idForCalendar: m,
		idForPanel: u,
		idsForPanelRange: d,
		innerType: e(() => String(c.value).toLowerCase()),
		widthLocal: h
	};
}
//#endregion
export { a as default };
