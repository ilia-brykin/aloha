import { computed as e, toRef as t } from "vue";
import { snakeCase as n } from "lodash-es";
//#region src/AWizard/compositionAPI/ClassAPI.js
function r(r, { subTypeLocal: i = e(() => void 0) }) {
	let a = t(r, "type"), o = t(r, "isStepsJustified");
	return { classWizard: e(() => {
		let e = `a_wizard a_wizard_${a.value}`;
		return o.value && (e += " a_wizard_justified"), i.value && (e += ` a_wizard_${a.value}_${n(i.value)}`), e;
	}) };
}
//#endregion
export { r as default };
