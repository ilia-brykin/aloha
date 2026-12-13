import e from "../../../compositionAPI/VirtualListAPI.js";
import { computed as t, nextTick as n, onUpdated as r, ref as i, watch as a } from "vue";
import { get as o, isNil as s } from "lodash-es";
//#region src/ui/ACombobox/compositionAPI/VirtualAPI.js
var c = 32;
function l(l, { activeIndex: u = i(-1), isListVisible: d = t(() => !1), popupRef: f = i(void 0), suggestions: p = t(() => []) }) {
	let m = i(void 0), h = i(0), g = t(() => !!l.isVirtual && p.value.length >= (l.virtualMinItems ?? 100)), _ = t(() => {
		if (!g.value) return {
			rows: [],
			rowIndexByOption: []
		};
		let e = [], t = [], n;
		return p.value.forEach((r, i) => {
			let a = l.keyGroup ? o(r, l.keyGroup) : void 0;
			!s(a) && (i === 0 || a !== n) && e.push({
				isGroup: !0,
				group: a,
				groupIndex: e.length
			}), n = a, t.push(e.length), e.push({
				item: r,
				index: i,
				group: a
			});
		}), {
			rows: e,
			rowIndexByOption: t
		};
	}), v = (e) => _.value.rowIndexByOption[e] ?? e, y = t(() => l.virtualItemSize || h.value || c), { blockTop: b, itemSizeLocal: x, pinnedExtra: S, range: C, refresh: w, scrollToIndex: T, totalHeight: E } = e({
		count: t(() => _.value.rows.length),
		enabled: g,
		itemSize: y,
		listRef: m,
		overscan: t(() => l.virtualOverscan ?? 5),
		pinnedIndexes: t(() => u.value >= 0 ? [v(u.value)] : []),
		scrollRef: f
	}), D = t(() => {
		if (!g.value) return [];
		let e = _.value.rows, t = x.value, n = C.value.start, r = e.slice(n, C.value.end + 1).map((e, r) => ({
			...e,
			rowIndex: n + r,
			top: b.value + r * t
		}));
		return S.value.forEach(({ index: t, top: n }) => {
			r.push({
				...e[t],
				rowIndex: t,
				top: n
			});
		}), r.sort((e, t) => e.rowIndex - t.rowIndex);
	}), O = () => {
		if (l.virtualItemSize || !g.value) return;
		let e = m.value?.querySelector("[data-virtual-index]");
		if (!e) return;
		let t = e.style.height;
		e.style.height = "";
		let n = e.getBoundingClientRect().height;
		e.style.height = t, n > 0 && Math.abs(n - h.value) > .5 && (h.value = n);
	};
	return r(() => {
		h.value || O();
	}), a(d, (e) => {
		e && g.value && n().then(() => {
			O(), w();
		});
	}, { flush: "post" }), a(p, () => {
		g.value && u.value === -1 && T(0, { align: "start" });
	}, { flush: "post" }), {
		isVirtualActive: g,
		listboxRef: m,
		scrollToOptionVirtual: (e) => !g.value || e < 0 ? !1 : (T(v(e)), !0),
		virtualEntries: D,
		virtualItemSizeLocal: x,
		virtualTotalHeight: E
	};
}
//#endregion
export { l as default };
