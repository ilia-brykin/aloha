import { getModalPosition as e } from "./ModalStackAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/AModal/compositionAPI/ZIndexAPI.js
function r(r, { modalKey: i }) {
	let a = n(r, "backdropZIndex"), o = n(r, "zIndex"), s = t(() => e(i)), c = t(() => {
		let e = {};
		return o.value ? e["--a_modal_z_index"] = o.value : s.value > 0 && (e["--a_modal_z_index"] = 1055 + s.value), e;
	});
	return {
		stylesBackdrop: t(() => {
			let e = {};
			return a.value ? e["--a_backdrop_z_index"] = a.value : s.value > 0 && (e["--a_backdrop_z_index"] = 1054 + s.value), e;
		}),
		stylesZIndexModal: c
	};
}
//#endregion
export { r as default };
