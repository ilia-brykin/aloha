import { isEven as e } from "../../../utils/utilsMath.js";
import { computed as t, toRef as n } from "vue";
import { ceil as r, isNil as i } from "lodash-es";
//#region src/APagination/APaginationPages/compositionAPI/PaginationItemsAPI.js
function a(a) {
	let o = n(a, "limit"), s = n(a, "maxPages"), c = n(a, "offset"), l = n(a, "page"), u = n(a, "showEdges"), d = n(a, "totalCount"), f = t(() => e(s.value)), p = t(() => Math.max(r(d.value / o.value), 1)), m = t(() => {
		let e = i(l.value) ? ((c.value || 0) / o.value | 0) + 1 : l.value;
		return Math.min(Math.max(e, 1), p.value);
	}), h = t(() => i(l.value) ? c.value || 0 : (l.value - 1) * o.value), g = t(() => Math.floor(s.value / 2)), _ = t(() => s.value * 2 - 1), v = ({ currentItemIndex: e, paginationLength: t }) => {
		let n, r, i = g.value, a = _.value;
		if (e <= i ? (n = 0, r = s.value) : e >= a - (i + 1) ? (n = a - s.value, r = a) : f.value ? (n = e - i + 1, r = e + i + 1) : (n = e - i, r = e + i + 1), r > t) {
			let e = r - t;
			r = t + 1, n -= e, n < 0 && (n = 0);
		}
		return {
			indexStart: n,
			indexEnd: r
		};
	}, y = t(() => {
		let e = [], t = -1;
		for (let n = s.value - 1; n > -s.value; n--) {
			let r = m.value - n;
			r > 0 && r <= p.value && e.push(r), n === 0 && (t = e.length - 1);
		}
		let { indexStart: n, indexEnd: r } = v({
			currentItemIndex: t,
			paginationLength: e.length
		});
		return e.slice(n, r);
	});
	return {
		currentItem: m,
		maxItems: p,
		offsetLocal: h,
		paginationEntries: t(() => {
			let e = y.value.map((e) => ({ page: e }));
			if (!u.value || !e.length) return e;
			let t = e[0].page, n = e[e.length - 1].page;
			return t > 1 && e.unshift({ page: 1 }, ...t > 3 ? [{
				isEllipsis: !0,
				key: "start"
			}] : t === 3 ? [{ page: 2 }] : []), n < p.value && e.push(...n < p.value - 2 ? [{
				isEllipsis: !0,
				key: "end"
			}] : n === p.value - 2 ? [{ page: p.value - 1 }] : [], { page: p.value }), e;
		}),
		paginationItems: y
	};
}
//#endregion
export { a as default };
