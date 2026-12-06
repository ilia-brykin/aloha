import { computed as e, ref as t } from "vue";
import { cloneDeep as n, filter as r, find as i, forEach as a } from "lodash-es";
//#region src/ATable/ATableSortingAdditional/compositionAPI/FormAPI.js
function o(o, { columnsAll: s = e(() => []), columnsAllKeyBySortId: c = e(() => ({})), unappliedModelSort: l = t([]) }) {
	let u = t([]), d = [{
		label: "_A_TABLE_SORT_ADDITIONAL_DIRECTION_ASC_",
		id: "asc"
	}, {
		label: "_A_TABLE_SORT_ADDITIONAL_DIRECTION_DESC_",
		id: "desc"
	}], f = e(() => r(s.value, (e) => !i(l.value, ["sortId", e.sortId])));
	return {
		dataForForm: u,
		initDataForForm: () => {
			let e = [];
			a(l.value, ({ sortId: t }, r) => {
				let i = r === 0, a = n(f.value);
				t && c.value[t] && a.unshift(c.value[t]), e.push({
					type: "fieldset",
					id: `group_${t}`,
					classColumns: "a_columns a_columns_count_12 a_columns_gap_x_2",
					label: i ? "_A_TABLE_SORT_ADDITIONAL_SORT_BY_" : "_A_TABLE_SORT_ADDITIONAL_THEN_BY_",
					children: [{
						id: `[${r}].sortId`,
						type: "select",
						classColumn: "a_column a_column_6 a_column_12_touch",
						deselectable: !1,
						data: a,
						keyId: "sortId",
						keyLabel: "label",
						translateData: !0,
						search: !0,
						label: "_A_TABLE_SORT_ADDITIONAL_COLUMN_"
					}, {
						id: `[${r}].sortMode`,
						type: "select",
						classColumn: "a_column a_column_5 a_column_10_touch",
						deselectable: !1,
						data: d,
						keyId: "id",
						keyLabel: "label",
						translateData: !0,
						search: !1,
						label: "_A_TABLE_SORT_ADDITIONAL_DIRECTION_",
						slotAppend: "slotAppend",
						additionalProps: { index: r }
					}]
				});
			}), u.value = e;
		}
	};
}
//#endregion
export { o as default };
