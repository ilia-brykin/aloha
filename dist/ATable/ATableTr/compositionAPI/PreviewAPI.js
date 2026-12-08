import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, inject as n, toRef as r } from "vue";
//#region src/ATable/ATableTr/compositionAPI/PreviewAPI.js
function i(i, { hasChildren: a = t(() => !1) }) {
	let o = r(i, "isFooter"), s = r(i, "isPreviewDownOpen"), c = r(i, "level"), l = r(i, "rowIndex"), u = n("hasPreview"), d = n("isPreviewDown"), f = n("previewRightRowIndex"), p = n("previewRightRowIndexLast"), m = t(() => !(a.value || !u.value || o.value || c.value !== 1)), h = t(() => l.value === f.value), g = t(() => !h.value && l.value === p.value), _ = t(() => d.value ? !!s.value : h.value), v = t(() => e({ placeholder: _.value ? "_A_TABLE_ROW_PREVIEW_CLOSE_" : "_A_TABLE_ROW_PREVIEW_OPEN_" }));
	return {
		hasPreviewLocal: m,
		previewAttributes: t(() => m.value ? {
			"aria-label": v.value,
			"aria-expanded": d.value ? _.value : void 0
		} : {}),
		rowClassPreview: t(() => {
			if (m.value) return {
				a_table__row_preview_open: h.value,
				a_table__row_preview_was_open: g.value
			};
		})
	};
}
//#endregion
export { i as default };
