import e from "../../../AIcon/Icons/EyeClose.js";
import t from "../../../AIcon/Icons/EyeOpen.js";
import { computed as n, toRef as r } from "vue";
//#region src/ui/AInput/compositionAPI/PasswordAPI.js
function i(i, { setTypeLocal: a = () => {}, typeForInput: o = n(() => "") }) {
	let s = r(i, "showPassword"), c = r(i, "type"), l = n(() => !!(c.value === "password" && s.value)), u = n(() => o.value === "password");
	return {
		iconBtnShowPassword: n(() => u.value ? e : t),
		isBtnShowPasswordVisible: l,
		titleBtnShowPassword: n(() => u.value ? "_A_INPUT_SHOW_PASSWORD_" : "_A_INPUT_HIDE_PASSWORD_"),
		toggleTypePassword: () => {
			a({ type: u.value ? "text" : "password" });
		}
	};
}
//#endregion
export { i as default };
