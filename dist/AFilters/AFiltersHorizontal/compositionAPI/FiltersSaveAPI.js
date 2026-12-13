import { computed as e, ref as t, toRef as n } from "vue";
import { cloneDeep as r, forEach as i } from "lodash-es";
//#region src/AFilters/AFiltersHorizontal/compositionAPI/FiltersSaveAPI.js
function a(a, { openDropdown: o = () => ({}) }) {
	let s = n(a, "filtersSaved"), c = n(a, "id"), l = n(a, "onUpdateModelFilters"), u = "_A_FILTERS_HOR_FILTER_NEW_", d = t(void 0), f = t(void 0), p = t(void 0), m = e(() => `${c.value}btn_save_`), h = e(() => f.value === u);
	return {
		buttonSaveComponentId: m,
		changeModelFiltersSaved: ({ model: e, item: t, isDelete: n, isCreateOrEdit: r }) => {
			r ? f.value = e : t?.label === u || n ? (l.value({
				fullModel: {},
				isUpdateFiltersVisible: !0
			}), f.value = u) : (e && (f.value = e), t && (l.value({
				fullModel: t.data || {},
				isUpdateFiltersVisible: !0
			}), o()));
		},
		closeModalSave: () => {
			d.value = !1;
		},
		filtersSavedLocal: e(() => {
			let e = [{ label: u }];
			return i(r(s.value), (t) => {
				t.group = "_A_FILTERS_FILTER_SAVED_GROUP_MY_", e.push(t);
			}), e;
		}),
		initModelFiltersSaved: () => {
			f.value = u;
		},
		isModalSaveVisible: d,
		isModelFilterSavedNew: h,
		modelFiltersSaved: f,
		openModalSave: () => {
			p.value = m.value, d.value = !0;
		},
		selectorCloseIds: p
	};
}
//#endregion
export { a as default };
