import { toRef as e } from "vue";
//#region src/AFilters/AFilterCenter/AFilterCenterItem/compositionAPI/CloseFilterValueAPI.js
function t(t) {
	let n = e(t, "closeFilterValue"), r = e(t, "disabled"), i = e(t, "filter");
	return { closeCurrentFilterValue: ({ modelValue: e }) => {
		r.value || n.value({
			filter: i.value,
			modelArray: e.modelArray,
			keyId: e.keyId
		});
	} };
}
//#endregion
export { t as default };
