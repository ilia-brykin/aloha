import e from "../../../compositionAPI/AFloatingAPI.js";
import t from "../../../compositionAPI/AEventOutsideAPI.js";
import { computed as n, onBeforeUnmount as r, ref as i, toRef as a } from "vue";
//#region src/ui/ASelect/compositionAPI/ToggleAPI.js
var o = ".a_select__element_clickable:not([disabled]):not([data-hide])";
function s(s, { emit: c }, { closePopup: l = () => {}, htmlIdLocal: u = n(() => ""), openPopup: d = () => {} }) {
	let f = a(s, "disabled"), p = a(s, "menuWidthType"), m = i(void 0), h = i(void 0), g = () => h.value || m.value, _ = i(!1), v = i(void 0), y = i(void 0), b = i(void 0), x = n(() => [
		h.value,
		m.value,
		v.value
	]), S = n(() => {
		if (p.value === "as_button") return g().clientWidth;
	}), { setEventClickOutside: C, destroyEventClickOutside: w } = t({
		$elements: x,
		clickOutsideCallback: W
	}), T = () => Array.from(y.value?.querySelectorAll(o) || []), E = ({ key: e }) => {
		let t = T();
		if (t.length === 0) return !1;
		let n = t.indexOf(document.activeElement), r = t.length, i;
		if (e === "ArrowDown") i = n === -1 ? t[0] : t[(n + 1) % r];
		else if (e === "ArrowUp") i = n === -1 ? t[r - 1] : t[(n - 1 + r) % r];
		else if (e === "Home") i = t[0];
		else if (e === "End") i = t[r - 1];
		else {
			let n = e.toLowerCase(), r = t.filter((e) => e.getAttribute("role") === "option"), a = r.indexOf(document.activeElement);
			for (let e = 1; e <= r.length; e++) {
				let t = r[(Math.max(a, -1) + e + r.length) % r.length];
				if (t.textContent.trim().toLowerCase().startsWith(n)) {
					i = t;
					break;
				}
			}
		}
		return i ? (i.focus(), !0) : !1;
	}, D = () => {
		m.value?.focus();
	}, O = () => {
		let e = document.activeElement;
		return !!e && (!!g()?.contains(e) || !!v.value?.contains(e));
	}, k = (e) => e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey, A = (e) => {
		if (e.key === "Escape") {
			W(), D(), e.preventDefault(), e.stopPropagation();
			return;
		}
		if (!O()) return;
		let t = ["INPUT", "TEXTAREA"].indexOf(document.activeElement?.tagName) !== -1;
		["ArrowDown", "ArrowUp"].indexOf(e.key) !== -1 || !t && (["Home", "End"].indexOf(e.key) !== -1 || k(e)) ? E({ key: e.key }) && e.preventDefault() : e.key === "Tab" && (W(), D());
	}, { isFloatingStarted: j, startFloating: M, stopFloating: N } = e(s, {}, {
		floatingRef: y,
		getReference: g,
		onPositioned: () => {
			g()?.clientWidth ? S.value && Object.assign(y.value.style, {
				maxWidth: `${S.value}px`,
				minWidth: `${S.value}px`
			}) : W();
		},
		onReferenceHidden: ({ isFocusInside: e }) => {
			W(), e && m.value?.focus({ preventScroll: !0 });
		}
	}), P = () => {
		N();
	}, F = () => {
		d({ id: u.value }), c("open");
	}, I = () => {
		let e = y.value.querySelector(o);
		e && e.focus();
	}, L = () => {
		b.value || (b.value = !0, document.addEventListener("keydown", A));
	}, R = () => {
		F(), setTimeout(() => {
			I(), L();
		});
	}, z = () => {
		!j() && m.value && y.value && (M(), R());
	}, B = () => {
		f.value || (_.value = !0, z(), setTimeout(() => {
			C();
		}, 100));
	}, V = () => {
		_.value ? (W(), D()) : B();
	}, H = (e) => {
		e.key === "Enter" || e.key === " " ? (V(), e.preventDefault()) : !_.value && (e.key === "ArrowUp" || e.key === "ArrowDown") && (B(), e.preventDefault(), e.stopPropagation());
	}, U = () => {
		b.value && (b.value = !1, document.removeEventListener("keydown", A));
	};
	function W() {
		_.value = !1, P(), w(), U(), l({ id: u.value });
	}
	return r(() => U()), {
		buttonRef: m,
		handleKeydown: H,
		isOpen: _,
		menuParentRef: v,
		menuRef: y,
		togglePopover: V,
		toggleRef: h
	};
}
//#endregion
export { s as default };
