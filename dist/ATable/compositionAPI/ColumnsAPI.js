import { isColumnVisible as e } from "../utils/utils.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { cloneDeep as i, forEach as a, keyBy as o } from "lodash-es";
//#region src/ATable/compositionAPI/ColumnsAPI.js
function s(s, { columnsScrollInvisible: c = n([]), indexFirstScrollInvisibleColumn: l = n(void 0), modelColumnsVisibleLocal: u = n({}), modelIsTableWithoutScrollComputed: d = t(() => !1), columnsOrderedFromSimpleTable: f = t(() => []) }) {
	let p = r(s, "columns"), m = r(s, "isActionColumnVisible"), h = r(s, "isSimpleTable"), g = r(s, "modelColumnsOrdering"), _ = r(s, "multipleActions"), v = t(() => o(p.value, "id")), y = t(() => {
		let e = {
			true: [],
			false: [],
			trueObject: {},
			falseObject: {},
			trueColumns: [],
			falseColumns: []
		};
		return a(i(p.value), (t) => {
			let n = t.id;
			t.locked ? (e.true.push(n), e.trueColumns.push(t), e.trueObject[n] = !0) : (e.false.push(n), e.falseColumns.push(t), e.falseObject[n] = !0);
		}), e;
	}), b = t(() => {
		if (h.value && f.value && f.value.length) return f.value;
		if (!g.value.length) return [...y.value.trueColumns, ...y.value.falseColumns];
		let e = [], t = i(v.value);
		return a(g.value, (n) => {
			t[n] && e.push(t[n]);
		}), e;
	}), x = t(() => {
		let t = [], n = {};
		return a(b.value, (r, i) => {
			e({
				column: r,
				columnIndex: i,
				modelIsTableWithoutScroll: d.value,
				modelColumnsVisibleLocal: u.value,
				indexFirstScrollInvisibleColumn: l.value
			}) && (n[t.length] = i, t.push(r));
		}), {
			columns: t,
			columnsIndexesMapping: n
		};
	}), S = t(() => x.value.columnsIndexesMapping), C = t(() => x.value.columns);
	return {
		columnIdsGroupByLocked: y,
		columnsFilteredForRender: C,
		columnsFilteredForRenderIndexesMapping: S,
		columnsOrdered: b,
		countNotHiddenColumns: t(() => {
			let e = C.value.length;
			return d.value && (e += c.value.length), m.value && e++, _.value.length && e++, e;
		})
	};
}
//#endregion
export { s as default };
