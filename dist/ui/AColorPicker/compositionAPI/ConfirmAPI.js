import { computed as e, toRef as t } from "vue";
//#region src/ui/AColorPicker/compositionAPI/ConfirmAPI.js
function n(n, { applyInput: r = () => !0, changeModel: i = () => {}, closePopover: a = () => {}, valueLocal: o = e(() => "") }) {
	let s = t(n, "modelUndefined");
	return {
		clearColor: () => {
			i({
				model: s.value,
				triggerDetails: "clear"
			}), a({ isFocusToggle: !0 });
		},
		confirmColor: () => {
			r() && (i({ model: o.value }), a({ isFocusToggle: !0 }));
		},
		onFooterMousedown: (e) => {
			e.preventDefault();
		}
	};
}
//#endregion
export { n as default };
