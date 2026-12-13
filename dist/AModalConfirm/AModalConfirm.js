import e from "../AModal/AModal.js";
import t from "../compositionAPI/AConfirmAPI.js";
import n from "./compositionAPI/CloseFromOutsideAPI.js";
import { computed as r, h as i, onBeforeUnmount as a } from "vue";
//#region src/AModalConfirm/AModalConfirm.js
var o = {
	name: "AModalConfirm",
	setup() {
		let { closeConfirm: e, confirmOptions: i, isModalHidden: o } = t(), { destroyEventBusCloseFromOutside: s, initEventBusCloseFromOutside: c } = n({ isModalHidden: o }), l = r(() => ({
			isModalHidden: o.value,
			isConfirm: !0,
			...i.value,
			showCloseButtonHeader: !1,
			close: e
		}));
		return c(), a(() => {
			s();
		}), { modalProps: l };
	},
	render() {
		return i(e, this.modalProps, this.$slots);
	}
};
//#endregion
export { o as default };
