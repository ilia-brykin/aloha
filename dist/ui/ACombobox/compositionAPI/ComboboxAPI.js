import { isBrowser as e } from "../../../utils/isBrowser.js";
import t, { getTranslatedText as n } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import r from "../../../ATooltip/compositionAPI/PopperContainerAPI.js";
import i from "./ListboxAPI.js";
import a from "./PopupAPI.js";
import o from "./SuggestionsAPI.js";
import s from "./VirtualAPI.js";
import { computed as c, onMounted as l, ref as u } from "vue";
import { get as d, isNil as f } from "lodash-es";
//#region src/ui/ACombobox/compositionAPI/ComboboxAPI.js
var p = {
	loading: "_A_COMBOBOX_LOADING_",
	noResults: "_A_COMBOBOX_NO_RESULTS_",
	results: "_A_COMBOBOX_RESULTS_{{count}}_"
};
function m(m, h, { changeModel: g = () => {}, htmlIdLocal: _ = c(() => ""), inputRef: v = u(void 0), isExcluded: y = void 0, onSelectOption: b = void 0, referenceRef: x = void 0, setText: S = void 0, text: C = void 0, textsLocal: w = c(() => p), zIndexToken: T = "--a_combobox_z_index" }) {
	let { dataLocal: E, getOriginalItem: D, loading: O, search: k, searchText: A, stopSearch: j, suggestions: M } = o(m, { isExcluded: y }), N = u(void 0), P = () => !1, F = i(m, h, {
		changeModel: g,
		getInputElement: () => v.value,
		getOriginalItem: D,
		htmlIdLocal: _,
		loading: O,
		onSelectOption: b,
		scrollToOption: (e) => P(e),
		search: k,
		setText: S,
		stopSearch: j,
		suggestions: M,
		text: C
	}), I = s(m, {
		activeIndex: F.activeIndex,
		isListVisible: F.isListVisible,
		popupRef: N,
		suggestions: M
	});
	P = I.scrollToOptionVirtual;
	let { replaceText: L } = t(), R = c(() => {
		if (!F.isOpen.value) return "";
		let e = "results";
		O.value ? e = "loading" : M.value.length || (e = "noResults");
		let t = { count: M.value.length }, r = n({
			placeholder: w.value[e] || p[e],
			extra: t,
			alwaysTranslate: m.alwaysTranslate
		});
		return L({
			text: r,
			object: t
		});
	}), z = c(() => {
		let e = [];
		return M.value.forEach((t, n) => {
			let r = m.keyGroup ? d(t, m.keyGroup) : void 0, i = e[e.length - 1];
			(!i || i.group !== r) && (i = {
				group: r,
				options: []
			}, e.push(i)), i.options.push({
				item: t,
				index: n
			});
		}), e;
	}), B = u(!1), V = c(() => F.isOpen.value && !O.value && !M.value.length), H = c(() => F.isListVisible.value || V.value), { addPopperContainerInBody: U, popperContainerIdSelector: W } = r(m), { isSheet: G, isTeleported: K, sheetBottom: q } = a(m, {
		inputRef: x || v,
		isMounted: B,
		isPopupVisible: H,
		onReferenceHidden: () => F.close(),
		popupRef: N
	});
	e() && U({ className: "a_popup_container" }), l(() => {
		B.value = !0;
	});
	let J = c(() => ({
		bottom: G.value ? `${q.value}px` : void 0,
		[T]: f(m.zIndex) ? void 0 : m.zIndex
	}));
	return {
		...F,
		...I,
		dataLocal: E,
		getOriginalItem: D,
		isEmptyVisible: V,
		isPopupVisible: H,
		isSheet: G,
		isTeleported: K,
		loading: O,
		optionGroups: z,
		popperContainerIdSelector: W,
		popupRef: N,
		popupStyle: J,
		searchText: A,
		sheetBottom: q,
		statusText: R,
		suggestions: M
	};
}
//#endregion
export { p as TEXTS_SUGGESTIONS_DEFAULT, m as default };
