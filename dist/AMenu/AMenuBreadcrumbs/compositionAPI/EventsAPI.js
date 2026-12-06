import e from "../../../const/AKeysCode.js";
import { inject as t } from "vue";
//#region src/AMenu/AMenuBreadcrumbs/compositionAPI/EventsAPI.js
function n() {
	let n = t("togglePanel"), r = ({ parentId: e }) => {
		n({ parentId: e });
	};
	return {
		goBack: r,
		goBackKeydown: ({ $event: t, parentId: n }) => {
			(t.keyCode === e.enter || t.keyCode === e.space) && (r({ parentId: n }), t.stopPropagation(), t.preventDefault());
		}
	};
}
//#endregion
export { n as default };
