import { computed as e, toRef as t } from "vue";
import { filter as n, forEach as r } from "lodash-es";
//#region src/ui/ACheckbox/compositionAPI/ModelAPI.js
function i(i, { dataKeyByKeyIdLocal: a = e(() => ({})) }) {
	let o = t(i, "modelValue"), s = e(() => {
		let e = {};
		return r(o.value || [], (t) => {
			e[t] = !0;
		}), e;
	}), c = e(() => o.value ? n(o.value, (e) => a.value[e]) : []);
	return {
		isModelValue: e(() => c.value.length > 0),
		modelValueFiltered: c,
		modelValueObj: s
	};
}
//#endregion
export { i as default };
