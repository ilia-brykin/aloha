import { computed as e } from "vue";
//#region src/ui/ADatepicker/panel/APanelMonth/compositionAPI/FocusActiveAPI.js
function t({ idForFocus: t = e(() => ""), setDefaultMonthForFocus: n = () => {}, setListenerForPressButtons: r = () => {} }) {
	return { setFocusToActiveMonth: () => {
		setTimeout(() => {
			n(), document.getElementById(t.value).focus(), r();
		});
	} };
}
//#endregion
export { t as default };
