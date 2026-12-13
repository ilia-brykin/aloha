import e from "../../utils/EventBus.js";
import { getLabelClickEventName as t } from "../utils/utils.js";
import { computed as n } from "vue";
//#region src/ui/compositionApi/UiLabelClickEventBusAPI.js
function r({ htmlIdLocal: r = n(() => ""), clickLabel: i = () => {} }) {
	let a = n(() => t(r.value)), o = () => {
		i();
	};
	return {
		destroyEventBusClickLabel: () => {
			e.$off(a.value, o);
		},
		initEventBusClickLabel: () => {
			e.$on(a.value, o);
		}
	};
}
//#endregion
export { r as default };
