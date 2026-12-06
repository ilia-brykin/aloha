import { computed as e, toRef as t } from "vue";
//#region src/ui/AInputOtp/compositionAPI/AttributesAPI.js
var n = { numeric: "numeric" };
function r(r) {
	let i = t(r, "autocomplete"), a = t(r, "charType"), o = t(r, "inputmode"), s = t(r, "mask"), c = t(r, "size"), l = t(r, "variant"), u = e(() => o.value || n[a.value] || "text"), d = e(() => s.value ? "password" : "text");
	return {
		classLocal: e(() => [
			"a_input_otp",
			`a_input_otp_${l.value}`,
			{ [`a_input_otp_${c.value}`]: !!c.value }
		]),
		getAutocomplete: ({ index: e }) => e === 0 ? i.value : "off",
		inputmodeLocal: u,
		typeLocal: d
	};
}
//#endregion
export { r as default };
