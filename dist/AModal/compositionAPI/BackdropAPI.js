import { ref as e, toRef as t } from "vue";
//#region src/AModal/compositionAPI/BackdropAPI.js
function n(n, { disabledLocal: r = e(!1), modalRef: i = e(void 0) }) {
	let a = t(n, "close"), o = t(n, "closeOnBackdrop"), s = !1;
	return {
		onClickModal: (e) => {
			let t = s && e.target === i.value;
			s = !1, o.value && t && !r.value && a.value();
		},
		onMousedownModal: (e) => {
			s = e.target === i.value;
		}
	};
}
//#endregion
export { n as default };
