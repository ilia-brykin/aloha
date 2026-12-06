import { addModal as e, removeModal as t } from "./ModalStackAPI.js";
import { ref as n, toRef as r } from "vue";
//#region src/AModal/compositionAPI/ShowModalAPI.js
function i(i, { modalKey: a, modalWrapperRef: o = n(void 0), removeListenerForKeydown: s = () => {}, setFocusByDestroy: c = () => {}, setFocusByShowModal: l = () => {}, setListenerForKeydown: u = () => {} }) {
	let d = r(i, "isModalHidden"), f = r(i, "useInert"), p = !1, m;
	return {
		hideModal: () => {
			if (!p) return;
			p = !1, t(a), s();
			let e = m;
			m = void 0, c({ fallback: () => {
				e?.isConnected && e.focus();
			} });
		},
		showModal: () => {
			if (d.value || p) return;
			p = !0;
			let t = document.activeElement;
			m = t && t !== document.body ? t : void 0, e({
				key: a,
				getWrapper: () => o.value,
				useInert: f.value
			}), l(), u();
		}
	};
}
//#endregion
export { i as default };
