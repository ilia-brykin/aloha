import { computed as e, toRef as t } from "vue";
// src/AMenu/AMenuSearchPanel/compositionAPI/NoneFoundAPI.js
function n(n) {
	let r = t(n, "itemsWithSearch"), i = t(n, "isSearchActive");
	return { isNoneFound: e(() => i.value ? r.value.length === 0 : !1) };
}
export { n as default };
