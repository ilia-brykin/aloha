import { computed as e, toRef as t } from "vue";
//#region src/AModal/compositionAPI/WrapperAPI.js
function n(n) {
	let r = t(n, "stop");
	return { clickWrapperStoppPropagationEventMap: e(() => r.value ? { onClick: (e) => e.stopPropagation() } : {}) };
}
//#endregion
export { n as default };
