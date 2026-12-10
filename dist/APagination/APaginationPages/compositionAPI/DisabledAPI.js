import { computed as e, toRef as t } from "vue";
// src/APagination/APaginationPages/compositionAPI/DisabledAPI.js
function n(n, { currentItem: r = e(() => 1), maxItems: i = e(() => 1) }) {
	let a = t(n, "disabled");
	return {
		disabledButtonFirstPage: e(() => a.value || r.value === 1),
		disabledButtonLastPage: e(() => a.value || r.value === i.value)
	};
}
export { n as default };
