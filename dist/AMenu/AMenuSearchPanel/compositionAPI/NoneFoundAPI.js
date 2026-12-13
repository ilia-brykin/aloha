import { computed as e, toRef as t } from "vue";
//#region src/AMenu/AMenuSearchPanel/compositionAPI/NoneFoundAPI.js
function n(n) {
	let r = t(n, "itemsWithSearch"), i = t(n, "isSearchActive");
	return { isNoneFound: e(() => i.value ? r.value.length === 0 : !1) };
}
//#endregion
export { n as default };
