import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyId as t, AKeyLabel as n } from "../../../const/AKeys.js";
import { getHighlightParts as r } from "./text.js";
import { Teleport as i, h as a } from "vue";
import { isNil as o, toString as s } from "lodash-es";
//#region src/ui/ACombobox/utils/render.js
function c(e, { item: i, index: o }) {
	let c = o === e.activeIndex, l = e.isItemDisabled(i), u = r(i[n], e.searchText, {
		filterMode: e.filterMode,
		ignoreDiacritics: e.ignoreDiacritics
	}), d = u.map((e) => e.isMatch ? a("mark", { class: "a_search_highlight" }, e.text) : e.text);
	return a("li", {
		key: `${o}_${s(i[t])}`,
		id: e.getOptionId(o),
		role: "option",
		"aria-disabled": l ? "true" : void 0,
		"aria-selected": c ? "true" : "false",
		class: ["a_combobox__option", {
			a_combobox__option_active: c,
			a_combobox__option_disabled: l
		}],
		onClick: () => e.selectOption(o)
	}, e.$slots.option ? e.$slots.option({
		highlight: d,
		index: o,
		isActive: c,
		isDisabled: l,
		item: e.getOriginalItem(i),
		label: i[n],
		parts: u
	}) : d);
}
function l(t) {
	return t.optionGroups.map((n, r) => {
		if (o(n.group)) return n.options.map((e) => c(t, e));
		let i = `${t.htmlIdLocal}_group_${r}`, l = s(n.group);
		return a("li", {
			key: `group_${r}_${l}`,
			role: "none"
		}, [a("ul", {
			class: "a_combobox__group",
			role: "group",
			"aria-labelledby": i
		}, [a("li", {
			id: i,
			class: "a_combobox__group__label",
			role: "presentation"
		}, t.translateData ? e({
			placeholder: l,
			alwaysTranslate: t.alwaysTranslate
		}) : l), ...n.options.map((e) => c(t, e))])]);
	});
}
function u(e, { listboxId: t, hasLabel: n, footer: r = null }) {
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
			id: t,
			role: "listbox",
			"aria-labelledby": n ? `${e.htmlIdLocal}_label` : void 0,
			class: "a_combobox__listbox",
			hidden: !e.isListVisible
		}, e.isListVisible ? l(e) : []),
		e.isEmptyVisible && a("div", {
			"aria-hidden": "true",
			class: "a_combobox__empty"
		}, e.statusText),
		r
	])]);
}
function d(e) {
	return a("span", {
		class: "a_sr_only a_combobox__status",
		role: "status"
	}, e.statusText);
}
//#endregion
export { u as renderListboxPopup, d as renderListboxStatus };
