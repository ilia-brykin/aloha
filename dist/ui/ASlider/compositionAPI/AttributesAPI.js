import { computed as e } from "vue";
// src/ui/ASlider/compositionAPI/AttributesAPI.js
function t(t, { htmlIdLocal: n = e(() => "") }) {
	return { secondButtonHtmlId: e(() => `${n.value}_second`) };
}
export { t as default };
