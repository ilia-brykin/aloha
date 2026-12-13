import { computed as e, toRef as t } from "vue";
//#region src/ui/ADatepicker/panel/APanelYearItem/compositionAPI/AttributesAPI.js
function n(n) {
	let r = t(n, "isDisabled"), i = t(n, "prefixForId"), a = t(n, "year"), o = t(n, "yearFromValue"), s = t(n, "yearIndex"), c = e(() => r.value(a.value)), l = e(() => o.value === a.value), u = e(() => `${i.value}${s.value}`);
	return {
		ariaSelected: e(() => `${l.value}`),
		idForList: u,
		isDisabledLocal: c,
		isYearActive: l
	};
}
//#endregion
export { n as default };
