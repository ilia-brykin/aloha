import { computed as e, toRef as t } from "vue";
import { isFunction as n } from "lodash-es";
//#region src/ATableForm/ATableFormRow/compositionAPI/ClassAPI.js
function r(r, { hasErrors: i = e(() => !1) }) {
	let a = t(r, "hasActiveEditRow"), o = t(r, "isActiveEditMode"), s = t(r, "isCreateMode"), c = t(r, "isFooter"), l = t(r, "isHeader"), u = t(r, "row"), d = t(r, "rowClass"), f = t(r, "rowIndex"), p = t(r, "trClass"), m = e(() => n(d.value) ? d.value({
		row: u.value,
		rowIndex: f.value,
		rowindex: f.value,
		isCreateMode: s.value,
		isFooter: c.value,
		isHeader: l.value
	}) : d.value);
	return {
		rowClassLocal: m,
		trClassLocal: e(() => [
			p.value,
			m.value,
			{
				a_table_form__row_active: !l.value && !c.value && o.value,
				a_table_form__row_errors: !l.value && !c.value && i.value,
				a_table_form__row_inactive: !l.value && !c.value && a.value && !o.value
			}
		])
	};
}
//#endregion
export { r as default };
