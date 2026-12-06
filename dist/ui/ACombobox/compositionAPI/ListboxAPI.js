import { AKeyId as e, AKeyLabel as t } from "../../../const/AKeys.js";
import { scrollIntoList as n } from "../../../utils/scrollIntoList.js";
import { foldText as r } from "../utils/text.js";
import { computed as i, nextTick as a, ref as o, toRef as s, watch as c } from "vue";
import { get as l, toString as u } from "lodash-es";
//#region src/ui/ACombobox/compositionAPI/ListboxAPI.js
var d = 10;
function f(f, { emit: p }, { changeModel: m = () => {}, getInputElement: h = () => void 0, getOriginalItem: g = (e) => e, htmlIdLocal: _ = i(() => ""), loading: v = o(!1), onSelectOption: y = void 0, search: b = () => {}, setText: x = void 0, stopSearch: S = () => {}, suggestions: C = i(() => []), text: w = void 0 }) {
	let T = s(f, "disabled"), E = s(f, "ignoreDiacritics"), D = s(f, "inlineAutocomplete"), O = s(f, "keyDisabled"), k = s(f, "minLength"), A = s(f, "openOnFocus"), j = o(!1), M = o(-1), N = o(null), P = !1, F = s(f, "modelValue"), I = w || i(() => u(F.value)), L = i(() => N.value ?? I.value ?? ""), R = (e) => `${_.value}_option_${e}`, z = i(() => j.value && M.value !== -1 ? R(M.value) : void 0), B = (e) => !!(O.value && l(e, O.value)), V = () => {
		T.value || I.value.length < k.value || (j.value || b(I.value), j.value = !0);
	}, H = () => {
		j.value = !1, M.value = -1, N.value = null, S();
	}, U = x || ((e) => {
		m({ model: e });
	}), W = (e) => {
		let t = e.target.value;
		P = !u(e.inputType).startsWith("delete"), N.value = null, U(t), M.value = -1, t.length < k.value ? H() : (b(t), j.value = !0);
	}, G = (n) => {
		let r = C.value[n];
		if (!r || B(r)) return;
		let i = u(r[t]), a = {
			id: r[e],
			label: i,
			item: g(r)
		};
		N.value = null, y ? y(a) : U(i), p("select", a), H();
	}, K = (e, t, { isRound: n = !0 } = {}) => {
		let r = C.value.length;
		for (let i = 0; i < r; i++) {
			let a = e + t * i;
			if (n) a = (a % r + r) % r;
			else if (a < 0 || a >= r) return -1;
			if (!B(C.value[a])) return a;
		}
		return -1;
	}, q = (e) => {
		if (!C.value.length) return;
		let t = M.value === -1 ? e > 0 ? 0 : C.value.length - 1 : M.value + e;
		M.value = K(t, e > 0 ? 1 : -1);
	}, J = (e) => {
		let t = C.value.length;
		if (!t) return;
		let n = M.value === -1 ? e > 0 ? -1 : t : M.value, r = Math.min(Math.max(n + e, 0), t - 1), i = K(r, e > 0 ? -1 : 1, { isRound: !1 });
		M.value = i === -1 ? K(r, e > 0 ? 1 : -1, { isRound: !1 }) : i;
	}, Y = (e) => {
		let t = e.key;
		if (t === "ArrowDown" || t === "ArrowUp") {
			e.preventDefault();
			let n = j.value;
			V(), !e.altKey && (n || j.value) && (N.value = null, q(t === "ArrowDown" ? 1 : -1));
		} else (t === "PageDown" || t === "PageUp") && j.value ? (e.preventDefault(), N.value = null, J(t === "PageDown" ? d : -10)) : (t === "Home" || t === "End") && j.value && M.value !== -1 && !N.value ? (e.preventDefault(), M.value = t === "Home" ? K(0, 1, { isRound: !1 }) : K(C.value.length - 1, -1, { isRound: !1 })) : t === "Enter" ? j.value && M.value !== -1 && (e.preventDefault(), G(M.value)) : t === "Escape" ? j.value ? (e.preventDefault(), e.stopPropagation(), H()) : I.value && (e.preventDefault(), e.stopPropagation(), U("")) : t === "Tab" && (N.value && M.value !== -1 && G(M.value), H());
	}, X = () => {
		A.value && V();
	}, Z = (e) => e.preventDefault(), Q = () => H();
	c(z, async (e) => {
		await a();
		let t = e ? document.getElementById(e) : null;
		n(t, t?.closest(".a_combobox__popup"));
	});
	let $ = () => {
		if (!D.value || !P || !j.value || !I.value) return;
		let e = r(I.value, { ignoreDiacritics: E.value }).folded, n = C.value.findIndex((t) => !B(t) && r(t._a_label, { ignoreDiacritics: E.value }).folded.startsWith(e));
		if (n === -1) return;
		let i = u(C.value[n][t]);
		N.value = `${I.value}${i.slice(I.value.length)}`, M.value = n, a(() => {
			h()?.setSelectionRange?.(I.value.length, N.value?.length ?? 0);
		});
	};
	return c(C, () => {
		M.value >= C.value.length && (M.value = -1), $();
	}), {
		activeId: z,
		activeIndex: M,
		close: H,
		completion: N,
		getOptionId: R,
		inputValue: L,
		isItemDisabled: B,
		isListVisible: i(() => j.value && (C.value.length > 0 || v.value)),
		isOpen: j,
		onBlur: Q,
		onFocus: X,
		onInput: W,
		onKeydown: Y,
		onOptionMousedown: Z,
		open: V,
		selectOption: G
	};
}
//#endregion
export { f as default };
