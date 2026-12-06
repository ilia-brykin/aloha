import { focusableSelector as e } from "../../const/AFocusableElements.js";
import { ref as t, toRef as n } from "vue";
//#region src/AModal/compositionAPI/FocusAPI.js
function r(r) {
	let i = n(r, "focusStartId"), a = n(r, "useFocusOnStart"), o = t(void 0), s = t(void 0), c = () => {
		let e = document.getElementById(i.value);
		return e ? (e.focus(), !0) : !1;
	}, l = () => {
		let t = s.value?.querySelectorAll(e) || [];
		t.length !== 0 && t[0].focus();
	};
	return {
		modalRef: o,
		modalWrapperRef: s,
		setFocusByShowModal: () => {
			setTimeout(() => {
				a.value && (!i.value || !c()) && l();
			});
		},
		trapFocus: (t) => {
			let n = s.value.querySelectorAll(e);
			if (n.length === 0) {
				t.preventDefault();
				return;
			}
			let r = n[0], i = n[n.length - 1];
			t.shiftKey ? document.activeElement === r && (i.focus(), t.preventDefault()) : document.activeElement === i && (r.focus(), t.preventDefault());
		}
	};
}
//#endregion
export { r as default };
