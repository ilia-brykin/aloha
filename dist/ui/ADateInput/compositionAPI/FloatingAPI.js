import { isReferenceHidden as e } from "../../../utils/isReferenceHidden.js";
import { onBeforeUnmount as t, onMounted as n, ref as r, toRef as i } from "vue";
import { autoUpdate as a, computePosition as o, flip as s, limitShift as c, offset as l, shift as u } from "@floating-ui/vue";
//#region src/ui/ADateInput/compositionAPI/FloatingAPI.js
function d(d, { floatingRef: f = r(void 0), onReferenceHidden: p = () => {} }) {
	let m = i(d, "getReference"), h = i(d, "inBody"), g = i(d, "isCloseByButtonInvisibleInViewport"), _;
	n(() => {
		let t = m.value?.();
		h.value && t && f.value && (_ = a(t, f.value, () => {
			f.value && o(t, f.value, {
				placement: "bottom-start",
				middleware: [
					l(4),
					s(),
					u({ limiter: c() })
				]
			}).then(({ x: n, y: r }) => {
				f.value && (g.value && e(t, f.value) ? p() : Object.assign(f.value.style, {
					left: `${n}px`,
					top: `${r}px`
				}));
			});
		}));
	}), t(() => {
		_?.();
	});
}
//#endregion
export { d as default };
