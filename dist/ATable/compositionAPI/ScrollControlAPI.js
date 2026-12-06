import e from "../../compositionAPI/ARemPxAPI.js";
import { isColumnVisibleFromModel as t } from "../utils/utils.js";
import { computed as n, onBeforeUnmount as r, onMounted as i, ref as a, toRef as o, watch as s } from "vue";
import { cloneDeep as c, debounce as l, forEach as u, isNil as d, isUndefined as f } from "lodash-es";
//#region src/ATable/compositionAPI/ScrollControlAPI.js
function p(p, { emit: m }, { columnActionsWidthLocal: h = n(() => 0), columnActionsWidthMinLocal: g = n(() => 0), columnsOrdered: _ = n(() => []), columnsScrollInvisible: v = a([]), columnWidthDefaultRemLocal: y = n(() => 0), indexFirstScrollInvisibleColumn: b = a(void 0), isMobile: x = a(!1), isMultipleActionsActive: S = a(void 0), modelColumnsVisibleLocal: C = a({}), modelIsTableWithoutScroll: w = a(!1), modelIsTableWithoutScrollComputed: T = n(() => !1) }) {
	let E = o(p, "isActionColumnVisible"), D = o(p, "isSimpleTable"), O = o(p, "resizeDebounce"), k = o(p, "useRem"), { scalePxWithRem: A } = e(), j = a(void 0), M = a(0), N = a(void 0), P = !1, F = (e) => k.value ? A(e) : e, I = n(() => E.value ? g.value : 0), L = n(() => (S.value ? g.value : 0) + (D.value ? 0 : 20)), R = ({ sumGrows: e = 0, freeSpaceWidth: t = 0 }) => {
		e > 0 ? M.value = t / e : M.value = 0;
	}, z = () => {
		if (d(b.value) || _.value.length < b.value) v.value = [];
		else {
			let e = [];
			for (let n = b.value; n < _.value.length; n++) {
				let r = _.value[n];
				t({
					column: r,
					modelColumnsVisibleLocal: C.value
				}) && e.push(c(r));
			}
			v.value = e;
		}
	}, B = () => {
		v.value = [], M.value = 0, b.value = 1e3, N.value = 0;
	}, V = () => {
		if (x.value || N.value === 0) {
			B();
			return;
		}
		if (f(N.value)) return;
		let e = N.value - L.value - I.value, n = N.value - L.value - h.value, r = 0, i = 0, a = 0, o = !1;
		if (u(_.value, (n) => {
			if (!t({
				column: n,
				modelColumnsVisibleLocal: C.value
			})) {
				i++;
				return;
			}
			let s = +F(n.width) || y.value;
			if (r + s > e) return o = !0, !1;
			r += s, i++, a += d(n.grow) ? 1 : n.grow;
		}), o && r > n) for (let e = i - 1; e >= 0; e--) {
			i--;
			let e = _.value[i];
			if (!t({
				column: e,
				modelColumnsVisibleLocal: C.value
			})) continue;
			let o = +F(e.width) || y.value;
			if (r -= o, a -= d(e.grow) ? 1 : e.grow, r <= n) break;
		}
		let s = 0, c = o ? n : e;
		(T.value || i === _.value.length) && (s = c - r), b.value = i, R({
			sumGrows: a,
			freeSpaceWidth: s
		}), z();
	}, H = ({ entries: e, forceAdjust: t }) => {
		let n = e[0].contentRect;
		(t || N.value > n.width + 20 || N.value < n.width - 20) && (P ||= (P = !0, N.value = n.width, V(), !1));
	}, U = new ResizeObserver(l((e) => {
		f(N.value) ? H({
			entries: e,
			forceAdjust: !0
		}) : H({ entries: e });
	}, O.value));
	return i(() => {
		x.value || U.observe(j.value);
	}), r(() => {
		U.unobserve(j.value);
	}), s(_, () => {
		V();
	}), {
		aTableRef: j,
		changeModelIsTableWithoutScroll: (e) => {
			w.value = e, m("updateModelIsTableWithoutScroll", e), w.value && V();
		},
		checkVisibleColumns: V,
		columnsVisibleAdditionalSpaceForOneGrow: M,
		onWatchMobileScrollControl: (e) => {
			e ? (U.unobserve(j.value), B()) : (U.observe(j.value), w.value && V());
		}
	};
}
//#endregion
export { p as default };
