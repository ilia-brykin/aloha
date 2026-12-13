import { getElementId as e } from "../../utils/utils.js";
import { computed as t, toRef as n } from "vue";
//#region src/AMenu/AMenuPanel/compositionAPI/IdAPI.js
function r(r) {
	let i = n(r, "menuId"), a = n(r, "parentId");
	return { panelId: t(() => e({
		menuId: i.value,
		id: a.value,
		suffix: "panel"
	})) };
}
//#endregion
export { r as default };
