import { computed as e, toRef as t } from "vue";
//#region src/AMenu/AMenuPanelGroup/compositionAPI/LabelIdAPI.js
function n(n) {
	let r = t(n, "groupIndex"), i = t(n, "groupLabel"), a = t(n, "menuId"), o = t(n, "paneIndex"), s = e(() => `${a.value}_${o.value}_${r.value}_label`);
	return {
		ariaLabelledbyObj: e(() => i.value ? { "aria-labelledby": s.value } : {}),
		labelId: s
	};
}
//#endregion
export { n as default };
