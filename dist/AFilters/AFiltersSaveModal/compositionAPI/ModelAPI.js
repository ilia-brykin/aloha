import { ref as e, toRef as t } from "vue";
//#region src/AFilters/AFiltersSaveModal/compositionAPI/ModelAPI.js
function n(n) {
	let r = t(n, "isModelFilterSavedNew"), i = t(n, "modelFiltersSaved"), a = e({});
	return {
		initModel: () => {
			i.value && !r.value && (a.value = { name: i.value });
		},
		model: a,
		updateModel: (e) => {
			a.value = e;
		}
	};
}
//#endregion
export { n as default };
