import { computed as e, inject as t, toRef as n } from "vue";
//#region src/ATable/ATableHeaderTh/compositionAPI/AttributesAPI.js
function r(r, { ariaSort: i = e(() => ({})), attributesForRoot: a = e(() => ({})), columnsStyles: o = e(() => ""), isLocked: s = e(() => !1), isSorting: c = e(() => !1), titlesSort: l = e(() => []) }) {
	let u = n(r, "column"), d = t("isColumnsDnd"), f = t("isLoadingOptions"), p = e(() => [
		"a_table__th a_table__cell",
		{
			a_table__th_draggable: !s.value && !f.value && d.value,
			a_table__th_sorting: c.value
		},
		u.value.classHeaderParent
	]), m = e(() => {
		let e = [];
		return (u.value.title || u.value.title === 0) && e.push(u.value.title), e.push(...l.value), e;
	});
	return {
		attributesForTh: e(() => ({
			...i.value,
			...a.value,
			ref: "root",
			role: "columnheader",
			class: p.value,
			style: o.value
		})),
		titlesLocal: m
	};
}
//#endregion
export { r as default };
