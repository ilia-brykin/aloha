import { aSortBy as e } from "../../utils/utils.js";
import t from "../../ATranslation/ATranslation.js";
import { isColumnVisibleWithoutModel as n } from "../utils/utils.js";
import r from "../ATableHeaderTh/ATableHeaderTh.js";
import { computed as i, h as a, ref as o, toRef as s } from "vue";
import { filter as c, get as l, includes as u, isArray as d, map as f, min as p, uniqBy as m } from "lodash-es";
//#region src/ATable/compositionAPI/ColumnsGroupedAPI.js
function h(h, { modelSort: g = o([]), slots: _ = {} }) {
	let v = s(h, "columns"), y = s(h, "showFirstSortingSequenceNumber"), b = s(h, "sortingSequenceNumberClass"), x = i(() => c(v.value, (e) => n({ column: e }))), S = i(() => f(x.value, (e, t) => ({
		...e,
		_index: e.prio || t
	}))), C = i(() => f(S.value, (e) => (e.group && e.group.length && (e.group = f(e.group, (e, t) => [e, t].join("%%%"))), e))), w = ({ groups: e, group: t, level: n, columnsOrderedFromGroups: r, firstLevelGroupObject: i }) => {
		let a = t ? c(e, (e) => u(e, t[n - 1])) : e, o = m(a, (e) => e[n]);
		return {
			columnsOrderedFromGroups: r,
			recursiveGroup: f(o, (t) => {
				let a = { id: t[n].split("%%%")[0] }, o;
				return n === 0 ? (o = a, o.columnIndexes = []) : o = i, t.length > n + 1 ? a.children = l(w({
					groups: e,
					group: t,
					level: n + 1,
					columnsOrderedFromGroups: r,
					firstLevelGroupObject: o
				}), "recursiveGroup") : t.length === n + 1 && (a.columns = c(C.value, (e) => u(e.group, t[n])), o.columnIndexes.push(...f(a.columns, "_index")), r.push(...a.columns)), a;
			})
		};
	}, T = i(() => f(C.value, (e) => l(e, "group", e))), E = i(() => c(T.value, (e) => d(e))), D = i(() => c(T.value, (e) => !d(e))), O = i(() => w({
		groups: E.value,
		group: null,
		level: 0,
		columnsOrderedFromGroups: []
	})), k = i(() => e([...O.value.columnsOrderedFromGroups, ...D.value], "_index")), A = (e) => a(r, {
		ref: "th",
		class: "a_table__cell__child_group",
		column: e,
		columnGroupNames: f(e.group, (e) => e.split("%%%")[0]),
		columnIndex: e._index,
		hasMultipleActions: !1,
		modelSort: g.value,
		showFirstSortingSequenceNumber: y.value,
		sortingSequenceNumberClass: b.value
	}, _), j = (e) => a("div", { class: "a_table__th_group" }, [a("div", { class: "a_table__th_child_group" }, [a("div", { class: "a_table__cell_group a_text_center" }, [e.id && a(t, {
		html: e.id,
		tag: "span",
		"aria-hidden": !0
	})]), a("div", { class: "a_table__th_group_container" }, e.children ? f(e.children, (e) => j(e)) : f(e.columns, (e) => A(e)))])]);
	return {
		columnsOrderedFromSimpleTable: k,
		renderedGroupedColumns: i(() => {
			let t = e([...O.value.recursiveGroup, ...D.value], (e) => e.columnIndexes ? p(e.columnIndexes) : e._index);
			return f(t, (e) => e.columnIndexes ? j(e) : A(e));
		})
	};
}
//#endregion
export { h as default };
