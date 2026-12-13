import e from "../../../../../const/AKeysCode.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/ADatepicker/panel/APanelYearItem/compositionAPI/SelectAPI.js
function r(r, { emit: i }, { isDisabledLocal: a = t(() => !1) }) {
	let o = n(r, "year"), s = (e, t) => {
		e.stopPropagation(), e.preventDefault(), !a.value && i("selectYear", {
			year: o.value,
			isButtonClick: t
		});
	};
	return {
		keypress: (t) => {
			(t.keyCode === e.enter || t.keyCode === e.space) && s(t, !0);
		},
		selectYearLocal: s
	};
}
//#endregion
export { r as default };
