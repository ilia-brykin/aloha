import { computed as e } from "vue";
//#region src/ui/AInputNumberRange/compositionAPI/FocusAPI.js
function t({ idMin: t = e(() => "") }) {
	return { setFocusToMinInput: () => {
		let e = document.getElementById(t.value);
		e && e.focus();
	} };
}
//#endregion
export { t as default };
