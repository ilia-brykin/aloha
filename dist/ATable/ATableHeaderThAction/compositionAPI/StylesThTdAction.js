import { computed as e, inject as t } from "vue";
//#region src/ATable/ATableHeaderThAction/compositionAPI/StylesThTdAction.js
function n() {
	let n = t("columnActionsWidthMinLocal"), r = t("modelIsTableWithoutScroll");
	return { stylesThTd: e(() => r.value ? {} : { style: `width: ${n.value}px;` }) };
}
//#endregion
export { n as default };
