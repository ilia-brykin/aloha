import { cleanDividers as e, getElementById as t, getLabel as n, getLevel as r, isElementHidden as i, resolveElement as a, slugify as o } from "../utils/utils.js";
import { isBrowser as s } from "../../utils/isBrowser.js";
import { computed as c, onBeforeUnmount as l, onMounted as u, ref as d, toRef as f, watch as p } from "vue";
import { debounce as m, forEach as h, isArray as g } from "lodash-es";
// src/AScrollMenu/compositionAPI/ItemsAPI.js
function _(_, { emit: v }) {
	let y = f(_, "container"), b = f(_, "debounce"), x = f(_, "items"), S = f(_, "selector"), C = f(_, "selectorDivider"), w = d([]), T, E = c(() => {
		if (g(x.value)) {
			let t = 0;
			return e(x.value.map((e) => e.divider ? (t += 1, {
				id: e.id || `a_scroll_menu_divider_${t}`,
				divider: !0
			}) : {
				id: e.id,
				label: e.label,
				level: e.level || 2
			}));
		}
		return w.value;
	}), D = c(() => E.value.filter((e) => !e.divider)), O = () => a(y.value, s() ? document.body : void 0), k = (e, t) => {
		let n = o(e) || "section", r = n, i = 2;
		for (; t.has(r) || s() && document.getElementById(r);) r = `${n}_${i}`, i += 1;
		return r;
	}, A = () => {
		let t = O();
		if (!t || g(x.value)) return;
		let a = [], o = /* @__PURE__ */ new Set(), s = C.value ? `${S.value}, ${C.value}` : S.value, c = 0;
		h(t.querySelectorAll(s), (e) => {
			if (C.value && e.matches(C.value)) {
				i(e, t) || (c += 1, a.push({
					id: `a_scroll_menu_divider_${c}`,
					divider: !0
				}));
				return;
			}
			let s = n(e);
			s && !i(e, t) && (e.id ||= k(s, o), o.add(e.id), a.push({
				id: e.id,
				label: s,
				level: r(e)
			}));
		});
		let l = e(a);
		JSON.stringify(w.value) !== JSON.stringify(l) && (w.value = l, v("itemsChange", l));
	}, j = () => {
		A();
	}, M = m(A, b.value), N = () => {
		T?.disconnect(), T = void 0;
	}, P = () => {
		N();
		let e = O();
		e && typeof MutationObserver < "u" && (T = new MutationObserver(M), T.observe(e, {
			childList: !0,
			subtree: !0,
			characterData: !0
		}));
	};
	return u(() => {
		A(), P();
	}), l(() => {
		M.cancel(), N();
	}), p([
		y,
		S,
		C
	], () => {
		A(), P();
	}), {
		getContainerElement: O,
		getElementByItemId: (e) => t(e, O()),
		itemsLinks: D,
		itemsLocal: E,
		refresh: j
	};
}
export { _ as default };
