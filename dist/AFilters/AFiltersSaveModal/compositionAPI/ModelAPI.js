import { ref as e, toRef as t } from "vue";
// src/AFilters/AFiltersSaveModal/compositionAPI/ModelAPI.js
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
export { n as default };
