import e from "../../../../../const/AKeysCode.js";
//#region src/ui/ADatepicker/panel/APanelMonth/compositionAPI/SelectAPI.js
function t(t, { emit: n }, { isDisabled: r = () => !1 }) {
	let i = (e, t, i) => {
		e.stopPropagation(), e.preventDefault(), !r(t) && n("select", {
			month: t,
			isButtonClick: i
		});
	};
	return {
		keypress: (t, n) => {
			(t.keyCode === e.enter || t.keyCode === e.space) && i(t, n);
		},
		selectMonth: i
	};
}
//#endregion
export { t as default };
