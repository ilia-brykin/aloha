import { isReferenceHidden as e } from "../../../utils/isReferenceHidden.js";
import { closePopup as t, openPopup as n } from "../../../compositionAPI/APopupAPI.js";
import r from "../../../compositionAPI/AEventOutsideAPI.js";
import { computed as i, nextTick as a, onBeforeUnmount as o, ref as s, toRef as c } from "vue";
import { autoUpdate as l, computePosition as u, flip as d, limitShift as f, offset as p, shift as m } from "@floating-ui/vue";
//#region src/ui/AColorPicker/compositionAPI/PopoverAPI.js
var h = "button:not([disabled]), input:not([disabled]), [tabindex='0']";
function g(g, { emit: _ }, { htmlIdLocal: v = i(() => ""), setColorFromModel: y = () => {} }) {
	let b = c(g, "disabled"), x = c(g, "placement"), S = s(void 0), C = s(!1), w = s(!1), T = s(void 0), E = s(void 0), D = i(() => `${v.value}_popup`), O = i(() => [E.value, T.value]), k = ({ onPositioned: t = () => {} } = {}) => {
		!S.value && E.value && T.value && (S.value = l(E.value, T.value, () => {
			E.value && T.value && u(E.value, T.value, {
				placement: x.value,
				middleware: [
					p(4),
					d(),
					m({
						limiter: f(),
						padding: 8
					})
				]
			}).then(({ x: n, y: r }) => {
				if (T.value) {
					if (g.isCloseByButtonInvisibleInViewport && e(E.value, T.value)) {
						let e = T.value.contains(document.activeElement);
						F(), e && E.value?.focus({ preventScroll: !0 });
					} else Object.assign(T.value.style, {
						left: `${n}px`,
						top: `${r}px`
					}), w.value || (w.value = !0, a(t));
				}
			});
		}));
	}, A = () => {
		S.value &&= (S.value(), void 0);
	}, j = () => {
		E.value?.focus();
	}, M = () => T.value ? [...T.value.querySelectorAll(h)] : [], { destroyEventClickOutside: N, setEventClickOutside: P } = r({
		$elements: O,
		clickOutsideCallback: () => F()
	});
	function F({ isFocusToggle: e = !1 } = {}) {
		C.value && (C.value = !1, w.value = !1, A(), N(), t({ id: D.value }), _("close"), e && j());
	}
	let I = () => {
		b.value || C.value || (y(), C.value = !0, n({ id: D.value }), _("open"), a(() => {
			k({ onPositioned: () => {
				T.value?.scrollIntoView?.({ block: "nearest" }), M()[0]?.focus({ preventScroll: !0 });
			} }), setTimeout(P, 100);
		}));
	};
	return o(() => {
		A(), C.value && t({ id: D.value });
	}), {
		closePopover: F,
		isOpen: C,
		isPositioned: w,
		onPopupKeydown: (e) => {
			if (e.key === "Escape") {
				e.preventDefault(), e.stopPropagation(), F({ isFocusToggle: !0 });
				return;
			}
			if (e.key !== "Tab") return;
			let t = M();
			if (!t.length) return;
			let n = t[0], r = t[t.length - 1];
			e.shiftKey && document.activeElement === n ? (e.preventDefault(), r.focus()) : !e.shiftKey && document.activeElement === r && (e.preventDefault(), n.focus());
		},
		onToggleKeydown: (e) => {
			!C.value && (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), I());
		},
		popupId: D,
		popupRef: T,
		toggleRef: E,
		togglePopover: () => {
			C.value ? F({ isFocusToggle: !0 }) : I();
		}
	};
}
//#endregion
export { g as default };
