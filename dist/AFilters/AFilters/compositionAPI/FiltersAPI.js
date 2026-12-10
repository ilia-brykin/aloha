import { isModelForFilterNotEmpty as e } from "../../../utils/utilsUi.js";
import { typesContainer as t } from "../../../ui/const/AUiTypes.js";
import { computed as n, ref as r, toRef as i } from "vue";
import { cloneDeep as a, forEach as o } from "lodash-es";
// src/AFilters/AFilters/compositionAPI/FiltersAPI.js
function s(s, { emit: c }) {
	let l = i(s, "filters"), u = i(s, "filterMain"), d = i(s, "unappliedModel"), f = r({}), p = r(void 0), m = r([]), h = n(() => !!(l.value.length || u.value)), g = n(() => {
		let e = {};
		return o(a(l.value), (n) => {
			e[n.id] = n, t.value[n.type] && n.children && n.children.length && o(n.children, (t) => {
				e[t.id] = t;
			});
		}), e;
	}), _ = n(() => {
		let e = {
			alwaysVisible: [],
			filters: []
		};
		return o(a(l.value), (t) => {
			t.alwaysVisible ? e.alwaysVisible.push(t) : e.filters.push(t);
		}), e;
	}), v = n(() => {
		let e = [];
		return o(m.value, (t) => {
			g.value[t] && e.push(g.value[t]);
		}), e;
	}), y = n(() => {
		let e = [];
		e.push(...l.value);
		let n = [];
		return o(e, (e) => {
			n.push(e), t.value[e.type] && e.children && e.children.length && o(e.children, (e) => {
				n.push(e);
			});
		}), n;
	}), b = () => {
		let t = [];
		o(_.value.filters, (n) => {
			e({
				filter: n,
				modelObj: d.value
			}) && t.push(n.id);
		}), m.value = t;
	};
	return {
		filtersDataKeyById: f,
		filtersGroup: _,
		filtersHorizontalRef: p,
		filtersKeyById: g,
		filtersVisible: v,
		filtersVisibleAll: y,
		filtersVisibleIds: m,
		hasFilters: h,
		onUpdateModelFilters: ({ fullModel: e, isUpdateFiltersVisible: t }) => {
			c("update:unappliedModel", e), t && setTimeout(() => {
				b();
			});
		},
		setFiltersVisibleIds: b,
		updateAppliedModel: ({ fullModel: e }) => {
			c("update:appliedModel", e);
		},
		updateMainModel: ({ fullModel: e }) => {
			c("update:mainModel", e);
		}
	};
}
export { s as default };
