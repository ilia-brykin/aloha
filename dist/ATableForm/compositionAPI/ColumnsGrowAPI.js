import e from "../../compositionAPI/ARemPxAPI.js";
import { computed as t, ref as n, toRef as r, watch as i } from "vue";
import { debounce as a, isNil as o, isNumber as s, isString as c } from "lodash-es";
//#region src/ATableForm/compositionAPI/ColumnsGrowAPI.js
var l = 2;
function u(u, { columnsVisible: d = t(() => []), hasActionsColumn: f = t(() => !1), hasActiveEditRow: p = t(() => !1), widthsLocal: m = t(() => ({})) }) {
	let h = r(u, "id"), g = r(u, "isColumnsGrow"), _ = r(u, "isDeletable"), v = r(u, "isDeletableConfirm"), y = r(u, "isDragAndDrop"), b = r(u, "isEditable"), { remPx: x, scalePxWithRem: S } = e(), C = n(void 0), w = n({}), T, E, D = t(() => f.value ? p.value || b.value && (_.value || v.value) ? m.value.actionsColumnDouble : m.value.actionsColumnSingle : 0), O = t(() => y.value ? m.value.dndColumn : 0), k = () => document.getElementById(h.value)?.parentElement, A = (e) => {
		if (o(e) || e === "") return 0;
		if (s(e)) return +S(e) || 0;
		if (!c(e)) return 0;
		let t = e.trim();
		return t ? t.endsWith("rem") ? (parseFloat(t) || 0) * x.value : (t.endsWith("px"), parseFloat(t) || 0) : 0;
	}, j = (e) => {
		let t = `${e}px`;
		return {
			maxWidth: t,
			minWidth: t,
			width: t
		};
	}, M = () => {
		if (!g.value || !C.value) {
			w.value = {};
			return;
		}
		let e = d.value || [], t = C.value - D.value - O.value - l;
		if (t <= 0) {
			w.value = {};
			return;
		}
		let n = 0, r = 0;
		if (e.forEach((e) => {
			let t = A(e.width);
			n += t, r += Math.max(0, +e.grow || 0);
		}), n >= t || !e.length) {
			w.value = {};
			return;
		}
		let i = t - n, a = r > 0, o = a ? r : e.length, s = {};
		e.forEach((e) => {
			let t = A(e.width), n = a ? Math.max(0, +e.grow || 0) : 1;
			if (!e.id || a && !t) return;
			let r = t + (n > 0 ? i * n / o : 0);
			s[e.id] = j(r);
		}), w.value = s;
	};
	return i([
		d,
		f,
		p,
		_,
		v,
		y,
		b,
		m
	], () => {
		M();
	}, { deep: !0 }), {
		columnsStylesGrow: w,
		destroyColumnsGrowObserver: () => {
			T && (E && T.unobserve(E), T.disconnect(), T = void 0, E = void 0);
		},
		initColumnsGrowObserver: () => {
			if (!g.value || T) return;
			let e = k();
			e && (E = e, T = new ResizeObserver(a((e) => {
				let t = e[0]?.contentRect?.width;
				t && (C.value = t, M());
			}, 100)), C.value = e.getBoundingClientRect().width, M(), T.observe(e));
		}
	};
}
//#endregion
export { u as default };
