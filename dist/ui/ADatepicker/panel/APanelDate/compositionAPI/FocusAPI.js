import e from "../../../../../const/AKeysCode.js";
import { getDaysInMonth as t } from "../../../../../utils/utilsDate.js";
import { setFocusToElement as n } from "../../../../../utils/utilsDOM.js";
import { computed as r, ref as i, toRef as a } from "vue";
//#region src/ui/ADatepicker/panel/APanelDate/compositionAPI/FocusAPI.js
function o(o, { emit: s }, { dayFromValueOrToday: c = r(() => "") }) {
	let l = a(o, "calendarMonth"), u = a(o, "calendarYear"), d = a(o, "id"), f = i(void 0), p = r(() => f.value ? `${d.value}_${f.value}` : ""), m = r(() => t(u.value, l.value)), h = (e) => {
		setTimeout(() => {
			n({ selector: `#${e}` });
		});
	}, g = (e) => {
		e.preventDefault(), e.stopPropagation();
	}, _ = (e) => {
		let t = f.value - e;
		t > 0 ? f.value = t : (s("handleIconMonth", -1), setTimeout(() => {
			f.value = m.value - Math.abs(t);
		})), h(p.value);
	}, v = (e) => {
		let t = f.value + e;
		if (t <= m.value) f.value = t;
		else {
			let e = m.value;
			s("handleIconMonth", 1), f.value = t - e;
		}
		h(p.value);
	};
	return {
		idForFocus: p,
		pressButton: (t) => {
			let n = t.keyCode;
			n === e.arrowUp ? (_(7), g(t)) : n === e.arrowDown ? (v(7), g(t)) : n === e.arrowLeft ? (_(1), g(t)) : n === e.arrowRight && (v(1), g(t));
		},
		setDefaultDayForFocusButton: () => {
			f.value = c.value;
		}
	};
}
//#endregion
export { o as default };
