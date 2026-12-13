import { computed as e, inject as t, ref as n, toRef as r } from "vue";
//#region src/ATable/ATableTr/compositionAPI/MobileAPI.js
function i(i) {
	let a = r(i, "allVisibleMobileColumns"), o = r(i, "countVisibleMobileColumns"), s = t("isMobile"), c = n(!1), l = e(() => a.value.length - o.value), u = e(() => s.value && a.value.length > o.value), d = e(() => l.value === 1 ? "_A_TABLE_MOBILE_TR_PLUS_FIELD_" : "_A_TABLE_MOBILE_TR_PLUS_FIELDS_{{count}}_");
	return {
		countInvisibleMobileColumns: l,
		isAllColumnsVisibleMobile: c,
		isBtnToggleAllColumnsVisible: u,
		textBtnToggleAllColumns: e(() => c.value ? "_A_TABLE_MOBILE_TR_CLOSE_" : d.value),
		toggleAllColumnsVisibleMobile: ({ $event: e }) => {
			c.value = !c.value, e.stopPropagation();
		}
	};
}
//#endregion
export { i as default };
