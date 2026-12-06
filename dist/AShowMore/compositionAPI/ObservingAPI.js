import { computed as e, ref as t, toRef as n } from "vue";
import { debounce as r, get as i } from "lodash-es";
//#region src/AShowMore/compositionAPI/ObservingAPI.js
function a(a, { isBtnHiddenDependentOnTextLength: o = e(() => !1) }) {
	let s = n(a, "height"), c = t(void 0), l = t(void 0), u = t(void 0), d = () => {
		o.value || ((i(c.value, "offsetHeight") || 0) > s.value ? u.value = !0 : u.value = !1);
	}, f = r(d, 300);
	return {
		checkHeight: d,
		containerRef: c,
		isMoreButtonObservingVisible: u,
		startObservingMutation: () => {
			!o.value && c.value && typeof ResizeObserver < "u" && (l.value = new ResizeObserver(f), l.value.observe(c.value));
		},
		stopObservingMutation: () => {
			f.cancel(), l.value &&= (l.value.disconnect(), void 0);
		}
	};
}
//#endregion
export { a as default };
