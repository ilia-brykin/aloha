import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ui/AInput/compositionAPI/TypeAPI.js
function r(r) {
	let i = n(r, "type"), a = t(void 0);
	return {
		setTypeLocal: ({ type: e } = {}) => {
			e ? a.value = e : a.value = i.value;
		},
		typeForInput: e(() => a.value === "integer" ? "text" : a.value)
	};
}
//#endregion
export { r as default };
