import { computed as e } from "vue";
// src/ATabs/ATabsTab/compositionAPI/AttributesAPI.js
function t({ isActive: t = e(() => !1) }) {
	return { tabindexLocal: e(() => t.value ? 0 : -1) };
}
export { t as default };
