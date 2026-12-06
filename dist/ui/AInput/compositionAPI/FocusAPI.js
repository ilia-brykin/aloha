import { ref as e } from "vue";
//#region src/ui/AInput/compositionAPI/FocusAPI.js
function t() {
	let t = e(void 0);
	return {
		inputRef: t,
		setFocusToInput: () => {
			t.value?.focus();
		}
	};
}
//#endregion
export { t as default };
