import { computed as e, inject as t, toRef as n } from "vue";
//#region src/ATable/ATableHeaderTh/compositionAPI/AttributesAPI.js
function r(r, { ariaSort: i = e(() => ({})), attributesForRoot: a = e(() => ({})), columnsStyles: o = e(() => ""), isLocked: s = e(() => !1), isSorting: c = e(() => !1), titlesSort: l = e(() => []) }) {
	let u = n(r, "column"), d = n(r, "columnIndex"), f = n(r, "hasMultipleActions"), p = t("isLoadingOptions"), m = t("isLoadingOptions"), h = e(() => [
		"a_table__th a_table__cell",
		{
			a_table__th_draggable: !s.value && !m.value && p.value,
			a_table__th_sorting: c.value
		},
		u.value.classHeaderParent
	]), g = e(() => {
		let e = [];
		return (u.value.title || u.value.title === 0) && e.push(u.value.title), e.push(...l.value), e;
	});
	return {
		attributesForTh: e(() => {
			let e = d.value + 1;
			return f.value && e++, {
				...i.value,
				...a.value,
				"aria-colindex": e,
				ref: "root",
				role: "columnheader",
				class: h.value,
				style: o.value
			};
		}),
		titlesLocal: g
	};
}
//#endregion
export { r as default };
