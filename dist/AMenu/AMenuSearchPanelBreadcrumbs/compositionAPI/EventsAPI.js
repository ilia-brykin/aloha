import e from "../../../const/AKeysCode.js";
import { inject as t } from "vue";
// src/AMenu/AMenuSearchPanelBreadcrumbs/compositionAPI/EventsAPI.js
function n() {
	let n = t("togglePanel"), r = ({ parentIds: e }) => {
		n({ parentIds: e });
	};
	return {
		goTo: r,
		goToKeydown: ({ $event: t, parentIds: n }) => {
			(t.keyCode === e.enter || t.keyCode === e.space) && (r({ parentIds: n }), t.stopPropagation(), t.preventDefault());
		}
	};
}
export { n as default };
