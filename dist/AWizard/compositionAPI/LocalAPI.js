import { computed as e, ref as t, toRef as n, watch as r } from "vue";
import { isNil as i } from "lodash-es";
//#region src/AWizard/compositionAPI/LocalAPI.js
function a(a, { changeStep: o = () => {}, setFocusToActiveStep: s = () => {} }) {
	let c = n(a, "stepActive"), l = n(a, "stepsVisited"), u = n(a, "isControlOutside"), d = t(!1), f = t(0), p = t({ 0: !0 }), m = e(() => u.value ? c.value : f.value), h = e(() => u.value ? l.value : p.value);
	return r(m, (e, t) => {
		d.value && (s({ stepActive: e }), o({
			stepIndex: e,
			previousStepIndex: t
		}));
	}), {
		initStepActive: () => {
			u.value || i(c.value) || (f.value = c.value, p.value = { [c.value]: !0 }), setTimeout(() => {
				d.value = !0;
			});
		},
		stepActiveComputed: m,
		stepActiveLocal: f,
		stepsVisitedComputed: h,
		stepsVisitedLocal: p
	};
}
//#endregion
export { a as default };
