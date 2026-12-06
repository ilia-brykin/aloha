import { isReferenceHidden as e } from "../../../utils/isReferenceHidden.js";
import t from "../../../compositionAPI/AEventOutsideAPI.js";
import { computed as n, onBeforeUnmount as r, ref as i, toRef as a } from "vue";
import { autoUpdate as o, computePosition as s, flip as c, limitShift as l, shift as u } from "@floating-ui/vue";
//#region src/ui/ASelect/compositionAPI/ToggleAPI.js
var d = ".a_select__element_clickable:not([disabled]):not([data-hide])";
function f(f, { emit: p }, { closePopup: m = () => {}, htmlIdLocal: h = n(() => ""), openPopup: g = () => {} }) {
	let _ = a(f, "disabled"), v = a(f, "isCloseByButtonInvisibleInViewport"), y = a(f, "menuWidthType"), b = i(void 0), x = i(void 0), S = () => x.value || b.value, C = i(void 0), w = i(!1), T = i(void 0), E = i(void 0), D = a(f, "placement"), O = i(void 0), k = n(() => [
		x.value,
		b.value,
		T.value
	]), A = n(() => {
		if (y.value === "as_button") return S().clientWidth;
	}), { setEventClickOutside: j, destroyEventClickOutside: M } = t({
		$elements: k,
		clickOutsideCallback: Y
	}), N = () => Array.from(E.value?.querySelectorAll(d) || []), P = ({ key: e }) => {
		let t = N();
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
	}, F = () => {
		b.value?.focus();
	}, I = () => {
		let e = document.activeElement;
		return !!e && (!!S()?.contains(e) || !!T.value?.contains(e));
	}, L = (e) => e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey, R = (e) => {
		if (e.key === "Escape") {
			Y(), F(), e.preventDefault(), e.stopPropagation();
			return;
		}
		if (!I()) return;
		let t = ["INPUT", "TEXTAREA"].indexOf(document.activeElement?.tagName) !== -1;
		["ArrowDown", "ArrowUp"].indexOf(e.key) !== -1 || !t && (["Home", "End"].indexOf(e.key) !== -1 || L(e)) ? P({ key: e.key }) && e.preventDefault() : e.key === "Tab" && (Y(), F());
	}, z = () => {
		C.value &&= (C.value(), void 0);
	}, B = () => {
		g({ id: h.value }), p("open");
	}, V = () => {
		let e = E.value.querySelector(d);
		e && e.focus();
	}, H = () => {
		O.value || (O.value = !0, document.addEventListener("keydown", R));
	}, U = () => {
		B(), setTimeout(() => {
			V(), H();
		});
	}, W = () => {
		!C.value && b.value && E.value && (C.value = o(S(), E.value, () => {
			S() && E.value && s(S(), E.value, {
				placement: D.value,
				middleware: [c(), u({ limiter: l() })]
			}).then(({ x: t, y: n }) => {
				if (!E.value) return;
				if (v.value && e(S(), E.value)) {
					let e = E.value.contains(document.activeElement);
					Y(), e && b.value?.focus({ preventScroll: !0 });
					return;
				}
				if (!S()?.clientWidth) {
					Y();
					return;
				}
				let r = {
					left: `${t}px`,
					top: `${n}px`
				};
				A.value && (r.maxWidth = `${A.value}px`, r.minWidth = `${A.value}px`), Object.assign(E.value.style, r);
			});
		}), U());
	}, G = () => {
		_.value || (w.value = !0, W(), setTimeout(() => {
			j();
		}, 100));
	}, K = () => {
		w.value ? (Y(), F()) : G();
	}, q = (e) => {
		e.key === "Enter" || e.key === " " ? (K(), e.preventDefault()) : !w.value && (e.key === "ArrowUp" || e.key === "ArrowDown") && (G(), e.preventDefault(), e.stopPropagation());
	}, J = () => {
		O.value && (O.value = !1, document.removeEventListener("keydown", R));
	};
	function Y() {
		w.value = !1, z(), M(), J(), m({ id: h.value });
	}
	return r(() => J()), {
		buttonRef: b,
		handleKeydown: q,
		isOpen: w,
		menuParentRef: T,
		menuRef: E,
		togglePopover: K,
		toggleRef: x
	};
}
//#endregion
export { f as default };
