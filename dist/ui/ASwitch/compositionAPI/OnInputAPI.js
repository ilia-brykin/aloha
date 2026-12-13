import { computed as e, toRef as t } from "vue";
//#region src/ui/ASwitch/compositionAPI/OnInputAPI.js
function n(n, { changeModel: r = () => {}, isModelFalse: i = e(() => !1), isModelTrue: a = e(() => !1) }) {
	let o = t(n, "defaultValue"), s = t(n, "disabled"), c = t(n, "falseValue"), l = t(n, "isThreeState"), u = t(n, "trueValue"), d = (e) => {
		if (s.value) return;
		let t;
		t = a.value ? c.value : l.value && i.value ? o.value : u.value, r({
			model: t,
			$event: e
		});
	};
	return {
		onInput: d,
		onKeydown: (e) => {
			e.key === "Enter" && (d(e), e.stopPropagation(), e.preventDefault());
		}
	};
}
//#endregion
export { n as default };
