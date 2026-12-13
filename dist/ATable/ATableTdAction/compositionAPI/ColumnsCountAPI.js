import { computed as e, inject as t } from "vue";
//#region src/ATable/ATableTdAction/compositionAPI/ColumnsCountAPI.js
function n() {
	let n = t("columnsScrollInvisible"), r = t("modelIsTableWithoutScroll"), i = e(() => n.value.length), a = e(() => r.value ? i.value > 0 : !1);
	return {
		columnsScrollInvisibleText: e(() => i.value === 1 ? "_A_TABLE_DROPDOWN_HIDE_FIELD_TEXT_" : "_A_TABLE_DROPDOWN_HIDE_FIELDS_TEXT_{{count}}_"),
		countColumnsScrollInvisible: i,
		isColumnsScrollInvisibleDropdownVisible: a
	};
}
//#endregion
export { n as default };
