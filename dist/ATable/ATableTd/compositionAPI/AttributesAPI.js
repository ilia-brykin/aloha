import e from "../../compositionAPI/ColumnStylesAPI.js";
import { computed as t, inject as n, toRef as r } from "vue";
//#region src/ATable/ATableTd/compositionAPI/AttributesAPI.js
function i(i) {
	let a = r(i, "column"), o = r(i, "disabledPreview"), s = r(i, "isFooter"), c = n("hasPreview"), l = n("isMobile"), { columnsStyles: u } = e(i);
	return { attributesForTd: t(() => {
		let e = {
			class: [
				"a_table__td a_table__cell",
				{ a_table__cell_click: c.value && !s.value && !o.value },
				a.value.classRowParent
			],
			style: u.value
		};
		return l.value || (e.role = "cell"), e;
	}) };
}
//#endregion
export { i as default };
