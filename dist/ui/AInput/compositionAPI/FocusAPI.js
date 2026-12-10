import { ref as e } from "vue";
// src/ui/AInput/compositionAPI/FocusAPI.js
function t() {
	let t = e(void 0);
	return {
		inputRef: t,
		setFocusToInput: () => {
			t.value?.focus();
		}
	};
}
export { t as default };
