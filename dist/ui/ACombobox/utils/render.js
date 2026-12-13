import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyId as t, AKeyLabel as n } from "../../../const/AKeys.js";
import { getHighlightParts as r } from "./text.js";
import { Teleport as i, h as a } from "vue";
import { isNil as o, toString as s } from "lodash-es";
//#region src/ui/ACombobox/utils/render.js
function c(t, n) {
	let r = s(n);
	return t.translateData ? e({
		placeholder: r,
		alwaysTranslate: t.alwaysTranslate
	}) : r;
}
function l(e, { item: i, index: l, top: u, group: d }) {
	let f = u !== void 0, p = l === e.activeIndex, m = e.isItemDisabled(i), h = r(i[n], e.searchText, {
		filterMode: e.filterMode,
		ignoreDiacritics: e.ignoreDiacritics
	}), g = h.map((e) => e.isMatch ? a("mark", { class: "a_search_highlight" }, e.text) : e.text), _ = f && !o(d) ? a("span", { class: "a_sr_only" }, `, ${c(e, d)}`) : null;
	return a("li", {
		key: `${l}_${s(i[t])}`,
		id: e.getOptionId(l),
		role: "option",
		"aria-disabled": m ? "true" : void 0,
		"aria-selected": p ? "true" : "false",
		class: ["a_combobox__option", {
			a_combobox__option_active: p,
			a_combobox__option_disabled: m,
			a_combobox__option_virtual: f
		}],
		"aria-posinset": f ? l + 1 : void 0,
		"aria-setsize": f ? e.suggestions.length : void 0,
		"data-virtual-index": f ? l : void 0,
		style: f ? {
			top: `${u}px`,
			height: `${e.virtualItemSizeLocal}px`
		} : void 0,
		onClick: () => e.selectOption(l)
	}, [e.$slots.option ? e.$slots.option({
		highlight: g,
		index: l,
		isActive: p,
		isDisabled: m,
		item: e.getOriginalItem(i),
		label: i[n],
		parts: h
	}) : g, _]);
}
function u(e, { group: t, groupIndex: n, top: r }) {
	return a("li", {
		key: `group_${n}_${s(t)}`,
		class: "a_combobox__group__label a_combobox__group__label_virtual",
		role: "presentation",
		"aria-hidden": "true",
		style: {
			top: `${r}px`,
			height: `${e.virtualItemSizeLocal}px`
		}
	}, c(e, t));
}
function d(e) {
	return e.isVirtualActive ? e.virtualEntries.map((t) => t.isGroup ? u(e, t) : l(e, t)) : e.optionGroups.map((t, n) => {
		if (o(t.group)) return t.options.map((t) => l(e, t));
		let r = `${e.htmlIdLocal}_group_${n}`, i = s(t.group);
		return a("li", {
			key: `group_${n}_${i}`,
			role: "none"
		}, [a("ul", {
			class: "a_combobox__group",
			role: "group",
			"aria-labelledby": r
		}, [a("li", {
			id: r,
			class: "a_combobox__group__label",
			role: "presentation"
		}, c(e, t.group)), ...t.options.map((t) => l(e, t))])]);
	});
}
function f(e, { listboxId: t, hasLabel: n, footer: r = null }) {
	return a(i, {
		to: e.popperContainerIdSelector,
		disabled: !e.isTeleported
	}, [a("div", {
		ref: "popupRef",
		class: ["a_combobox__popup", {
			a_combobox__popup_in_body: e.isTeleported && !e.isSheet,
			a_combobox__popup_sheet: e.isSheet
		}],
		"data-owner": e.htmlIdLocal,
		hidden: !e.isPopupVisible,
		style: e.popupStyle,
		onMousedown: e.onOptionMousedown
	}, [
		a("ul", {
			ref: "listboxRef",
			id: t,
			role: "listbox",
			"aria-labelledby": n ? `${e.htmlIdLocal}_label` : void 0,
			class: ["a_combobox__listbox", { a_combobox__listbox_virtual: e.isVirtualActive }],
			style: e.isVirtualActive ? { height: `${e.virtualTotalHeight}px` } : void 0,
			hidden: !e.isListVisible
		}, e.isListVisible ? d(e) : []),
		e.isEmptyVisible && a("div", {
			"aria-hidden": "true",
			class: "a_combobox__empty"
		}, e.statusText),
		r
	])]);
}
function p(e) {
	return a("span", {
		class: "a_sr_only a_combobox__status",
		role: "status"
	}, e.statusText);
}
//#endregion
export { f as renderListboxPopup, p as renderListboxStatus };
