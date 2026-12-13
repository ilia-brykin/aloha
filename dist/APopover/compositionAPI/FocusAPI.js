import { focusableSelector as e } from "../../const/AFocusableElements.js";
import { ref as t, toRef as n } from "vue";
//#region src/APopover/compositionAPI/FocusAPI.js
function r(r, { getButtonElement: i = () => void 0, popoverRef: a = t(void 0) }) {
	let o = /* @__PURE__ */ new Set(), s = n(r, "focusOnOpen"), c = () => a.value ? Array.from(a.value.querySelectorAll(e)).filter((e) => !e.disabled && e.getAttribute("tabindex") !== "-1") : [], l = () => {
		if (!a.value || s.value === "none") return;
		let e;
		if (s.value === "first") {
			let t = c();
			e = t.find((e) => !e.closest(".a_popover__header")) || t[0];
		}
		(e || a.value).focus({ preventScroll: !0 });
	}, u = () => {
		i()?.focus?.();
	}, d = (e = document.activeElement) => {
		let t = i();
		return !!e && (!!a.value?.contains(e) || !!t && (t === e || t.contains(e)) || Array.from(o).some((t) => t(e)));
	}, f = () => {
		let t = i(), n = Array.from(document.querySelectorAll(e)).filter((e) => e === t || !a.value?.contains(e) && !e.disabled), r = n.indexOf(t);
		return r === -1 ? void 0 : n[r + 1];
	};
	return {
		children: o,
		onKeydownTrap: (e) => {
			let t = c(), n = t[0], r = t[t.length - 1], i = document.activeElement;
			n ? e.shiftKey && (i === n || i === a.value) ? (e.preventDefault(), r.focus()) : !e.shiftKey && i === r && (e.preventDefault(), n.focus()) : (e.preventDefault(), a.value?.focus());
		},
		isFocusInside: d,
		onKeydownTab: (e, { close: t = () => {} } = {}) => {
			let n = c(), r = n[0], i = n[n.length - 1], o = document.activeElement;
			if (e.shiftKey) (!r || o === r || o === a.value) && (e.preventDefault(), u());
			else if (!i || o === i) {
				e.preventDefault();
				let n = f();
				t(), n?.focus();
			}
		},
		setFocusOnOpen: l,
		setFocusToButton: u
	};
}
//#endregion
export { r as default };
