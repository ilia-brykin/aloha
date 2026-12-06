import e from "../../../const/AKeysCode.js";
import { isClickTags as t } from "../../utils/utils.js";
import { computed as n, inject as r, toRef as i } from "vue";
import { isFunction as a } from "lodash-es";
//#region src/ATable/ATableTr/compositionAPI/AttributesAPI.js
function o(o, { hasChildren: s = n(() => !1), hasPreviewLocal: c = n(() => !1), rowClassChildren: l = n(() => void 0), rowClassLevelChildren: u = n(() => void 0), rowClassPreview: d = n(() => void 0), toggleChildren: f = () => {} }) {
	let p = i(o, "disabledPreview"), m = i(o, "disabledPreviewRowCallback"), h = i(o, "isFooter"), g = i(o, "isTreeCollapsible"), _ = i(o, "level"), v = i(o, "row"), y = i(o, "rowClass"), b = i(o, "rowIndex"), x = i(o, "rowIndexPath"), S = r("isMobile"), C = r("onTogglePreview"), w = r("tableId"), T = n(() => {
		let e = h.value ? "_footer" : "", t = x.value || b.value;
		return `${w.value}${e}_${t}`;
	}), E = n(() => a(y.value) ? y.value({
		level: _.value,
		row: v.value,
		rowindex: b.value
	}) : y.value), D = n(() => [
		"a_table__row a_table__body__row a_table__row_hover",
		l.value,
		u.value,
		d.value,
		E.value
	]), O = n(() => S.value ? "listitem" : "row"), k = n(() => a(m.value) ? m.value({
		row: v.value,
		rowIndex: b.value
	}) : p.value), A = (e) => {
		t({
			$event: e,
			tagsName: [
				"A",
				"BUTTON",
				"INPUT",
				"LABEL"
			],
			classStop: "a_table__row"
		}) || (s.value ? f() : c.value && C({
			row: v.value,
			rowIndex: b.value
		}));
	}, j = (t) => {
		t.keyCode === e.enter && A(t);
	};
	return {
		disabledPreviewRow: k,
		eventsLocal: n(() => (g.value && s.value || c.value) && !k.value ? {
			tabindex: 0,
			onClick: A,
			onKeydown: j
		} : {}),
		roleLocal: O,
		rowClassComputed: D,
		rowHtmlId: T
	};
}
//#endregion
export { o as default };
