import e from "../../../../../const/AKeysCode.js";
import { setFocusToElement as t } from "../../../../../utils/utilsDOM.js";
import { computed as n, ref as r, toRef as i } from "vue";
import { isUndefined as a } from "lodash-es";
//#region src/ui/ADatepicker/panel/APanelMonth/compositionAPI/FocusAPI.js
function o(o, { emit: s }, { getIdForMonth: c = () => "" }) {
	let l = i(o, "value"), u = r(void 0), d = n(() => a(u.value) ? "" : c(u.value)), f = n(() => l.value ? new Date(l.value).getMonth() : ""), p = n(() => f.value || (/* @__PURE__ */ new Date()).getMonth()), m = (e) => {
		setTimeout(() => {
			t({ selector: `#${e}` });
		});
	}, h = (e) => {
		e.preventDefault(), e.stopPropagation();
	}, g = () => {
		let e = u.value - 1;
		e >= 0 ? u.value = e : (s("handleIconYear", -1), u.value = 11), m(d.value);
	}, _ = () => {
		let e = u.value + 1;
		e <= 11 ? u.value = e : (s("handleIconYear", 1), u.value = 0), m(d.value);
	};
	return {
		idForFocus: d,
		monthIndexForFocus: u,
		pressButton: (t) => {
			let n = t.keyCode;
			n === e.arrowUp || n === e.arrowLeft ? (g(), h(t)) : (n === e.arrowDown || n === e.arrowRight) && (_(), h(t));
		},
		setDefaultMonthForFocus: () => {
			u.value = p.value;
		}
	};
}
//#endregion
export { o as default };
