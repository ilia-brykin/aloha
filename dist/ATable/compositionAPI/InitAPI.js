import { getModelColumnsVisibleDefault as e } from "../utils/utils.js";
import { ref as t, toRef as n } from "vue";
import { cloneDeep as r, size as i } from "lodash-es";
//#region src/ATable/compositionAPI/InitAPI.js
function a(a, { emit: o }, { checkColumnsOrdering: s = () => {}, checkVisibleColumns: c = () => {}, modelColumnsVisibleLocal: l = t({}) }) {
	let u = n(a, "modelColumnsVisible"), d = n(a, "columns");
	return { initTable: () => {
		let { shouldFixColumns: t, modelColumnsOrderingLocal: n } = s(), a = !1;
		i(u.value) ? l.value = r(u.value) : (a = !0, l.value = e(d.value), c()), o("initTable", r({
			columnsOrdering: {
				model: n,
				shouldFix: t
			},
			columnsVisible: {
				model: l.value,
				shouldFix: a
			}
		}));
	} };
}
//#endregion
export { a as default };
