import { computed as e, toRef as t } from "vue";
import { isNumber as n } from "lodash-es";
//#region src/AProgressCircle/compositionAPI/CircleSizesAPI.js
function r(r) {
	let i = t(r, "width");
	return { sizesLocal: e(() => n(i.value) ? `height: ${i.value}px; width: ${i.value}px;` : `height: ${i.value}; width: ${i.value};`) };
}
//#endregion
export { r as default };
