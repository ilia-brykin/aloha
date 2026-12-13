import { AKeyLabel as e } from "../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { filter as r, isArray as i, isNil as a } from "lodash-es";
//#region src/ui/ASelect/compositionAPI/ModelAPI.js
function o(o, { dataKeyByKeyIdLocal: s = t(() => ({})) }) {
	let c = n(o, "countMultiselect"), l = n(o, "exclusiveOptionValue"), u = n(o, "modelValue"), d = n(o, "showNotFound"), f = n(o, "type"), p = t(() => f.value === "multiselect"), m = t(() => !p.value || !u.value || !i(u.value) ? [] : r(u.value, (e) => e in s.value || e === l.value || d.value)), h = t(() => p.value ? m.value.length > 0 : !a(u.value)), g = t(() => m.value?.length || 0);
	return {
		isModelLengthLimitExceeded: t(() => g.value > c.value),
		isModelValue: h,
		isMultiselect: p,
		limitExceededModelData: t(() => ({
			[e]: "_A_SELECT_MORE_SELECTED_{{count}}_",
			extra: { count: g.value - c.value }
		})),
		modelValueLength: g,
		modelValueMultiselectFiltered: m
	};
}
//#endregion
export { o as default };
