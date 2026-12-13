import { computed as e } from "vue";
//#region src/ACard/compositionAPI/InteractionAPI.js
function t(t) {
	let n = e(() => t.isDisabled || t.isLoading);
	return {
		blockInteraction: (e) => {
			n.value && (e.preventDefault(), e.stopImmediatePropagation());
		},
		isBlocked: n
	};
}
//#endregion
export { t as default };
