import { AKeyChildren as e, AKeyIndex as t } from "../../const/AKeys.js";
import n from "../../compositionAPI/ARemPxAPI.js";
import { computed as r, ref as i, toRef as a } from "vue";
import { cloneDeep as o, floor as s, forEach as c, isNil as l, min as u, round as d } from "lodash-es";
//#region src/ACarousel/compositionAPI/IndicatorsAPI.js
function f(f, { dataLocal: p = r(() => []) }) {
	let m = a(f, "indicatorsAutoLimit"), h = a(f, "indicatorsLimit"), g = a(f, "indicatorsMargin"), _ = a(f, "indicatorsShow"), v = a(f, "indicatorWidth"), y = i(void 0), b = i(0), x = null, { remPx: S } = n(), C = r(() => v.value * S.value), w = r(() => g.value * S.value), T = r(() => _.value && m.value), E = r(() => {
		if (!T.value) return h.value;
		let e = s((b.value - w.value) / C.value);
		return h.value ? u([e, h.value]) : e;
	});
	return {
		carouselRef: y,
		indicatorsData: r(() => {
			let n = E.value;
			if (l(n) || n >= p.value.length) return p.value;
			let r = p.value.length - 1, i = n - 2, a = r / (i + 1), s = /* @__PURE__ */ new Set();
			s.add(0), s.add(r);
			for (let e = 1; e <= i; e++) {
				let t = d(e * a);
				s.add(t);
			}
			let u = [], f = -1, m = [];
			return c(o(p.value), (n, r) => {
				n[t] = r, s.has(r) ? (f !== -1 && m.length > 0 && (u[u.length - 1][e] = m, m = []), u.push(n), f = r) : m.push(n);
			}), u;
		}),
		initObserver: () => {
			!x && T.value && typeof ResizeObserver < "u" && (x = new ResizeObserver((e) => {
				for (let t of e) t.contentRect.width !== b.value && (b.value = t.contentRect.width);
			}), y.value && x.observe(y.value));
		},
		removeObserver: () => {
			x &&= (x.disconnect(), null);
		},
		useObserver: T
	};
}
//#endregion
export { f as default };
