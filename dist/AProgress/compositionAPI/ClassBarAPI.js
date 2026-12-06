import { computed as e, toRef as t } from "vue";
import { isFunction as n } from "lodash-es";
//#region src/AProgress/compositionAPI/ClassBarAPI.js
function r(r, { widthPercent: i = e(() => 0) }) {
	let a = t(r, "classProgressBar");
	return { classProgressBarLocal: e(() => n(a.value) ? a.value(i.value) : a.value) };
}
//#endregion
export { r as default };
