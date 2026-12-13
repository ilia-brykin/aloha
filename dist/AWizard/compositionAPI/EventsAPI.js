import { computed as e, ref as t, toRef as n } from "vue";
import { isFunction as r } from "lodash-es";
//#region src/AWizard/compositionAPI/EventsAPI.js
function i(i, { emit: a }, { setFocusToInvalid: o = () => {}, stepActiveComputed: s = e(() => 0), stepActiveLocal: c = t(0), stepsVisitedLocal: l = t({}) }) {
	let u = n(i, "beforeStepChange"), d = n(i, "isControlOutside"), f = n(i, "steps"), p = t(!1), m = ({ stepIndex: e, step: t }) => {
		d.value ? a("goStepBack", {
			step: t,
			targetStepIndex: e,
			currentStepIndex: s.value
		}) : c.value = e;
	}, h = ({ stepIndex: e, step: t }) => {
		d.value ? a("goStepForward", {
			step: t,
			targetStepIndex: e,
			currentStepIndex: s.value
		}) : (c.value = e, l.value[e] = !0);
	}, g = ({ to: e, step: t, direction: n }, i) => {
		if (!r(u.value)) {
			i();
			return;
		}
		let a = s.value, c = (e) => {
			e === !1 ? o({ stepActive: a }) : i();
		}, l = u.value({
			direction: n,
			from: a,
			step: t,
			to: e
		});
		l && r(l.then) ? (p.value = !0, l.then(c).finally(() => {
			p.value = !1;
		})) : c(l);
	}, _ = ({ stepIndex: e, step: t, direction: n }) => {
		let r = n === "back" ? m : h;
		g({
			direction: n,
			step: f.value[e],
			to: e
		}, () => r({
			stepIndex: e,
			step: t
		}));
	};
	return {
		finish: () => {
			p.value || g({
				direction: "finish",
				step: void 0,
				to: null
			}, () => a("finish", {
				step: f.value[s.value],
				stepIndex: s.value
			}));
		},
		goOneStepBack: () => {
			s.value === 0 || p.value || _({
				stepIndex: s.value - 1,
				direction: "back"
			});
		},
		goOneStepForward: () => {
			s.value >= f.value.length - 1 || p.value || _({
				stepIndex: s.value + 1,
				direction: "forward"
			});
		},
		isStepChangeChecking: p,
		onStepClick: ({ stepIndex: e, step: t }) => {
			s.value === e || p.value || _({
				stepIndex: e,
				step: t,
				direction: e < s.value ? "back" : "forward"
			});
		}
	};
}
//#endregion
export { i as default };
