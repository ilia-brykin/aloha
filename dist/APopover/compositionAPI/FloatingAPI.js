import e from "../../compositionAPI/AFloatingAPI.js";
import { computed as t, ref as n } from "vue";
//#region src/APopover/compositionAPI/FloatingAPI.js
function r(r, { arrowRef: i = n(void 0), getButtonElement: a = () => void 0, isSheet: o = t(() => !1), onReferenceHidden: s = () => {}, popoverRef: c = n(void 0) }) {
	let { placementCurrent: l, startFloating: u, stopFloating: d } = e(r, {}, {
		arrowRef: i,
		floatingRef: c,
		getReference: a,
		onReferenceHidden: () => s()
	});
	return {
		placementCurrent: l,
		startFloating: () => {
			d(), a() && c.value && (o.value ? Object.assign(c.value.style, {
				left: "",
				top: ""
			}) : u());
		},
		stopFloating: d
	};
}
//#endregion
export { r as default };
