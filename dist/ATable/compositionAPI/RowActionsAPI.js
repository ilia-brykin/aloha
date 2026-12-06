import { isRowActionVisible as e } from "../utils/utils.js";
import { computed as t, inject as n, toRef as r } from "vue";
import { cloneDeep as i, endsWith as a, forEach as o, get as s, isFunction as c, isPlainObject as l, isString as u, isUndefined as d } from "lodash-es";
//#region src/ATable/compositionAPI/RowActionsAPI.js
function f(f) {
	let p = r(f, "columnActionsView"), m = r(f, "isFooter"), h = r(f, "row"), g = r(f, "rowIndex"), _ = r(f, "rowIndexPath"), v = n("columnActionsOnePlusDropdownOptions"), y = n("rowActions"), b = n("tableId"), x = t(() => {
		let e = _.value || g.value;
		return `${b.value}_action_${e}`;
	}), S = t(() => d(v.value.indexFirstDropdownAction) ? 1 : v.value.indexFirstDropdownAction), C = ({ rowAction: e }) => {
		if (e.text) return e.text;
		if (c(e.textCallback)) return e.textCallback({
			row: h.value,
			rowIndex: g.value,
			rowAction: e
		});
	}, w = ({ rowAction: e }) => {
		if (e.html) return e.html;
		if (c(e.htmlCallback)) return e.htmlCallback({
			row: h.value,
			rowIndex: g.value,
			rowAction: e
		});
	}, T = ({ rowAction: e }) => {
		if (e.title) return e.title;
		if (c(e.titleCallback)) return e.titleCallback({
			row: h.value,
			rowIndex: g.value,
			rowAction: e
		});
	}, E = ({ rowAction: e }) => e.disabled ? e.disabled : c(e.disabledCallback) ? e.disabledCallback({
		row: h.value,
		rowIndex: g.value,
		rowAction: e
	}) : !1, D = ({ rowAction: e }) => e.class ? e.class : c(e.classCallback) ? e.classCallback({
		row: h.value,
		rowIndex: g.value,
		rowAction: e
	}) : "", O = ({ rowAction: e }) => {
		if (e.iconLeft) return e.iconLeft;
		if (c(e.iconLeftCallback)) return e.iconLeftCallback({
			row: h.value,
			rowIndex: g.value,
			rowAction: e
		});
	}, k = ({ rowAction: e }) => {
		if (e.iconRight) return e.iconRight;
		if (c(e.iconRightCallback)) return e.iconRightCallback({
			row: h.value,
			rowIndex: g.value,
			rowAction: e
		});
	}, A = ({ rowAction: e }) => {
		if (u(e.to)) return e.to;
		if (l(e.to)) {
			let t = i(e.to), n = t.params || {}, r = t.query || {};
			if (e.to.nameDynamic && !e.to.name) {
				let n = s(h.value, e.to.nameDynamic);
				n && (t.name = n);
			}
			if (e.to.paramsDynamic) {
				let t = !1;
				if (o(e.to.paramsDynamic, (e, r) => {
					let i = s(h.value, e);
					if (d(i)) return t = !0, !1;
					n[r] = i;
				}), t) return;
			}
			if (e.to.queryDynamic) {
				let t = !1;
				if (o(e.to.queryDynamic, (e, n) => {
					let i = s(h.value, e);
					if (d(i)) return t = !0, !1;
					r[n] = i;
				}), t) return;
			}
			return t.params = n, t.query = r, t;
		}
	}, j = ({ rowAction: e }) => e.href ? e.href : c(e.hrefCallback) ? e.hrefCallback({
		row: h.value,
		rowIndex: g.value,
		rowAction: e
	}) : !1, M = ({ rowAction: e }) => {
		if (e.extra) return e.extra;
		if (c(e.extraCallback)) return e.extraCallback({
			row: h.value,
			rowIndex: g.value,
			rowAction: e
		});
	}, N = ({ rowAction: e }) => {
		if (e.textScreenReader) return e.textScreenReader;
		if (c(e.textScreenReaderCallback)) return e.textScreenReaderCallback({
			row: h.value,
			rowIndex: g.value,
			rowAction: e
		});
	}, P = ({ rowActionIndexVisible: e }) => {
		if (p.value === "dropdown") return {
			id: x.value,
			ids: [x.value, b.value]
		};
		if (e < S.value) {
			let t = `${x.value}_${e}`;
			return {
				buttonId: t,
				id: t,
				ids: [t, b.value]
			};
		}
		return {
			id: x.value,
			ids: [x.value, b.value]
		};
	}, F = (e) => {
		o(e, (t, n) => {
			a(n, "Callback") && (e[n] = void 0);
		});
	}, I = t(() => {
		let t = [], n = 0;
		return o(i(y.value), (r) => {
			if (e({
				rowAction: r,
				row: h.value,
				rowIndex: g.value
			})) {
				if (r.type !== "divider") {
					let e = C({ rowAction: r });
					e && (r.text = e);
					let t = w({ rowAction: r });
					t && (r.html = t);
					let i = T({ rowAction: r });
					i ? r.title = i : e && (r.title = e);
					let a = E({ rowAction: r });
					a && (r.disabled = a);
					let o = D({ rowAction: r });
					o && (r.class = o);
					let s = O({ rowAction: r });
					s && (r.iconLeft = s);
					let l = k({ rowAction: r });
					l && (r.iconRight = l);
					let u = M({ rowAction: r });
					u && (r.extra = u);
					let d = N({ rowAction: r });
					if (u && (r.textScreenReader = d), r.type === "link") {
						let e = A({ rowAction: r });
						e ? r.to = e : r.href = j({ rowAction: r });
					}
					if (c(r.callback)) {
						let { buttonId: e, id: t, ids: i } = P({ rowActionIndexVisible: n });
						r.id = e;
						let a = r.callback;
						r.callback = () => a({
							row: h.value,
							rowIndex: g.value,
							id: t,
							ids: i,
							rowAction: r
						});
					}
					F(r), n++;
				}
				t.push(r);
			}
		}), t;
	});
	return {
		buttonActionsId: x,
		isRowActionsDropdownVisible: t(() => !m.value && I.value.length > 0),
		rowActionsFiltered: I
	};
}
//#endregion
export { f as default };
