import { isBrowser as e } from "../../utils/isBrowser.js";
import t from "../../compositionAPI/VirtualListAPI.js";
import { computed as n, nextTick as r, onUpdated as i, ref as a, toRef as o, watch as s } from "vue";
import { get as c, isArray as l } from "lodash-es";
//#region src/ATable/compositionAPI/VirtualAPI.js
var u = 40, d = 1;
function f(f, { isMobile: p = a(!1), rowsLocalAll: m = n(() => []), tableRef: h = a(void 0) }) {
	let g = o(f, "isVirtual"), _ = o(f, "isTree"), v = o(f, "isTreeCollapsible"), y = o(f, "isTreeOpened"), b = o(f, "keyChildren"), x = o(f, "virtualHeight"), S = o(f, "virtualItemSize"), C = o(f, "virtualMinItems"), w = o(f, "virtualOverscan"), T = a(void 0), E = a(0), D = a(void 0), O = a({}), k = (e) => e in O.value ? O.value[e] : !v.value || !!y.value, A = ({ rowIndexPath: e }) => {
		O.value = {
			...O.value,
			[e]: !k(e)
		};
	};
	s(m, () => {
		O.value = {}, D.value = void 0;
	});
	let j = n(() => !!g.value && !!_.value && !p.value), M = (e) => {
		let t = b.value ? c(e, b.value) : void 0;
		return l(t) ? t : [];
	}, N = n(() => {
		if (!j.value) return [];
		let e = [], t = ({ rows: n, level: r, pathParent: i }) => {
			n.forEach((a, o) => {
				let s = i === void 0 ? `${o}` : `${i}_${o}`, c = M(a), l = c.length > 0 ? k(s) : void 0;
				e.push({
					row: a,
					rowIndex: o,
					rowIndexPath: s,
					level: r,
					rowsLength: n.length,
					isOpen: !!l
				}), l && t({
					rows: c,
					level: r + 1,
					pathParent: s
				});
			});
		};
		return t({
			rows: m.value,
			level: 1,
			pathParent: void 0
		}), e;
	}), P = n(() => j.value ? N.value.length : m.value.length), F = n(() => !!g.value && !p.value && P.value >= C.value), I = n(() => S.value || E.value || void 0), L = n(() => S.value || E.value || u), R = n(() => {
		if (e() && F.value) return x.value ? h.value : window;
	}), { blockTop: z, pinnedExtra: B, range: V, refresh: H, scrollToIndex: U, totalHeight: W } = t({
		count: P,
		enabled: F,
		itemSize: L,
		listRef: T,
		overscan: w,
		pinnedIndexes: n(() => D.value === void 0 ? [] : [D.value]),
		scrollRef: R
	}), G = (e) => j.value ? {
		...N.value[e],
		flatIndex: e
	} : {
		row: m.value[e],
		rowIndex: e,
		flatIndex: e
	}, K = n(() => {
		if (!F.value) return [];
		let e = j.value ? N.value.slice(V.value.start, V.value.end + 1).map((e, t) => ({
			...e,
			flatIndex: V.value.start + t
		})) : m.value.slice(V.value.start, V.value.end + 1).map((e, t) => ({
			row: e,
			rowIndex: V.value.start + t,
			flatIndex: V.value.start + t
		}));
		return B.value.length ? (B.value.forEach(({ index: t, top: n }) => {
			e.push({
				...G(t),
				pinnedStyle: {
					position: "absolute",
					top: `${n - z.value}px`,
					insetInline: 0
				}
			});
		}), e.sort((e, t) => e.flatIndex - t.flatIndex)) : e;
	}), q = n(() => {
		if (F.value && x.value) return { maxHeight: typeof x.value == "number" ? `${x.value}px` : x.value };
	}), J = n(() => F.value ? P.value + d : void 0), Y = (e) => {
		if (!F.value) return;
		let t = e.target?.closest?.("[aria-rowindex]")?.getAttribute("aria-rowindex");
		D.value = t ? Number(t) - 1 - d : void 0;
	}, X = (e) => {
		T.value?.contains(e.relatedTarget) || (D.value = void 0);
	}, Z = ({ flatIndex: e }) => e + 1 + d, Q = () => {
		if (S.value || !F.value) return;
		let e = (T.value?.querySelector("[data-virtual-row]"))?.getBoundingClientRect().height;
		e && e !== E.value && (E.value = e, r().then(H));
	};
	return i(() => {
		E.value || Q();
	}), {
		getAriaRowindex: Z,
		isVirtualActive: F,
		isVirtualTree: j,
		onFocusinVirtual: Y,
		onFocusoutVirtual: X,
		toggleTreeRow: A,
		measureRowSize: Q,
		scrollToVirtualRow: (e, t) => U(e, t),
		virtualAriaRowcount: J,
		virtualBlockTop: z,
		virtualBodyRef: T,
		virtualRowSize: L,
		virtualRowSizeForced: I,
		virtualRows: K,
		virtualStyleTable: q,
		virtualTotalHeight: W
	};
}
//#endregion
export { f as default };
