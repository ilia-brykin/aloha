import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ui/ADatepicker/panel/APanelYear/compositionAPI/FocusActiveAPI.js
function r(r, { idForFocus: i = e(() => ""), setListenerForPressButtons: a = () => {}, yearIndexForFocus: o = t(void 0) }) {
	let s = n(r, "firstYear"), c = n(r, "value"), l = e(() => Math.floor(s.value / 10) * 10), u = e(() => c.value && new Date(c.value).getFullYear()), d = e(() => u.value || (/* @__PURE__ */ new Date()).getFullYear()), f = e(() => {
		let e = d.value - l.value;
		return e <= 9 && e >= 0 ? e : 0;
	}), p = () => {
		o.value = f.value;
	};
	return {
		firstYearLocal: l,
		setFocusToActiveYear: () => {
			setTimeout(() => {
				p(), document.getElementById(i.value).focus(), a();
			});
		},
		yearFromValue: u
	};
}
//#endregion
export { r as default };
