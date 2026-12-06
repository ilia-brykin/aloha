import { computed as e } from "vue";
//#region src/ui/ADatepicker/panel/APanelTime/compositionAPI/FocusActiveAPI.js
function t({ idForFocus: t = e(() => ""), setDefaultTimeForFocus: n = () => {}, setListenerForPressButtons: r = () => {} }) {
	return { setFocusToActiveTime: () => {
		setTimeout(() => {
			n(), document.getElementById(t.value).focus(), r();
		});
	} };
}
//#endregion
export { t as default };
