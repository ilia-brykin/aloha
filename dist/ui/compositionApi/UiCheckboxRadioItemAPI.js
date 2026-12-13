import { AKeyId as e, AKeyLabel as t } from "../../const/AKeys.js";
import { computed as n, toRef as r } from "vue";
//#region src/ui/compositionApi/UiCheckboxRadioItemAPI.js
function i(i) {
	let a = r(i, "dataItem"), o = r(i, "id"), s = r(i, "idSuffix"), c = r(i, "itemIndex"), l = n(() => a.value[e]), u = n(() => a.value[t]), d = n(() => s.value ? `_${s.value}` : "");
	return {
		idLocal: n(() => `${o.value}_${c.value}${d.value}`),
		labelLocal: u,
		valueLocal: l
	};
}
//#endregion
export { i as default };
