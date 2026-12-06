import { getTableLabelId as e } from "../utils/utils.js";
import { computed as t, ref as n, toRef as r } from "vue";
//#region src/ATable/compositionAPI/TableAttributesAPI.js
function i(i, { countNotHiddenColumns: a = t(() => -1), isMobile: o = n(!1) }) {
	let s = r(i, "id"), c = r(i, "isLabelVisible"), l = t(() => {
		let e = {};
		return o.value || (e.role = "table", e["aria-colcount"] = a.value), e;
	});
	return {
		tableChildRole: t(() => o.value ? "list" : "rowgroup"),
		tableLabelId: t(() => {
			if (c.value) return e({ tableId: s.value });
		}),
		tableRoleAttributes: l
	};
}
//#endregion
export { i as default };
