import { setFocusToElement as e } from "../../utils/utilsDOM.js";
import { computed as t, nextTick as n, ref as r } from "vue";
//#region src/ADisclosure/compositionAPI/ToggleAPI.js
function i(i, { emit: a }, { isButtonVisible: o = t(() => !0), isOpen: s = r(!1) }) {
	let c = r(void 0);
	return {
		containerRef: c,
		toggleButton: () => {
			s.value = !s.value, a("toggle", { isOpen: s.value }), a("update:modelValue", s.value), !window.isScrollDisabled && n().then(() => {
				o.value || e({ element: c.value });
			});
		}
	};
}
//#endregion
export { i as default };
