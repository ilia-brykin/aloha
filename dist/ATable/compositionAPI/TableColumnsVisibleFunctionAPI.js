import { ref as e } from "vue";
import { cloneDeep as t } from "lodash-es";
// src/ATable/compositionAPI/TableColumnsVisibleFunctionAPI.js
function n(n, { emit: r }, { modelColumnsVisibleLocal: i = e({}), checkVisibleColumns: a = () => {} }) {
	return { changeModelColumnsVisible: (e) => {
		i.value = e, r("update:modelColumnsVisible", t(i.value)), a();
	} };
}
export { n as default };
