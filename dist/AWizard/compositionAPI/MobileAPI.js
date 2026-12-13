import e from "../../compositionAPI/AMobileAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/AWizard/compositionAPI/MobileAPI.js
function r(r) {
	let i = n(r, "isMobile"), { isMobileWidth: a } = e();
	return { isMobileLocal: t(() => i.value || a.value) };
}
//#endregion
export { r as default };
