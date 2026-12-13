import e from "../../../utils/EventBus.js";
import { toRef as t } from "vue";
//#region src/AFilters/AFiltersHorizontal/compositionAPI/EventBusAPI.js
function n(n, { openDropdown: r = () => {} }) {
	let i = t(n, "id"), a;
	return {
		destroyEventBus: () => {
			e.$off(a, r);
		},
		initEventBus: () => {
			e.$on(a, r);
		},
		initEventName: () => {
			a = `eventATableFilterTopOnOpen_${i.value}`;
		}
	};
}
//#endregion
export { n as default };
