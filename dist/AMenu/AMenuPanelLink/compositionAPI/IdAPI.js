import { getElementId as e } from "../../utils/utils.js";
import { computed as t, toRef as n } from "vue";
//#region src/AMenu/AMenuPanelLink/compositionAPI/IdAPI.js
function r(r, { id: i = t(() => void 0) }) {
	let a = n(r, "menuId");
	return {
		linkId: t(() => e({
			menuId: a.value,
			id: i.value,
			suffix: "link"
		})),
		toggleId: t(() => e({
			menuId: a.value,
			id: i.value,
			suffix: "toggle"
		}))
	};
}
//#endregion
export { r as default };
