import e from "../../utils/EventBus.js";
import { isReferenceHidden as t } from "../../utils/isReferenceHidden.js";
import { computed as n, ref as r, toRef as i } from "vue";
import { isFunction as a, isNil as o } from "lodash-es";
import { arrow as s, autoPlacement as c, autoUpdate as l, computePosition as u, flip as d, limitShift as f, offset as p, shift as m } from "@floating-ui/vue";
//#region src/ATooltip/compositionAPI/PopperAPI.js
function h(h) {
	let g = i(h, "arrowPadding"), _ = i(h, "offsetDistance"), v = i(h, "offsetSkidding"), y = i(h, "placement"), b = i(h, "timeClose"), x = r(void 0), S = r(void 0), C = r(!1), w = r(void 0), T = r(void 0), E = r(void 0), D = () => S.value?.$el || S.value, O = () => a(g.value) ? (e) => ({
		element: T.value,
		padding: g.value({
			popper: e.rects.floating,
			reference: e.rects.reference,
			placement: e.placement
		})
	}) : {
		element: T.value,
		padding: o(g.value) ? 5 : g.value
	}, k = n(() => y.value && y.value.includes("auto")), A = n(() => [
		p({
			mainAxis: _.value || 0,
			crossAxis: v.value || 0,
			alignmentAxis: null
		}),
		k.value ? c() : d(),
		m({ limiter: f() }),
		T.value && s(O())
	]), j = (e) => {
		e.key === "Escape" && C.value && (e.stopPropagation(), H());
	}, M = () => {
		document.addEventListener("keydown", j, !0);
	}, N = () => {
		document.removeEventListener("keydown", j, !0);
	}, P = () => {
		e.$on("closeHtmlTitle", H);
	}, F = () => {
		e.$off("closeHtmlTitle", H);
	}, I = () => {
		x.value &&= (x.value(), void 0);
	}, L = () => {
		w.value = setTimeout(() => {
			H();
		}, b.value);
	}, R = () => {
		C.value ? clearTimeout(w.value) : C.value = !0;
	}, z = () => {
		let n = D();
		!x.value && n && E.value && (x.value = l(n, E.value, () => {
			E.value && u(n, E.value, {
				placement: y.value,
				middleware: A.value
			}).then(({ x: e, y: r, middlewareData: i, placement: a }) => {
				if (!E.value) return;
				if (t(n, E.value)) {
					H();
					return;
				}
				Object.assign(E.value.style, {
					left: `${e}px`,
					top: `${r}px`
				});
				let s = {
					top: "bottom",
					right: "left",
					bottom: "top",
					left: "right"
				}[a.split("-")[0]];
				if (i.arrow && T.value) {
					let { x: e, y: t } = i.arrow;
					Object.assign(T.value.style, {
						left: o(e) ? "" : `${e}px`,
						top: o(t) ? "" : `${t}px`,
						[s]: `${-T.value.offsetWidth / 2}px`
					});
				}
			});
		}), e.$emit("closeHtmlTitle"), P(), M());
	}, B = () => {
		clearTimeout(w.value);
	}, V = () => {
		L();
	};
	function H() {
		clearTimeout(w.value), I(), F(), N(), C.value = !1;
	}
	return {
		closeTitle: H,
		closeTitleWithTimer: L,
		componentRef: S,
		isTitleVisible: C,
		mouseEnterTooltip: B,
		mouseLeaveTooltip: V,
		showTitle: R,
		startPopper: z,
		titleArrowRef: T,
		titleRef: E
	};
}
//#endregion
export { h as default };
