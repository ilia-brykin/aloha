import { computed as e, toRef as t } from "vue";
import { isNil as n } from "lodash-es";
//#region src/AProgress/compositionAPI/DurationAPI.js
function r(r) {
	let i = t(r, "duration");
	return { durationLocal: e(() => {
		if (!n(i.value)) return `${i.value}s`;
	}) };
}
//#endregion
export { r as default };
