import { ref as e } from "vue";
import { cloneDeep as t } from "lodash-es";
// src/AFilters/AFilters/compositionAPI/DataKeyByKeyIdAPI.js
function n() {
	let n = e({});
	return {
		dataKeyByKeyIdPerFilter: n,
		updateDataKeyByIdFromFilter: ({ dataKeyByKeyId: e, filterId: r }) => {
			n.value[r] = t(e);
		}
	};
}
export { n as default };
