import { aOrderBy as e } from "../../utils/utils.js";
import { computed as t, ref as n, toRef as r, watch as i } from "vue";
import { cloneDeep as a, forEach as o, isArray as s, isString as c, startsWith as l } from "lodash-es";
//#region src/ATable/compositionAPI/SortAPI.js
function u(u, { viewCurrent: d = t(() => ({})) }) {
	let f = r(u, "data"), p = r(u, "isSortingOutside"), m = r(u, "modelSort"), h = r(u, "useAdditionalSorting"), g = n([]), _ = t(() => h.value && (!d.value || d.value.useAdditionalSorting) || !1), v = () => {
		c(m.value) ? g.value = [m.value] : s(m.value) && (g.value = a(m.value));
	}, y = t(() => {
		let e = {
			models: [],
			directions: []
		};
		return g.value.length && o(g.value, (t) => {
			let n = "asc", r = t;
			l(t, "-") && (n = "desc", r = t.slice(1)), e.models.push(r), e.directions.push(n);
		}), e;
	}), b = t(() => g.value.length && !p.value ? e(f.value || [], y.value.models, y.value.directions) : f.value || []);
	return i(m, () => {
		v();
	}), {
		dataSorted: b,
		initModelSort: v,
		modelSortLocal: g,
		useAdditionalSortingLocal: _
	};
}
//#endregion
export { u as default };
