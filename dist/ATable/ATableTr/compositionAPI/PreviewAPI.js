import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, inject as n, toRef as r } from "vue";
//#region src/ATable/ATableTr/compositionAPI/PreviewAPI.js
function i(i, { hasChildren: a = t(() => !1) }) {
	let o = r(i, "isFooter"), s = r(i, "rowIndex"), c = n("hasPreview"), l = n("previewRightRowIndex"), u = n("previewRightRowIndexLast"), d = t(() => !(a.value || !c.value || o.value)), f = t(() => s.value === l.value), p = t(() => !f.value && s.value === u.value), m = t(() => e({ placeholder: f.value ? "_A_TABLE_ROW_PREVIEW_CLOSE_" : "_A_TABLE_ROW_PREVIEW_OPEN_" }));
	return {
		hasPreviewLocal: d,
		previewAttributes: t(() => d.value ? { "aria-label": m.value } : {}),
		rowClassPreview: t(() => {
			if (d.value) return {
				a_table__row_preview_open: f.value,
				a_table__row_preview_was_open: p.value
			};
		})
	};
}
//#endregion
export { i as default };
