import { computed as e, toRef as t } from "vue";
//#region src/AScale/AScaleBowl/compositionAPI/SizesAPI.js
function n(n) {
	let r = t(n, "direction"), i = t(n, "degree"), a = t(n, "balanceWidth"), o = t(n, "balanceCircleRadius"), s = t(n, "yStandTop"), c = t(n, "bowlThreadHeight"), l = t(n, "pipesWidth"), u = t(n, "centerX"), d = t(n, "bowlWidth"), f = e(() => a.value / 2 + o.value), p = e(() => s.value + c.value - l.value / 2 - o.value + 2), m = e(() => r.value === "right" ? i.value : i.value + 180), h = e(() => a.value / 2 + d.value / 2 + o.value - 2), g = e(() => a.value / 2 - d.value / 2 + o.value - 1), _ = e(() => r.value === "left" ? u.value - h.value + f.value : u.value + g.value - f.value);
	return {
		x: e(() => (r.value, f.value * Math.cos(m.value * Math.PI / 180) + _.value)),
		y: e(() => f.value * Math.sin(m.value * Math.PI / 180) + p.value)
	};
}
//#endregion
export { n as default };
