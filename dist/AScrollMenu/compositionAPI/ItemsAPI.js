import { isBrowser as e } from "../../utils/isBrowser.js";
import { getElementById as t, getLabel as n, getLevel as r, isElementHidden as i, resolveElement as a, slugify as o } from "../utils/utils.js";
import { computed as s, onBeforeUnmount as c, onMounted as l, ref as u, toRef as d, watch as f } from "vue";
import { debounce as p, forEach as m, isArray as h } from "lodash-es";
//#region src/AScrollMenu/compositionAPI/ItemsAPI.js
function g(g, { emit: _ }) {
	let v = d(g, "container"), y = d(g, "debounce"), b = d(g, "items"), x = d(g, "selector"), S = u([]), C, w = s(() => h(b.value) ? b.value.map((e) => ({
		id: e.id,
		label: e.label,
		level: e.level || 2
	})) : S.value), T = () => a(v.value, e() ? document.body : void 0), E = (t, n) => {
		let r = o(t) || "section", i = r, a = 2;
		for (; n.has(i) || e() && document.getElementById(i);) i = `${r}_${a}`, a += 1;
		return i;
	}, D = () => {
		let e = T();
		if (!e || h(b.value)) return;
		let t = [], a = /* @__PURE__ */ new Set();
		m(e.querySelectorAll(x.value), (o) => {
			let s = n(o);
			s && !i(o, e) && (o.id ||= E(s, a), a.add(o.id), t.push({
				id: o.id,
				label: s,
				level: r(o)
			}));
		}), JSON.stringify(S.value) !== JSON.stringify(t) && (S.value = t, _("itemsChange", t));
	}, O = () => {
		D();
	}, k = p(D, y.value), A = () => {
		C?.disconnect(), C = void 0;
	}, j = () => {
		A();
		let e = T();
		e && typeof MutationObserver < "u" && (C = new MutationObserver(k), C.observe(e, {
			childList: !0,
			subtree: !0,
			characterData: !0
		}));
	};
	return l(() => {
		D(), j();
	}), c(() => {
		k.cancel(), A();
	}), f([v, x], () => {
		D(), j();
	}), {
		getContainerElement: T,
		getElementByItemId: (e) => t(e, T()),
		itemsLocal: w,
		refresh: O
	};
}
//#endregion
export { g as default };
