import { computed as e, ref as t } from "vue";
import { filter as n } from "lodash-es";
//#region src/ATable/compositionAPI/MobileColumnsAPI.js
function r({ columnsOrdered: r = t([]), isMobile: i = t(!1), modelColumnsVisibleLocal: a = t({}) }) {
	return { allVisibleMobileColumns: e(() => i.value ? n(r.value, (e) => e.isRender !== !1 && a.value[e.id] !== !1) : []) };
}
//#endregion
export { r as default };
