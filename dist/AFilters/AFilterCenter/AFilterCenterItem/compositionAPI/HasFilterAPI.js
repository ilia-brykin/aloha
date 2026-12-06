import { hasFilterCenter as e } from "../../utils/utils.js";
import { computed as t, toRef as n } from "vue";
//#region src/AFilters/AFilterCenter/AFilterCenterItem/compositionAPI/HasFilterAPI.js
function r(r) {
	let i = n(r, "filter"), a = n(r, "model");
	return { hasCurrentFilter: t(() => e({
		filter: i.value,
		currentModel: a.value
	})) };
}
//#endregion
export { r as default };
