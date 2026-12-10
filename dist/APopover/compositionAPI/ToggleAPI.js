import { addModal as e, removeModal as t } from "../../AModal/compositionAPI/ModalStackAPI.js";
import { closePopup as n, openPopup as r } from "../../compositionAPI/APopupAPI.js";
import { computed as i, nextTick as a, onBeforeUnmount as o, ref as s, toRef as c, watch as l } from "vue";
import { isNil as u } from "lodash-es";
// src/APopover/compositionAPI/ToggleAPI.js
var d = ["close", "escape"], f = [], p = (e) => {
	let t = f.lastIndexOf(e);
	t !== -1 && f.splice(t, 1);
};
function m(m, { emit: h }, { getButtonElement: g = () => void 0, isFocusInside: _ = () => !1, isSheet: v = i(() => !1), popoverRef: y = s(void 0), setFocusOnOpen: b = () => {}, setFocusToButton: x = () => {}, startFloating: S = () => {}, stopFloating: C = () => {} }) {
	let w = c(m, "closeDelay"), T = c(m, "closeOnClickOutside"), E = c(m, "closeOnFocusOut"), D = c(m, "disabled"), O = c(m, "id"), k = c(m, "modelValue"), A = c(m, "openDelay"), j = c(m, "trigger"), M = c(m, "useEscape"), N = s(!1), P = i(() => u(k.value) ? N.value : k.value), F = "model", I, L, R = (e, t) => {
		clearTimeout(L), e === P.value || e && D.value || (F = t, N.value = e, h("update:modelValue", e));
	}, z = ({ trigger: e = "api" } = {}) => R(!0, e), B = ({ trigger: e = "api" } = {}) => R(!1, e), V = ({ trigger: e = "api" } = {}) => R(!P.value, e), H = () => {
		P.value && I === "hover" ? (I = "click", clearTimeout(L), b()) : V({ trigger: "click" });
	}, U = () => {
		j.value === "hover" && (clearTimeout(L), P.value || (L = setTimeout(() => z({ trigger: "hover" }), A.value)));
	}, W = () => {
		j.value !== "hover" || P.value && I !== "hover" ? clearTimeout(L) : (clearTimeout(L), L = setTimeout(() => B({ trigger: "hover" }), w.value));
	}, G = (e) => {
		e.key === "Escape" && M.value && f[f.length - 1] === O.value && (I === "hover" || _()) && (e.preventDefault(), e.stopPropagation(), B({ trigger: "escape" }));
	}, K = (e) => {
		T.value && !_(e.target) && B({ trigger: "outside" });
	}, q = (e) => {
		if (!E.value || I === "hover") return;
		let t = e.relatedTarget;
		t && !_(t) && B({ trigger: "focusout" });
	}, J = () => `popover_${O.value}`, Y = () => {
		P.value && v.value && y.value ? e({
			key: J(),
			getWrapper: () => y.value,
			useInert: !0
		}) : t(J());
	};
	l(v, () => {
		P.value && Y();
	}, { flush: "post" });
	let X = () => {
		document.addEventListener("keydown", G), document.addEventListener("pointerdown", K);
	}, Z = () => {
		document.removeEventListener("keydown", G), document.removeEventListener("pointerdown", K);
	};
	return l(P, async (e) => {
		let t = F;
		F = "model", e ? (I = t, r({ id: O.value }), f.push(O.value), X(), await a(), S(), Y(), t !== "hover" && b(), h("open", { trigger: t })) : (I = void 0, n({ id: O.value }), p(O.value), Z(), C(), Y(), d.indexOf(t) !== -1 && x(), h("close", { trigger: t }));
	}, { flush: "post" }), o(() => {
		clearTimeout(L), Z(), C(), n({ id: O.value }), P.value && p(O.value), t(J());
	}), {
		close: B,
		getButtonElement: g,
		initOpen: () => {
			P.value && (I = "model", r({ id: O.value }), f.push(O.value), X(), a(() => {
				S(), Y();
			}));
		},
		isOpen: P,
		onButtonClick: H,
		onFocusout: q,
		onMouseenter: U,
		onMouseleave: W,
		open: z,
		popoverRef: y,
		toggle: V
	};
}
export { m as default };
