import { isReferenceHidden as e } from "../../utils/isReferenceHidden.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { arrow as i, autoPlacement as a, autoUpdate as o, computePosition as s, flip as c, offset as l, shift as u } from "@floating-ui/vue";
//#region src/APopover/compositionAPI/FloatingAPI.js
var d = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
};
function f(f, { arrowRef: p = n(void 0), getButtonElement: m = () => void 0, isSheet: h = t(() => !1), onReferenceHidden: g = () => {}, popoverRef: _ = n(void 0) }) {
	let v = r(f, "hasArrow"), y = r(f, "isCloseByButtonInvisibleInViewport"), b = r(f, "offset"), x = r(f, "placement"), S = n(void 0), C, w = () => {
		let e = x.value.startsWith("auto"), t = x.value.split("-")[1];
		return [
			l(b.value),
			e ? a(t ? { alignment: t } : {}) : c(),
			u({ padding: 8 }),
			v.value && p.value ? i({
				element: p.value,
				padding: 8
			}) : void 0
		].filter(Boolean);
	}, T = () => {
		let t = m();
		t && _.value && s(t, _.value, {
			placement: x.value.startsWith("auto") ? "bottom" : x.value,
			middleware: w()
		}).then(({ x: n, y: r, placement: i, middlewareData: a }) => {
			if (_.value) {
				if (y.value && e(t, _.value)) g();
				else if (S.value = i, Object.assign(_.value.style, {
					left: `${n}px`,
					top: `${r}px`
				}), p.value && a.arrow) {
					let e = d[i.split("-")[0]], { x: t, y: n } = a.arrow;
					Object.assign(p.value.style, {
						left: t === void 0 ? "" : `${t}px`,
						top: n === void 0 ? "" : `${n}px`,
						right: "",
						bottom: "",
						[e]: "calc(var(--a_popover_arrow_size) / -2)"
					});
				}
			}
		});
	}, E = () => {
		C?.(), C = void 0;
	};
	return {
		placementCurrent: S,
		startFloating: () => {
			E();
			let e = m();
			e && _.value && (h.value ? Object.assign(_.value.style, {
				left: "",
				top: ""
			}) : C = o(e, _.value, T));
		},
		stopFloating: E
	};
}
//#endregion
export { f as default };
