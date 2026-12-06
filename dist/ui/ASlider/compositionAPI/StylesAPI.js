import { computed as e, toRef as t } from "vue";
//#region src/ui/ASlider/compositionAPI/StylesAPI.js
function n(n, { firstValue: r = e(() => 0), getPosition: i = () => {}, secondValue: a = e(() => 0) }) {
	let o = t(n, "height"), s = t(n, "range"), c = t(n, "vertical"), l = e(() => i({ value: r.value })), u = e(() => i({ value: a.value })), d = e(() => c.value ? { height: o.value || "100%" } : {});
	return {
		barStyle: e(() => {
			let e = s.value ? `${Math.abs(u.value - l.value)}%` : `${l.value}%`, t = s.value ? `${l.value}%` : "0%";
			return c.value ? {
				height: e,
				bottom: t
			} : {
				width: e,
				left: t
			};
		}),
		firstButtonStyle: e(() => {
			let e = `${l.value}%`;
			return c.value ? { bottom: e } : { left: e };
		}),
		runwayStyle: d,
		secondButtonStyle: e(() => {
			if (!s.value) return {};
			let e = `${u.value}%`;
			return c.value ? { bottom: e } : { left: e };
		})
	};
}
//#endregion
export { n as default };
