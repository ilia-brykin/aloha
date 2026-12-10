import { isTopModal as e } from "./ModalStackAPI.js";
// src/AModal/compositionAPI/KeydownAPI.js
function t({ modalKey: t, pressEscape: n = () => {}, trapFocus: r = () => {} }) {
	let i = (i) => {
		e(t) && (i.key === "Escape" ? n(i) : i.key === "Tab" && r(i));
	};
	return {
		setListenerForKeydown: () => {
			document.addEventListener("keydown", i);
		},
		removeListenerForKeydown: () => {
			document.removeEventListener("keydown", i);
		}
	};
}
export { t as default };
