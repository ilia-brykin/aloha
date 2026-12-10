import { computed as e } from "vue";
// src/ui/AValidatedJson/compositionAPI/AttributesAPI.js
function t(t, { htmlIdLocal: n = e(() => void 0) }) {
	return { btnIdAdd: e(() => `${n.value}_btn_add`) };
}
export { t as default };
