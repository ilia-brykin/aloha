import { computed as e, toRef as t } from "vue";
import { get as n } from "lodash-es";
//#region src/ATabs/ATabsTab/compositionAPI/DisabledAPI.js
function r({ tab: e, disabled: t, keyDisabled: r }) {
	return t ? !0 : !!(r && n(e, r) === !0);
}
function i(n) {
	let i = t(n, "disabled"), a = t(n, "keyDisabled"), o = t(n, "tab");
	return { isDisabled: e(() => r({
		tab: o.value,
		disabled: i.value,
		keyDisabled: a.value
	})) };
}
//#endregion
export { i as default, r as isTabDisabled };
