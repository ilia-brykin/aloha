import { isDev as e } from "../../utils/isDev.js";
import { get as t, isFunction as n, isNil as r } from "lodash-es";
//#region src/ATable/utils/utils.js
function i(e) {
	let t = {};
	return e.forEach((e) => {
		t[e.id] = !e.hide;
	}), t;
}
function a({ element: e, tagsName: t, classStop: n }) {
	if (e && e.tagName) {
		if (t.indexOf(e.tagName) !== -1) return !0;
		if (e.classList.contains(n)) return !1;
		if (e.parentElement) return a({
			element: e.parentElement,
			tagsName: t,
			classStop: n
		});
	}
	return !1;
}
function o({ $event: e, classStop: t = "", tagsName: n = [] } = {}) {
	return e && e.target ? a({
		element: e.target,
		tagsName: n,
		classStop: t
	}) : !1;
}
function s({ column: e, modelColumnsVisibleLocal: t }) {
	return e.isRender === !1 ? !1 : e.id in t ? !!t[e.id] : !e.hide;
}
function c({ column: e }) {
	return e.isRender !== !1 && !e.hide;
}
function l({ columnIndex: e, indexFirstScrollInvisibleColumn: t }) {
	return r(t) ? !0 : e < t;
}
function u({ column: e, columnIndex: t, modelIsTableWithoutScroll: n, modelColumnsVisibleLocal: r, indexFirstScrollInvisibleColumn: i }) {
	return n ? s({
		column: e,
		modelColumnsVisibleLocal: r
	}) && l({
		columnIndex: t,
		indexFirstScrollInvisibleColumn: i
	}) : s({
		column: e,
		modelColumnsVisibleLocal: r
	});
}
function d({ tableId: e }) {
	return `${e}_preview_right`;
}
function f({ tableId: e }) {
	return `${e}_multiple_panel`;
}
function p({ tableId: e }) {
	return `${e}_btn_multiple`;
}
function m({ tableId: e }) {
	return `${e}_header_label`;
}
function h({ row: e, rowIndex: n, keyId: r }) {
	return r ? t(e, r) : n;
}
var g = !1;
function _() {
	!g && e() && (g = !0, console.warn("ATable: the prop `preview` is set, but the slot `preview` is missing."));
}
function v({ rowAction: e, row: t, rowIndex: r }) {
	return e.isHidden ? !1 : !n(e.isHiddenCallback) || !e.isHiddenCallback({
		row: t,
		rowIndex: r
	});
}
//#endregion
export { i as getModelColumnsVisibleDefault, p as getMultipleButtonId, f as getMultiplePanelId, d as getPreviewRightId, h as getRowIdOrIndex, m as getTableLabelId, o as isClickTags, u as isColumnVisible, s as isColumnVisibleFromModel, c as isColumnVisibleWithoutModel, v as isRowActionVisible, _ as warnPreviewSlotMissing };
