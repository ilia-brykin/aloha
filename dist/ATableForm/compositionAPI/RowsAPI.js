import { computed as e, toRef as t } from "vue";
import { get as n, isNil as r } from "lodash-es";
//#region src/ATableForm/compositionAPI/RowsAPI.js
function i(i) {
	let a = t(i, "keyId"), o = t(i, "rows"), s = t(i, "rowsFooter");
	return {
		getRowKey: ({ row: e, rowIndex: t, isFooter: i = !1 }) => {
			let o = t;
			if (a.value) {
				let t = n(e, a.value);
				r(t) || (o = t);
			}
			return `${i ? "footer" : "body"}_${o}`;
		},
		hasRows: e(() => o.value.length > 0),
		hasRowsFooter: e(() => s.value.length > 0)
	};
}
//#endregion
export { i as default };
