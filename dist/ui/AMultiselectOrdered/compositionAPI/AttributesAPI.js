import { computed as e } from "vue";
// src/ui/AMultiselectOrdered/compositionAPI/AttributesAPI.js
function t(t, { htmlIdLocal: n = e(() => "") }) {
	return { idForSelect: e(() => `${n.value}_select`) };
}
export { t as default };
