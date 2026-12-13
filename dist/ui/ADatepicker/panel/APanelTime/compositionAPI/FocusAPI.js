import e from "../../../../../const/AKeysCode.js";
import { computed as t, ref as n } from "vue";
//#region src/ui/ADatepicker/panel/APanelTime/compositionAPI/FocusAPI.js
function r(r, { getCurrentId: i = () => {}, timesFiltered: a = t(() => []) }) {
	let o = n(void 0), s = n(void 0), c = t(() => `${s.value}_${o.value}`), l = t(() => i({
		columnIndex: s.value,
		rowIndex: o.value
	})), u = (e) => {
		let t = document.getElementById(e);
		t && t.focus();
	}, d = () => {
		let e = a.value[s.value];
		o.value > 0 ? o.value-- : o.value = e.length - 1, u(l.value);
	}, f = () => {
		let e = a.value[s.value];
		o.value < e.length - 1 ? o.value++ : o.value = 0, u(l.value);
	}, p = () => {
		s.value > 0 ? s.value-- : s.value = a.value.length - 1, o.value = 0, u(l.value);
	}, m = () => {
		s.value < a.value.length - 1 ? s.value++ : s.value = 0, o.value = 0, u(l.value);
	}, h = (e) => {
		e.preventDefault(), e.stopPropagation();
	};
	return {
		fullIndexForFocus: c,
		idForFocus: l,
		pressButton: (t) => {
			let n = t.keyCode;
			n === e.arrowUp ? (d(), h(t)) : n === e.arrowDown ? (f(), h(t)) : n === e.arrowLeft ? (p(), h(t)) : n === e.arrowRight && (m(), h(t));
		},
		setDefaultTimeForFocus: () => {
			o.value = 0, s.value = 0;
		}
	};
}
//#endregion
export { r as default };
