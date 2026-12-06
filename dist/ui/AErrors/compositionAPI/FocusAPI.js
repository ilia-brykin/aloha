import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ui/AErrors/compositionAPI/FocusAPI.js
function r(r, { hasErrors: i = e(() => !1) }) {
	let a = n(r, "autoFocus"), o = t(void 0);
	return {
		elRef: o,
		setFocusToElement: () => {
			a.value && i.value && setTimeout(() => {
				o.value?.$el?.focus?.();
			});
		}
	};
}
//#endregion
export { r as default };
