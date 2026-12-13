import { isBrowser as e } from "../../utils/isBrowser.js";
import t from "../../compositionAPI/VirtualListAPI.js";
import { computed as n, nextTick as r, onMounted as i, onUpdated as a, ref as o, toRef as s } from "vue";
//#region src/ATree/compositionAPI/VirtualAPI.js
var c = 32;
function l(l, { tabbableKey: u = n(() => void 0), visibleNodes: d = n(() => []) }) {
	let f = s(l, "isVirtual"), p = s(l, "virtualHeight"), m = s(l, "virtualItemSize"), h = s(l, "virtualMinItems"), g = s(l, "virtualOverscan"), _ = o(void 0), v = o(void 0), y = o(0), b = o(void 0), x = n(() => !!f.value && d.value.length >= h.value), S = n(() => {
		let e = /* @__PURE__ */ new Map();
		return x.value && d.value.forEach((t, n) => e.set(t.key, n)), e;
	}), C = n(() => m.value || y.value || c), w = n(() => {
		if (e() && x.value) return p.value ? _.value : window;
	}), { blockTop: T, itemSizeLocal: E, pinnedExtra: D, range: O, refresh: k, scrollToIndex: A, totalHeight: j } = t({
		count: n(() => d.value.length),
		enabled: x,
		itemSize: C,
		listRef: v,
		overscan: g,
		pinnedIndexes: n(() => [u.value, b.value].map((e) => S.value.get(e)).filter((e, t, n) => e !== void 0 && n.indexOf(e) === t)),
		scrollRef: w
	}), M = n(() => {
		if (!x.value) return [];
		let e = E.value, t = O.value.start, n = d.value.slice(t, O.value.end + 1).map((n, r) => ({
			node: n,
			index: t + r,
			top: T.value + r * e
		}));
		return D.value.forEach(({ index: e, top: t }) => {
			n.push({
				node: d.value[e],
				index: e,
				top: t
			});
		}), n.sort((e, t) => e.index - t.index);
	}), N = n(() => {
		if (x.value && p.value) return { maxHeight: typeof p.value == "number" ? `${p.value}px` : p.value };
	}), P = () => {
		if (m.value || !x.value) return;
		let e = v.value?.querySelector("[data-virtual-index]");
		if (!e) return;
		let t = e.style.height;
		e.style.height = "";
		let n = e.getBoundingClientRect().height;
		e.style.height = t, n > 0 && Math.abs(n - y.value) > .5 && (y.value = n, r().then(k));
	};
	return i(P), a(() => {
		y.value || P();
	}), {
		isVirtualActive: x,
		onFocusinVirtual: (e) => {
			let t = e.target?.closest?.("[data-virtual-index]")?.getAttribute("data-virtual-index");
			b.value = t == null ? void 0 : d.value[Number(t)]?.key;
		},
		onFocusoutVirtual: (e) => {
			v.value?.contains(e.relatedTarget) || (b.value = void 0);
		},
		scrollToKeyVirtual: (e) => {
			let t = S.value.get(e);
			return t !== void 0 && (A(t), !0);
		},
		virtualEntries: M,
		virtualItemSizeLocal: E,
		virtualListRef: v,
		virtualScrollRef: _,
		virtualStyleScroll: N,
		virtualTotalHeight: j
	};
}
//#endregion
export { l as default };
