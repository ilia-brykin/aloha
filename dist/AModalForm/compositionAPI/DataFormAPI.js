import { computed as e, toRef as t } from "vue";
// src/AModalForm/compositionAPI/DataFormAPI.js
function n(n) {
	let r = t(n, "dataForm");
	return { hasDataForm: e(() => r.value.length > 0) };
}
export { n as default };
