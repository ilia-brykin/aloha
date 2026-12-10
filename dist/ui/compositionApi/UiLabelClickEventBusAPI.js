import { getLabelClickEventName as e } from "../utils/utils.js";
import t from "../../utils/EventBus.js";
import { computed as n } from "vue";
// src/ui/compositionApi/UiLabelClickEventBusAPI.js
function r({ htmlIdLocal: r = n(() => ""), clickLabel: i = () => {} }) {
	let a = n(() => e(r.value)), o = () => {
		i();
	};
	return {
		destroyEventBusClickLabel: () => {
			t.$off(a.value, o);
		},
		initEventBusClickLabel: () => {
			t.$on(a.value, o);
		}
	};
}
export { r as default };
