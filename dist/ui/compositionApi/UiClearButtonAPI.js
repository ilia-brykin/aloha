import { computed as e, toRef as t } from "vue";
//#region src/ui/compositionApi/UiClearButtonAPI.js
function n(n, { isModel: r = e(() => !0) } = {}) {
	let i = t(n, "disabled"), a = t(n, "isClearButton");
	return { isClearButtonLocal: e(() => !!(a.value && r.value && !i.value)) };
}
//#endregion
export { n as default };
