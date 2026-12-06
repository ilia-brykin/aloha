import { computed as e, toRef as t } from "vue";
//#region src/AScale/AScaleBalance/compositionAPI/SizesAPI.js
function n(n) {
	let r = t(n, "yStandTop"), i = t(n, "pipesWidth"), a = t(n, "centerX"), o = t(n, "balanceWidth"), s = t(n, "balanceCircleRadius"), c = t(n, "balanceTopHeight"), l = t(n, "degree"), u = e(() => r.value - s.value - i.value / 2), d = e(() => o.value / 2), f = e(() => a.value - d.value - s.value), p = e(() => a.value + s.value), m = e(() => r.value - s.value), h = e(() => a.value - i.value / 2), g = e(() => m.value - s.value - c.value);
	return {
		transformRotate: e(() => `rotate(${l.value}, ${a.value}, ${m.value})`),
		widthBalancePipe: d,
		xBalanceLeft: f,
		xBalanceRight: p,
		xBalanceTopHeight: h,
		yBalance: u,
		yBalanceCenter: m,
		yBalanceTopHeight: g
	};
}
//#endregion
export { n as default };
