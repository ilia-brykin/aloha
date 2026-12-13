import { computed as e, toRef as t } from "vue";
//#region src/ATable/ATableTopPanel/compositionAPI/ViewsAPI.js
function n(n, { emit: r }) {
	let i = t(n, "useViewSlot");
	return {
		updateViewCurrentLocal: (e) => {
			r("updateViewCurrent", e);
		},
		viewSlotLocal: e(() => i.value ? "viewSlot" : void 0)
	};
}
//#endregion
export { n as default };
