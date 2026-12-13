import { ref as e, toRef as t } from "vue";
import { cloneDeep as n, findIndex as r, isFunction as i } from "lodash-es";
//#region src/AFilters/AFilters/compositionAPI/SaveAPI.js
function a(a) {
	let o = t(a, "filtersSaved"), s = t(a, "unappliedModel"), c = t(a, "updateFiltersSaved"), l = e([]);
	return {
		filtersSavedLocal: l,
		initFiltersSaved: () => {
			l.value = o.value || [];
		},
		updateFiltersSavedLocal: ({ action: e = "", label: t = "" }) => {
			if (e === "create") l.value.push({
				label: t,
				data: n(s.value)
			});
			else {
				let i = r(l.value, ["label", t]);
				i !== -1 && (e === "delete" ? l.value.splice(i, 1) : e === "update" && l.value.splice(i, 1, {
					label: t,
					data: n(s.value)
				}));
			}
			i(c.value) && c.value({
				action: e,
				label: t,
				model: s.value,
				filtersSaved: l.value
			});
		}
	};
}
//#endregion
export { a as default };
