import { computed as e, toRef as t } from "vue";
//#region src/AModal/compositionAPI/AttributesAPI.js
function n(n) {
	let r = t(n, "hideHeader"), i = t(n, "id");
	return { headerId: e(() => {
		if (!r.value) return `${i.value}_header`;
	}) };
}
//#endregion
export { n as default };
