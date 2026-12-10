import { computed as e, toRef as t } from "vue";
// src/AModal/compositionAPI/AttributesAPI.js
function n(n) {
	let r = t(n, "hideHeader"), i = t(n, "id");
	return { headerId: e(() => {
		if (!r.value) return `${i.value}_header`;
	}) };
}
export { n as default };
