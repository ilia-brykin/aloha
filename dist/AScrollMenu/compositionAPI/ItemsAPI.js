import { isBrowser as e } from "../../utils/isBrowser.js";
import { cleanDividers as t, getElementById as n, getLabel as r, getLevel as i, isElementHidden as a, resolveElement as o, slugify as s } from "../utils/utils.js";
import { computed as c, onBeforeUnmount as l, onMounted as u, ref as d, toRef as f, watch as p } from "vue";
import { debounce as m, forEach as h, isArray as g } from "lodash-es";
//#region src/AScrollMenu/compositionAPI/ItemsAPI.js
function _(_, { emit: v }) {
	let y = f(_, "container"), b = f(_, "debounce"), x = f(_, "items"), S = f(_, "selector"), C = f(_, "selectorDivider"), w = d([]), T, E = c(() => {
		if (g(x.value)) {
			let e = 0;
			return t(x.value.map((t) => t.divider ? (e += 1, {
				id: t.id || `a_scroll_menu_divider_${e}`,
				divider: !0
			}) : {
				id: t.id,
				label: t.label,
				level: t.level || 2
			}));
		}
		return w.value;
	}), D = c(() => E.value.filter((e) => !e.divider)), O = () => o(y.value, e() ? document.body : void 0), k = (t, n) => {
		let r = s(t) || "section", i = r, a = 2;
		for (; n.has(i) || e() && document.getElementById(i);) i = `${r}_${a}`, a += 1;
		return i;
	}, A = () => {
		let e = O();
		if (!e || g(x.value)) return;
		let n = [], o = /* @__PURE__ */ new Set(), s = C.value ? `${S.value}, ${C.value}` : S.value, c = 0;
		h(e.querySelectorAll(s), (t) => {
			if (C.value && t.matches(C.value)) {
				a(t, e) || (c += 1, n.push({
					id: `a_scroll_menu_divider_${c}`,
					divider: !0
				}));
				return;
			}
			let s = r(t);
			s && !a(t, e) && (t.id ||= k(s, o), o.add(t.id), n.push({
				id: t.id,
				label: s,
				level: i(t)
			}));
		});
		let l = t(n);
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
		getElementByItemId: (e) => n(e, O()),
		itemsLinks: D,
		itemsLocal: E,
		refresh: j
	};
}
//#endregion
export { _ as default };
