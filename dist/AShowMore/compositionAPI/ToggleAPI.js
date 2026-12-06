import { setFocusToElement as e } from "../../utils/utilsDOM.js";
import { computed as t, nextTick as n, ref as r, toRef as i } from "vue";
//#region src/AShowMore/compositionAPI/ToggleAPI.js
function a(a, { emit: o }, { containerRef: s = r(void 0), hasTextAndLength: c = t(() => !1), isButtonVisible: l = t(() => !0), isOpen: u = r(!1), stopObservingMutation: d = () => {} }) {
	let f = i(a, "showLess"), p = (e) => {
		u.value = e, u.value && !f.value && d(), o("toggle", { isOpen: u.value }), o("update:modelValue", u.value);
	};
	return {
		isOpen: u,
		onFocusinContent: (e) => {
			if (u.value || c.value || !l.value) return;
			let t = e.currentTarget.getBoundingClientRect();
			e.target.getBoundingClientRect().bottom > t.bottom + 1 && p(!0);
		},
		toggleButton: () => {
			p(!u.value), !window.isScrollDisabled && n().then(() => {
				l.value || e({ element: s.value });
			});
		}
	};
}
//#endregion
export { a as default };
