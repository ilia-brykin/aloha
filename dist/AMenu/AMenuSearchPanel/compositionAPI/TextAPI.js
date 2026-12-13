import { computed as e } from "vue";
//#region src/AMenu/AMenuSearchPanel/compositionAPI/TextAPI.js
function t(t, { isNoneFound: n = e(() => !1) }) {
	return { textLocal: e(() => n.value ? "_A_MENU_2_SEARCH_NONE_FOUND_" : "_A_MENU_2_SEARCH_ELEMENTS_{{count}}_") };
}
//#endregion
export { t as default };
