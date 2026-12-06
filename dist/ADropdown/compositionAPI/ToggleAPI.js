import { setFocusToNextFocusableElement as e, setFocusToPreviousFocusableElement as t } from "../../utils/utilsDOM.js";
import n from "../../compositionAPI/ADropdownGlobalAPI.js";
import { ref as r, toRef as i } from "vue";
//#region src/ADropdown/compositionAPI/ToggleAPI.js
function a(a, { emit: o }, { closePopup: s = () => {}, dropdownButtonRef: c = r(void 0), dropdownRef: l = r(void 0), destroyPopover: u = () => {}, getElementsForArrows: d = () => [], openPopup: f = () => {}, setFocusToFirstElement: p = () => {}, setFocusToLastElement: m = () => {}, startPopper: h = () => {} }) {
	let g = i(a, "disabled"), _ = i(a, "dropdownRenderDefault"), v = i(a, "id"), y = i(a, "isCloseByClickInside"), b = i(a, "isCloseByClickOutside"), x = i(a, "isListWidthSameWithButton"), S = i(a, "lockArrowsNavigation"), C = i(a, "lockTabNavigation"), w = i(a, "persist"), T = i(a, "useEscape"), E = r(void 0), D = r(!1), O = r(!1), k = r(void 0), A = r(void 0), j = r(!1), { closeDropdownGlobal: M, openDropdownGlobal: N } = n(), P = () => {
		j.value = _.value || !1;
	}, F = ({ key: e }) => {
		let t = d();
		if (t.length === 0) return !1;
		let n = t.indexOf(document.activeElement), r = t.length, i;
		if (e === "ArrowDown") i = n === -1 ? t[0] : t[(n + 1) % r];
		else if (e === "ArrowUp") i = n === -1 ? t[r - 1] : t[(n - 1 + r) % r];
		else if (e === "Home") i = t[0];
		else if (e === "End") i = t[r - 1];
		else {
			let a = e.toLowerCase();
			for (let e = 1; e <= r; e++) {
				let o = t[(Math.max(n, -1) + e + r) % r];
				if (o.textContent.trim().toLowerCase().startsWith(a)) {
					i = o;
					break;
				}
			}
		}
		return i ? (i.focus(), !0) : !1;
	}, I = () => c.value?.$el || c.value, L = () => {
		I()?.focus?.();
	}, R = () => {
		let e = document.activeElement, t = I();
		return !!e && (t && (t === e || t.contains?.(e)) || !!l.value?.contains(e));
	}, z = (e) => e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey, B = (n) => {
		if (n.key === "Escape") T.value && (X({ trigger: "click" }), n.preventDefault(), n.stopPropagation());
		else if (R()) {
			if ([
				"ArrowDown",
				"ArrowUp",
				"Home",
				"End"
			].indexOf(n.key) !== -1 || z(n)) {
				if (!S.value) return;
				let e = [
					"INPUT",
					"TEXTAREA",
					"SELECT"
				].indexOf(document.activeElement?.tagName) !== -1;
				if (z(n) && e) return;
				F({ key: n.key }) && (n.preventDefault(), n.stopPropagation());
			} else if (n.key === "Tab") {
				if (!C.value) return;
				n.shiftKey ? (X(), setTimeout(() => {
					t({ element: c.value?.$el });
				})) : (X(), setTimeout(() => {
					e({ element: c.value?.$el });
				})), n.stopPropagation(), n.preventDefault();
			}
		}
	}, V = () => {
		b.value && document.addEventListener("click", Z);
	}, H = () => {
		b.value && document.removeEventListener("click", Z);
	}, U = () => {
		D.value || (D.value = !0, document.body.addEventListener("keydown", B));
	}, W = () => {
		D.value && (D.value = !1, document.body.removeEventListener("keydown", B));
	}, G = () => {
		let e = I();
		x.value && e && (E.value = e.clientWidth);
	}, K = ({ trigger: e = "click", selectorToFocus: t, focus: n = "first" } = {}) => {
		e === "hover" && A.value === "hover" && clearTimeout(k.value), !(g.value || O.value) && (A.value = e, G(), U(), O.value = !0, w.value && j.value && h(), j.value = !0, setTimeout(() => {
			V(), t ? setTimeout(() => {
				document.getElementById(t).focus();
			}) : e === "click" && setTimeout(() => {
				n === "last" ? m() : p();
			}), N(), f({ id: v.value }), o("open");
		}));
	}, q = ({ $event: e }) => {
		A.value === "hover" ? O.value && (A.value = "click", e.stopPropagation()) : O.value ? X({ trigger: "click" }) : K();
	}, J = (e) => {
		e.key === "Enter" || e.key === " " ? (q({ $event: e }), e.stopPropagation(), e.preventDefault()) : (e.key === "ArrowUp" || e.key === "ArrowDown") && !O.value && (K({ focus: e.key === "ArrowUp" ? "last" : "first" }), e.stopPropagation(), e.preventDefault());
	};
	function Y({ isFocusButton: e = !0, trigger: t }) {
		H(), W(), u(), O.value = !1, M(), t && t !== "hover" && A.value !== "hover" && e && L(), A.value = void 0, s({ id: v.value }), o("close");
	}
	function X({ isFocusButton: e = !0, trigger: t } = {}) {
		if (O.value) {
			if (t === "hover") {
				if (A.value !== "hover") return;
				k.value = setTimeout(() => {
					Y({
						isFocusButton: e,
						trigger: t
					});
				}, 120);
			} else Y({
				isFocusButton: e,
				trigger: t
			});
		}
	}
	function Z(e) {
		l.value?.contains(e.target) ? y.value && (X(), L()) : X();
	}
	return {
		buttonWidth: E,
		destroyEventCloseClick: H,
		destroyEventPressArrows: W,
		initWasOpened: P,
		onClose: X,
		onKeydown: J,
		onOpen: K,
		onToggle: q,
		statusExpanded: O,
		timerCloseHover: k,
		triggerOpen: A,
		wasOpened: j
	};
}
//#endregion
export { a as default };
