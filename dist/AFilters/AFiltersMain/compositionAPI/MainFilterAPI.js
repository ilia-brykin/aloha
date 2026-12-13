import { computed as e, toRef as t } from "vue";
//#region src/AFilters/AFiltersMain/compositionAPI/MainFilterAPI.js
function n(n) {
	let r = t(n, "filterMain"), i = e(() => !!r.value);
	return {
		hasFilterMain: i,
		dataMainFilter: e(() => i.value ? [r.value] : [])
	};
}
//#endregion
export { n as default };
