import { computed as e, toRef as t } from "vue";
import { cloneDeep as n, forEach as r } from "lodash-es";
//#region src/AFilters/AFiltersHorizontal/compositionAPI/FormAPI.js
function i(i) {
	let a = t(i, "filtersGroup"), o = t(i, "filtersVisible"), s = t(i, "updateDataKeyByIdFromFilter"), c = "a_column a_column_12_touch a_column_3_fullhd a_column_3_widescreen a_column_3_desktop", l = "a_columns a_columns_count_12 a_columns_gap_x_2 a_columns_gap_y_2 a_columns_gap_y_1_touch", u = "a_filters__form_element a_column a_column_12_touch a_column_9_fullhd a_column_9_widescreen a_column_9_desktop", d = [
		"select",
		"multiselect",
		"radio",
		"checkbox",
		"group",
		"fieldset"
	], f = ({ dataKeyByKeyId: e, item: t, filter: n }) => {
		let r = n.id;
		t && (r = t.id), s.value({
			filterId: r,
			dataKeyByKeyId: e
		});
	};
	return { dataForForm: e(() => {
		let e = [];
		return r(a.value.alwaysVisible, (t) => {
			let r = n(t);
			r.labelClass = c, r.classColumn = u, d.indexOf(t.type) !== -1 && (r.onUpdateData = ({ dataKeyByKeyId: e, item: n }) => f({
				dataKeyByKeyId: e,
				item: n,
				filter: t
			})), e.push({
				type: "group",
				id: `group_${t.id}`,
				classColumns: l,
				children: [r]
			});
		}), r(o.value, (t) => {
			let r = n(t);
			r.labelClass = c, r.classColumn = `${u}  a_d_flex a_align_items_center`, r.slotAppend = "groupAppend", r.class = "a_width_100", d.indexOf(t.type) !== -1 && (r.onUpdateData = ({ dataKeyByKeyId: e, item: n }) => f({
				dataKeyByKeyId: e,
				item: n,
				filter: t
			})), e.push({
				type: "group",
				id: `group_${t.id}`,
				classColumns: l,
				children: [r]
			});
		}), e;
	}) };
}
//#endregion
export { i as default };
