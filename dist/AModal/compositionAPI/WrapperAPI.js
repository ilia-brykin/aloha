import { computed as e, toRef as t } from "vue";
// src/AModal/compositionAPI/WrapperAPI.js
function n(n) {
	let r = t(n, "stop");
	return { clickWrapperStoppPropagationEventMap: e(() => r.value ? { onClick: (e) => e.stopPropagation() } : {}) };
}
export { n as default };
