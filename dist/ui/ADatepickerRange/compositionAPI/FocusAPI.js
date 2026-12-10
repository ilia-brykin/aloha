import { computed as e } from "vue";
// src/ui/ADatepickerRange/compositionAPI/FocusAPI.js
function t({ idFrom: t = e(() => "") }) {
	return { setFocusToFromInput: () => {
		let e = document.getElementById(t.value);
		e && e.focus();
	} };
}
export { t as default };
