import e from "../../utils/EventBus.js";
import { toRef as t } from "vue";
// src/AModal/compositionAPI/CloseFromOutsideAPI.js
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
export { n as default };
