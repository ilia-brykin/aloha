import { filterVisibleRequiredUiElements as e, isAnyRequiredUiElementEmpty as t } from "../../../utils/utils.js";
import { computed as n, ref as r } from "vue";
import { cloneDeep as i } from "lodash-es";
//#region src/ui/AValidatedJson/AValidatedJsonModalCreateOrUpdate/composiitionAPI/DisabledAPI.js
function a(a, { dataForm: o = n(() => []), model: s = r({}) }) {
	let c = n(() => e({ elements: i(o.value) }));
	return { isAnyRequiredElementEmpty: n(() => t({
		elements: c.value,
		model: s.value
	})) };
}
//#endregion
export { a as default };
