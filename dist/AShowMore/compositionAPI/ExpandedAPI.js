import { computed as e, ref as t } from "vue";
//#region src/AShowMore/compositionAPI/ExpandedAPI.js
function n({ hasTextAndLength: n = e(() => !1), isOpen: r = t(!1) }) {
	return { ariaExpanded: e(() => {
		if (n.value) return r.value ? "true" : "false";
	}) };
}
//#endregion
export { n as default };
