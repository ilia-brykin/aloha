import { isBrowser as e } from "../../utils/isBrowser.js";
import t from "../../compositionAPI/VirtualListAPI.js";
import { computed as n, nextTick as r, onMounted as i, onUpdated as a, ref as o, toRef as s } from "vue";
//#region src/AList/compositionAPI/VirtualAPI.js
var c = 24;
function l(l) {
	let u = s(l, "data"), d = s(l, "isDataSimpleArray"), f = s(l, "isHtml"), p = s(l, "isVirtual"), m = s(l, "keyChildren"), h = s(l, "virtualHeight"), g = s(l, "virtualItemSize"), _ = s(l, "virtualMinItems"), v = s(l, "virtualOverscan"), y = o(void 0), b = o(void 0), x = o(0), S = o(void 0), C = n(() => !!p.value && !!f.value && !m.value && !d.value && u.value.length >= _.value), w = n(() => g.value || x.value || c), T = n(() => {
		if (e() && C.value) return h.value ? y.value : window;
	}), { blockTop: E, itemSizeLocal: D, pinnedExtra: O, range: k, refresh: A, totalHeight: j } = t({
		count: n(() => u.value.length),
		enabled: C,
		itemSize: w,
		listRef: b,
		overscan: v,
		pinnedIndexes: n(() => S.value === void 0 ? [] : [S.value]),
		scrollRef: T
	}), M = n(() => {
		if (!C.value) return [];
		let e = k.value.start, t = u.value.slice(e, k.value.end + 1).map((t, n) => ({
			item: t,
			itemIndex: e + n
		}));
		return O.value.forEach(({ index: e, top: n }) => {
			t.push({
				item: u.value[e],
				itemIndex: e,
				pinnedStyle: {
					position: "absolute",
					top: `${n}px`,
					insetInline: 0
				}
			});
		}), t.sort((e, t) => e.itemIndex - t.itemIndex);
	}), N = n(() => {
		if (C.value && h.value) return { maxHeight: typeof h.value == "number" ? `${h.value}px` : h.value };
	}), P = () => {
		if (g.value || !C.value) return;
		let e = b.value?.querySelector("[data-virtual-index]");
		if (!e) return;
		let t = e.style.height;
		e.style.height = "";
		let n = e.getBoundingClientRect().height;
		e.style.height = t, n > 0 && Math.abs(n - x.value) > .5 && (x.value = n, r().then(A));
	};
	return i(P), a(() => {
		x.value || P();
	}), {
		isVirtualActive: C,
		measureItemSize: P,
		onFocusinVirtual: (e) => {
			let t = e.target?.closest?.("[data-virtual-index]")?.getAttribute("data-virtual-index");
			S.value = t == null ? void 0 : Number(t);
		},
		onFocusoutVirtual: (e) => {
			b.value?.contains(e.relatedTarget) || (S.value = void 0);
		},
		virtualBlockTop: E,
		virtualItems: M,
		virtualItemSizeLocal: D,
		virtualListRef: b,
		virtualScrollRef: y,
		virtualStyleScroll: N,
		virtualTotalHeight: j
	};
}
//#endregion
export { l as default };
