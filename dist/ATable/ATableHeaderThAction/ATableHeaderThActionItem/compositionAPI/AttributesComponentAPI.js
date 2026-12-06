import { computed as e, toRef as t } from "vue";
import { escapeRegExp as n } from "lodash-es";
//#region src/ATable/ATableHeaderThAction/ATableHeaderThActionItem/compositionAPI/AttributesComponentAPI.js
function r(r, { attributesForRoot: i = e(() => ({})), isColumnVisible: a = e(() => !1), isLocked: o = e(() => !1), labelTranslated: s = e(() => "") }) {
	let c = t(r, "searchColumnModel"), l = e(() => {
		if (!c.value) return !0;
		let e = new RegExp(n(c.value), "gi");
		return `${s.value}`.search(e) !== -1;
	});
	return { attributesComponent: e(() => {
		let e = {
			...i.value,
			class: "a_table__th__dropdown__li"
		};
		return l.value || (e.style = "display: none;"), !o.value && !a.value && (e.class += " a_table__th__dropdown__li_invisible"), e;
	}) };
}
//#endregion
export { r as default };
