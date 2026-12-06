import { computed as e, toRef as t } from "vue";
//#region src/ui/AColorPicker/compositionAPI/ToggleClassAPI.js
function n(n, { isClearButtonLocal: r = e(() => !1), isErrors: i = e(() => !1) }) {
	let a = t(n, "errorIcon");
	return {
		hasErrorIcon: e(() => !!(i.value && a.value)),
		toggleClassBtns: e(() => r.value ? "a_form_element_with_one_btn" : void 0)
	};
}
//#endregion
export { n as default };
