import { AKeyId as e, AKeyLabel as t } from "../../../const/AKeys.js";
import { scrollIntoList as n } from "../../../utils/scrollIntoList.js";
import { foldText as r } from "../utils/text.js";
import { computed as i, nextTick as a, ref as o, toRef as s, watch as c } from "vue";
import { get as l, toString as u } from "lodash-es";
//#region src/ui/ACombobox/compositionAPI/ListboxAPI.js
var d = 10;
function f(f, { emit: p }, { changeModel: m = () => {}, getInputElement: h = () => void 0, getOriginalItem: g = (e) => e, htmlIdLocal: _ = i(() => ""), loading: v = o(!1), onSelectOption: y = void 0, scrollToOption: b = () => !1, search: x = () => {}, setText: S = void 0, stopSearch: C = () => {}, suggestions: w = i(() => []), text: T = void 0 }) {
	let E = s(f, "disabled"), D = s(f, "ignoreDiacritics"), O = s(f, "inlineAutocomplete"), k = s(f, "keyDisabled"), A = s(f, "minLength"), j = s(f, "openOnFocus"), M = o(!1), N = o(-1), P = o(null), F = !1, I = s(f, "modelValue"), L = T || i(() => u(I.value)), R = i(() => P.value ?? L.value ?? ""), z = (e) => `${_.value}_option_${e}`, B = i(() => M.value && N.value !== -1 ? z(N.value) : void 0), V = (e) => !!(k.value && l(e, k.value)), H = () => {
		E.value || L.value.length < A.value || (M.value || x(L.value), M.value = !0);
	}, U = () => {
		M.value = !1, N.value = -1, P.value = null, C();
	}, W = S || ((e) => {
		m({ model: e });
	}), G = (e) => {
		let t = e.target.value;
		F = !u(e.inputType).startsWith("delete"), P.value = null, W(t), N.value = -1, t.length < A.value ? U() : (x(t), M.value = !0);
	}, K = (n) => {
		let r = w.value[n];
		if (!r || V(r)) return;
		let i = u(r[t]), a = {
			id: r[e],
			label: i,
			item: g(r)
		};
		P.value = null, y ? y(a) : W(i), p("select", a), U();
	}, q = (e, t, { isRound: n = !0 } = {}) => {
		let r = w.value.length;
		for (let i = 0; i < r; i++) {
			let a = e + t * i;
			if (n) a = (a % r + r) % r;
			else if (a < 0 || a >= r) return -1;
			if (!V(w.value[a])) return a;
		}
		return -1;
	}, J = (e) => {
		if (!w.value.length) return;
		let t = N.value === -1 ? e > 0 ? 0 : w.value.length - 1 : N.value + e;
		N.value = q(t, e > 0 ? 1 : -1);
	}, Y = (e) => {
		let t = w.value.length;
		if (!t) return;
		let n = N.value === -1 ? e > 0 ? -1 : t : N.value, r = Math.min(Math.max(n + e, 0), t - 1), i = q(r, e > 0 ? -1 : 1, { isRound: !1 });
		N.value = i === -1 ? q(r, e > 0 ? 1 : -1, { isRound: !1 }) : i;
	}, X = (e) => {
		let t = e.key;
		if (t === "ArrowDown" || t === "ArrowUp") {
			e.preventDefault();
			let n = M.value;
			H(), !e.altKey && (n || M.value) && (P.value = null, J(t === "ArrowDown" ? 1 : -1));
		} else (t === "PageDown" || t === "PageUp") && M.value ? (e.preventDefault(), P.value = null, Y(t === "PageDown" ? d : -10)) : (t === "Home" || t === "End") && M.value && N.value !== -1 && !P.value ? (e.preventDefault(), N.value = t === "Home" ? q(0, 1, { isRound: !1 }) : q(w.value.length - 1, -1, { isRound: !1 })) : t === "Enter" ? M.value && N.value !== -1 && (e.preventDefault(), K(N.value)) : t === "Escape" ? M.value ? (e.preventDefault(), e.stopPropagation(), U()) : L.value && (e.preventDefault(), e.stopPropagation(), W("")) : t === "Tab" && (P.value && N.value !== -1 && K(N.value), U());
	}, Z = () => {
		j.value && H();
	}, Q = (e) => e.preventDefault(), $ = () => U();
	c(B, async (e) => {
		if (e && b(N.value)) return;
		await a();
		let t = e ? document.getElementById(e) : null;
		n(t, t?.closest(".a_combobox__popup"));
	});
	let ee = () => {
		if (!O.value || !F || !M.value || !L.value) return;
		let e = r(L.value, { ignoreDiacritics: D.value }).folded, n = w.value.findIndex((t) => !V(t) && r(t._a_label, { ignoreDiacritics: D.value }).folded.startsWith(e));
		if (n === -1) return;
		let i = u(w.value[n][t]);
		P.value = `${L.value}${i.slice(L.value.length)}`, N.value = n, a(() => {
			h()?.setSelectionRange?.(L.value.length, P.value?.length ?? 0);
		});
	};
	return c(w, () => {
		N.value >= w.value.length && (N.value = -1), ee();
	}), {
		activeId: B,
		activeIndex: N,
		close: U,
		completion: P,
		getOptionId: z,
		inputValue: R,
		isItemDisabled: V,
		isListVisible: i(() => M.value && (w.value.length > 0 || v.value)),
		isOpen: M,
		onBlur: $,
		onFocus: Z,
		onInput: G,
		onKeydown: X,
		onOptionMousedown: Q,
		open: H,
		selectOption: K
	};
}
//#endregion
export { f as default };
