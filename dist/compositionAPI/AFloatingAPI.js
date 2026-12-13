import { getPropDefault as e } from "../plugins/AComponentsPlugin.js";
import t from "../const/placements.js";
import { isReferenceHidden as n } from "../utils/isReferenceHidden.js";
import { onBeforeUnmount as r, ref as i, toRef as a } from "vue";
import { isFunction as o, isNil as s, isPlainObject as c, omit as l } from "lodash-es";
import { arrow as u, autoPlacement as d, autoUpdate as f, computePosition as p, flip as m, limitShift as h, offset as g, shift as _ } from "@floating-ui/vue";
//#region src/compositionAPI/AFloatingAPI.js
var v = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, y = [
	"floatingFlip",
	"floatingOffset",
	"floatingShift",
	"isCloseByButtonInvisibleInViewport",
	"placement"
];
function b({ componentName: n, floatingFlip: r = { use: !0 }, floatingOffset: i = 0, floatingShift: a = {
	use: !0,
	limiter: !0
}, isCloseByButtonInvisibleInViewport: o = !0, placement: s = "bottom-start" }) {
	let l = (t, r, i) => ({
		type: t,
		required: !1,
		default: () => {
			let t = e({
				componentName: n,
				propName: r,
				defaultValue: i
			});
			return c(t) ? { ...t } : t;
		}
	});
	return {
		floatingFlip: l(Object, "floatingFlip", r),
		floatingOffset: l([Number, Object], "floatingOffset", i),
		floatingShift: l(Object, "floatingShift", a),
		isCloseByButtonInvisibleInViewport: l(Boolean, "isCloseByButtonInvisibleInViewport", o),
		placement: {
			...l(String, "placement", s),
			validator: (e) => t.indexOf(e) !== -1
		}
	};
}
var x = (e) => !!e?.startsWith("auto"), S = (e) => {
	let t = l(e, ["use", "limiter"]);
	return e.limiter && (t.limiter = o(e.limiter) ? e.limiter : h()), t;
};
function C({ arrowElement: e, arrowPadding: t, floatingFlip: n = {}, floatingOffset: r, floatingShift: i = {}, middlewareAppend: a = [], placement: c }) {
	let f = [];
	if (!s(r) && r !== 0 && f.push(g(r)), x(c)) {
		let e = c.split("-")[1];
		f.push(d(e ? { alignment: e } : {}));
	} else n.use && f.push(m(l(n, ["use"])));
	return i.use && f.push(_(S(i))), f.push(...a), e && f.push(u(o(t) ? (n) => ({
		element: e,
		padding: t({
			popper: n.rects.floating,
			reference: n.rects.reference,
			placement: n.placement
		})
	}) : {
		element: e,
		padding: t || 0
	})), f;
}
var w = ({ arrowElement: e, placement: t, middlewareData: n }) => {
	if (!e || !n.arrow) return;
	let { x: r, y: i } = n.arrow;
	Object.assign(e.style, {
		left: s(r) ? "" : `${r}px`,
		top: s(i) ? "" : `${i}px`,
		right: "",
		bottom: "",
		[v[t.split("-")[0]]]: `${-e.offsetWidth / 2}px`
	});
};
function T({ getArrow: e = () => void 0, getFloating: t, getOptions: r = () => ({}), getReference: i, isCloseByReferenceHidden: a = () => !1, onPositioned: o = () => {}, onReferenceHidden: s = () => {} }) {
	let c = i(), l = t();
	if (!c || !l) return;
	let u = () => {
		let c = i(), l = t();
		if (!c || !l) return;
		let u = e(), { placement: d = "bottom-start", strategy: f = "absolute", ...m } = r();
		p(c, l, {
			placement: x(d) ? "bottom" : d,
			strategy: f,
			middleware: C({
				...m,
				arrowElement: u,
				placement: d
			})
		}).then(({ x: e, y: r, placement: i, middlewareData: l }) => {
			let d = t();
			d && (a() && n(c, d) ? s({ isFocusInside: d.contains(document.activeElement) }) : (Object.assign(d.style, {
				left: `${e}px`,
				top: `${r}px`
			}), w({
				arrowElement: u,
				placement: i,
				middlewareData: l
			}), o({
				x: e,
				y: r,
				placement: i,
				middlewareData: l
			})));
		});
	};
	return typeof ResizeObserver > "u" ? (u(), () => {}) : f(c, l, u);
}
function E(e, t = {}, { arrowRef: n = i(void 0), floatingRef: o = i(void 0), getMiddlewareAppend: s = () => [], getPlacement: c, getReference: l = () => void 0, onPositioned: u = () => {}, onReferenceHidden: d = () => {} } = {}) {
	let f = a(e, "arrowPadding"), p = a(e, "floatingFlip"), m = a(e, "floatingOffset"), h = a(e, "floatingShift"), g = a(e, "isCloseByButtonInvisibleInViewport"), _ = a(e, "placement"), v = i(void 0), y, b = () => !!y, x = () => {
		y?.(), y = void 0;
	};
	return r(x), {
		isFloatingStarted: b,
		placementCurrent: v,
		startFloating: () => {
			x(), y = T({
				getArrow: () => n.value,
				getFloating: () => o.value,
				getOptions: () => ({
					arrowPadding: f.value,
					floatingFlip: p.value,
					floatingOffset: m.value,
					floatingShift: h.value,
					middlewareAppend: s(),
					placement: c ? c() : _.value
				}),
				getReference: l,
				isCloseByReferenceHidden: () => !!g.value,
				onPositioned: (e) => {
					v.value = e.placement, u(e);
				},
				onReferenceHidden: d
			});
		},
		stopFloating: x
	};
}
//#endregion
export { y as FLOATING_PROP_NAMES, E as default, C as getFloatingMiddleware, b as getFloatingProps, T as startFloatingPosition };
