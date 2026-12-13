import { computed as e, inject as t, toRef as n } from "vue";
import { get as r, isUndefined as i } from "lodash-es";
//#region src/AAccordion/AAccordionItem/compositionAPI/AttributesAPI.js
var a = 6;
function o(o, { classButtonLocal: s = e(() => void 0), isOpen: c = e(() => !1), toggleLocal: l = () => {}, currentId: u = e(() => "") }) {
	let d = n(o, "item"), f = n(o, "itemsCount"), p = n(o, "parentsIds"), m = t("alwaysOpen"), h = t("classButton"), g = t("disabled"), _ = t("headerTag"), v = t("id"), y = t("isCaret"), b = t("keyContent"), x = t("keyLabel"), S = t("oneItemAlwaysOpen"), C = t("readonly"), w = t("withGap"), T = e(() => !!(g.value || d.value.disabled)), E = e(() => i(d.value.isCaret) ? y.value : d.value.isCaret), D = e(() => C.value || d.value.readonly), O = e(() => !m.value && S.value && c.value), k = e(() => `${v.value}_${u.value}`), A = e(() => d.value.id || `${k.value}_button`), j = e(() => {
		let e = /^h([1-6])$/i.exec(_.value || "");
		return e ? `h${Math.min(6, +e[1] + p.value.length)}` : _.value || "div";
	}), M = e(() => D.value ? "div" : "button"), N = e(() => {
		let e = {
			class: [
				"a_accordion__button",
				h.value,
				s.value,
				{
					a_accordion__button_open: c.value,
					a_accordion__button_close: !c.value,
					a_accordion__button_has_not_caret: !E.value,
					a_accordion__button_with_gap: w.value,
					readonly: D.value
				}
			],
			id: A.value
		};
		return D.value || (e.type = "button", e["aria-expanded"] = c.value ? "true" : "false", e["aria-controls"] = k.value, e.disabled = T.value, O.value ? e["aria-disabled"] = "true" : e.onClick = l), e;
	}), P = e(() => {
		let e = { id: k.value };
		return D.value || (e["aria-labelledby"] = A.value, f.value <= a && (e.role = "region")), e;
	}), F = e(() => x.value ? r(d.value, x.value) : "");
	return {
		buttonAttributes: N,
		buttonTag: M,
		collapseAttributes: P,
		contentLocal: e(() => b.value ? r(d.value, b.value) : ""),
		headerTagLocal: j,
		idForCollapse: k,
		isCaretLocal: E,
		labelLocal: F
	};
}
//#endregion
export { o as default };
