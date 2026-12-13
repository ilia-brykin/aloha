import e from "../../utils/EventBus.js";
import { ref as t } from "vue";
//#region src/AModalConfirm/compositionAPI/CloseFromOutsideAPI.js
function n({ isModalHidden: n = t(!1) }) {
	let r = () => {
		n.value = !0;
	};
	return {
		destroyEventBusCloseFromOutside: () => {
			e.$off("closeModalConfirm", r);
		},
		initEventBusCloseFromOutside: () => {
			e.$on("closeModalConfirm", r);
		}
	};
}
//#endregion
export { n as default };
