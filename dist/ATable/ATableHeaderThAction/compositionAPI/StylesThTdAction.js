import { computed as e, inject as t } from "vue";
// src/ATable/ATableHeaderThAction/compositionAPI/StylesThTdAction.js
function n() {
	let n = t("columnActionsWidthMinLocal"), r = t("modelIsTableWithoutScroll");
	return { stylesThTd: e(() => r.value ? {} : { style: `width: ${n.value}px;` }) };
}
export { n as default };
