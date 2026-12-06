import e from "../../utils/EventBus.js";
import { toRef as t } from "vue";
//#region src/AModal/compositionAPI/CloseFromOutsideAPI.js
function n(n) {
	let r = t(n, "close"), i = t(n, "isConfirm"), a = () => {
		i.value || r.value();
	};
	return {
		destroyEventBusCloseFromOutside: () => {
			e.$off("closeModal", a);
		},
		initEventBusCloseFromOutside: () => {
			e.$on("closeModal", a);
		}
	};
}
//#endregion
export { n as default };
