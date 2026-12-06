import { ref as e } from "vue";
//#region src/ATable/ATablePreviewDown/compositionAPI/FocusAPI.js
function t() {
	let t = e(void 0);
	return {
		componentRef: t,
		setFocusToComponent: () => {
			t.value?.focus({ preventScroll: !0 });
		}
	};
}
//#endregion
export { t as default };
