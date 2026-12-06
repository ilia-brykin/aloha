import e from "../../../../../const/AKeysCode.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { isUndefined as i } from "lodash-es";
//#region src/ui/ADatepicker/panel/APanelYear/compositionAPI/FocusAPI.js
function a(a, { emit: o }) {
	let s = r(a, "id"), c = n(void 0), l = t(() => `${s.value}_year_`), u = (e) => `${l.value}${e}`, d = t(() => i(c.value) ? "" : u(c.value)), f = (e) => {
		e.preventDefault(), e.stopPropagation();
	}, p = (e) => {
		setTimeout(() => {
			let t = document.getElementById(e);
			t && t.focus();
		});
	}, m = () => {
		let e = c.value - 1;
		e >= 0 && e <= 9 ? c.value = e : (o("handleIconYear", -1), c.value = 9), p(d.value);
	}, h = () => {
		let e = c.value + 1;
		e <= 9 && e >= 0 ? c.value = e : (o("handleIconYear", 1), c.value = 0), p(d.value);
	};
	return {
		idForFocus: d,
		prefixForId: l,
		pressButton: (t) => {
			let n = t.keyCode;
			n === e.arrowUp || n === e.arrowLeft ? (m(), f(t)) : (n === e.arrowDown || n === e.arrowRight) && (h(), f(t));
		},
		yearIndexForFocus: c
	};
}
//#endregion
export { a as default };
