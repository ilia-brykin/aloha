import { computed as e, toRef as t } from "vue";
//#region src/AElement/compositionAPI/DisabledAPI.js
function n(n) {
	let r = t(n, "type"), i = t(n, "disabled");
	return { disabledLocal: e(() => {
		if ([
			"button",
			"submit",
			"reset"
		].indexOf(r.value) !== -1 && i.value) return !0;
	}) };
}
//#endregion
export { n as default };
