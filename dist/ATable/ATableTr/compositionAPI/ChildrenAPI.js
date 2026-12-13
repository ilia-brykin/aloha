import { computed as e, toRef as t } from "vue";
import { get as n, isArray as r } from "lodash-es";
//#region src/ATable/ATableTr/compositionAPI/ChildrenAPI.js
function i(i) {
	let a = t(i, "isTree"), o = t(i, "keyChildren"), s = t(i, "level"), c = t(i, "row"), l = t(i, "rowIndex"), u = t(i, "rowsLength"), d = e(() => {
		if (!o.value) return [];
		let e = n(c.value, o.value);
		return r(e) ? e : [];
	}), f = e(() => d.value.length > 0), p = e(() => s.value + 1);
	return {
		ariaTreeAttributes: e(() => a.value ? {
			"aria-level": s.value,
			"aria-posinset": l.value + 1,
			"aria-setsize": u.value
		} : {}),
		children: d,
		hasChildren: f,
		levelForChildren: p,
		rowClassLevelChildren: e(() => {
			if (a.value) return `a_table__row_level a_table__row_level_${s.value}`;
		})
	};
}
//#endregion
export { i as default };
