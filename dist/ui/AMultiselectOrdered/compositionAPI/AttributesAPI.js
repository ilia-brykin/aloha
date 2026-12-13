import { computed as e } from "vue";
//#region src/ui/AMultiselectOrdered/compositionAPI/AttributesAPI.js
function t(t, { htmlIdLocal: n = e(() => "") }) {
	return { idForSelect: e(() => `${n.value}_select`) };
}
//#endregion
export { t as default };
