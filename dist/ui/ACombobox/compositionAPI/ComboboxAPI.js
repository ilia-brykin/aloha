import { isBrowser as e } from "../../../utils/isBrowser.js";
import t, { getTranslatedText as n } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import r from "../../../ATooltip/compositionAPI/PopperContainerAPI.js";
import i from "./ListboxAPI.js";
import a from "./PopupAPI.js";
import o from "./SuggestionsAPI.js";
import { computed as s, onMounted as c, ref as l } from "vue";
import { get as u, isNil as d } from "lodash-es";
//#region src/ui/ACombobox/compositionAPI/ComboboxAPI.js
var f = {
	loading: "_A_COMBOBOX_LOADING_",
	noResults: "_A_COMBOBOX_NO_RESULTS_",
	results: "_A_COMBOBOX_RESULTS_{{count}}_"
};
function p(p, m, { changeModel: h = () => {}, htmlIdLocal: g = s(() => ""), inputRef: _ = l(void 0), isExcluded: v = void 0, onSelectOption: y = void 0, referenceRef: b = void 0, setText: x = void 0, text: S = void 0, textsLocal: C = s(() => f), zIndexToken: w = "--a_combobox_z_index" }) {
	let { dataLocal: T, getOriginalItem: E, loading: D, search: O, searchText: k, stopSearch: A, suggestions: j } = o(p, { isExcluded: v }), M = i(p, m, {
		changeModel: h,
		getInputElement: () => _.value,
		getOriginalItem: E,
		htmlIdLocal: g,
		loading: D,
		onSelectOption: y,
		search: O,
		setText: x,
		stopSearch: A,
		suggestions: j,
		text: S
	}), { replaceText: N } = t(), P = s(() => {
		if (!M.isOpen.value) return "";
		let e = "results";
		D.value ? e = "loading" : j.value.length || (e = "noResults");
		let t = { count: j.value.length }, r = n({
			placeholder: C.value[e] || f[e],
			extra: t,
			alwaysTranslate: p.alwaysTranslate
		});
		return N({
			text: r,
			object: t
		});
	}), F = s(() => {
		let e = [];
		return j.value.forEach((t, n) => {
			let r = p.keyGroup ? u(t, p.keyGroup) : void 0, i = e[e.length - 1];
			(!i || i.group !== r) && (i = {
				group: r,
				options: []
			}, e.push(i)), i.options.push({
				item: t,
				index: n
			});
		}), e;
	}), I = l(void 0), L = l(!1), R = s(() => M.isOpen.value && !D.value && !j.value.length), z = s(() => M.isListVisible.value || R.value), { addPopperContainerInBody: B, popperContainerIdSelector: V } = r(p), { isSheet: H, isTeleported: U, sheetBottom: W } = a(p, {
		inputRef: b || _,
		isMounted: L,
		isPopupVisible: z,
		onReferenceHidden: () => M.close(),
		popupRef: I
	});
	e() && B({ className: "a_popup_container" }), c(() => {
		L.value = !0;
	});
	let G = s(() => ({
		bottom: H.value ? `${W.value}px` : void 0,
		[w]: d(p.zIndex) ? void 0 : p.zIndex
	}));
	return {
		...M,
		dataLocal: T,
		getOriginalItem: E,
		isEmptyVisible: R,
		isPopupVisible: z,
		isSheet: H,
		isTeleported: U,
		loading: D,
		optionGroups: F,
		popperContainerIdSelector: V,
		popupRef: I,
		popupStyle: G,
		searchText: k,
		sheetBottom: W,
		statusText: P,
		suggestions: j
	};
}
//#endregion
export { f as TEXTS_SUGGESTIONS_DEFAULT, p as default };
