import { AKeyId as e } from "../../../const/AKeys.js";
import { computed as t } from "vue";
import { filter as n } from "lodash-es";
//#region src/ui/AMultiselectOrdered/compositionAPI/DataAPI.js
function r(r, { dataExtraLocal: i = t(() => []), dataSort: a = t(() => []), modelValueFiltered: o = t(() => []) }) {
	let s = t(() => o.value.length ? n(a.value, (t) => !o.value.includes(t[e])) : a.value);
	return {
		dataExtraLocalFiltered: t(() => o.value.length ? n(i.value, (t) => !o.value.includes(t[e])) : i.value),
		dataSortFiltered: s
	};
}
//#endregion
export { r as default };
