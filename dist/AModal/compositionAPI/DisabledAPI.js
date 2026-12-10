import { computed as e, toRef as t } from "vue";
// src/AModal/compositionAPI/DisabledAPI.js
function n(n) {
	let r = t(n, "disabled"), i = t(n, "loading");
	return { disabledLocal: e(() => r.value || i.value) };
}
export { n as default };
