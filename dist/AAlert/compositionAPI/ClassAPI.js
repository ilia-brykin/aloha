import { computed as e, toRef as t } from "vue";
//#region src/AAlert/compositionAPI/ClassAPI.js
function n(n) {
	let r = t(n, "type");
	return {
		alertClassLocal: e(() => `a_alert a_alert_${r.value}`),
		alertParentClassLocal: e(() => `a_alert__parent_${r.value}`)
	};
}
//#endregion
export { n as default };
