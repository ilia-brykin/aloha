import { computed as e, toRef as t } from "vue";
//#region src/ui/compositionApi/UiTextAfterLabelAPI.js
function n(n) {
	let r = t(n, "required");
	return { textAfterLabel: e(() => r.value ? "*" : "") };
}
//#endregion
export { n as default };
