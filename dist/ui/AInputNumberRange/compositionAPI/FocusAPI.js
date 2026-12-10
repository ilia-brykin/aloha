import { computed as e } from "vue";
// src/ui/AInputNumberRange/compositionAPI/FocusAPI.js
function t({ idMin: t = e(() => "") }) {
	return { setFocusToMinInput: () => {
		let e = document.getElementById(t.value);
		e && e.focus();
	} };
}
export { t as default };
