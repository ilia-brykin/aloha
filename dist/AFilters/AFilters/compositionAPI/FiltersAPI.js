import { typesContainer as e } from "../../../ui/const/AUiTypes.js";
import { isModelForFilterNotEmpty as t } from "../../../utils/utilsUi.js";
import { computed as n, ref as r, toRef as i } from "vue";
import { cloneDeep as a, forEach as o } from "lodash-es";
//#region src/AFilters/AFilters/compositionAPI/FiltersAPI.js
function s(s, { emit: c }) {
	let l = i(s, "filters"), u = i(s, "filterMain"), d = i(s, "unappliedModel"), f = r({}), p = r(void 0), m = r([]), h = n(() => !!(l.value.length || u.value)), g = n(() => {
		let t = {};
		return o(a(l.value), (n) => {
			t[n.id] = n, e.value[n.type] && n.children && n.children.length && o(n.children, (e) => {
				t[e.id] = e;
			});
		}), t;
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
		let t = [];
		t.push(...l.value);
		let n = [];
		return o(t, (t) => {
			n.push(t), e.value[t.type] && t.children && t.children.length && o(t.children, (e) => {
				n.push(e);
			});
		}), n;
	}), b = () => {
		let e = [];
		o(_.value.filters, (n) => {
			t({
				filter: n,
				modelObj: d.value
			}) && e.push(n.id);
		}), m.value = e;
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
//#endregion
export { s as default };
