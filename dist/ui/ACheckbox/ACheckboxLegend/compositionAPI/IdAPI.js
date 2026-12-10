import { computed as e, toRef as t } from "vue";
// src/ui/ACheckbox/ACheckboxLegend/compositionAPI/IdAPI.js
function n(n) {
	let r = t(n, "id"), i = e(() => `${r.value}_legend`);
	return {
		idGroup: e(() => `${r.value}_group`),
		idLocal: i
	};
}
export { n as default };
