import { computed as e } from "vue";
//#region src/ui/ASlider/compositionAPI/AttributesAPI.js
function t(t, { htmlIdLocal: n = e(() => "") }) {
	return { secondButtonHtmlId: e(() => `${n.value}_second`) };
}
//#endregion
export { t as default };
