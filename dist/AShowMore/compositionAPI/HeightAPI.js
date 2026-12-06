import { computed as e, ref as t, toRef as n } from "vue";
//#region src/AShowMore/compositionAPI/HeightAPI.js
function r(r, { hasTextAndLength: i = e(() => !1), isOpen: a = t(!1) }) {
	let o = n(r, "height");
	return { maxHeightStyle: e(() => {
		if (!(i.value || a.value)) return o.value === 0 ? "max-height: none;" : `max-height: ${o.value}px`;
	}) };
}
//#endregion
export { r as default };
