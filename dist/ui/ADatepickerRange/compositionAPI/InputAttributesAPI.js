import { computed as e, toRef as t } from "vue";
//#region src/ui/ADatepickerRange/compositionAPI/InputAttributesAPI.js
function n(n, { htmlIdLocal: r = e(() => ""), idFrom: i = e(() => ""), idUntil: a = e(() => "") }) {
	let o = t(n, "inputAttributes"), s = t(n, "inputAttributesFrom"), c = t(n, "inputAttributesUntil"), l = e(() => `${r.value}_label`);
	return {
		inputAttributesFromLocal: e(() => ({
			"aria-labelledby": `${l.value} ${i.value}`,
			...o.value,
			...s.value
		})),
		inputAttributesUntilLocal: e(() => ({
			"aria-labelledby": `${l.value} ${a.value}`,
			...o.value,
			...c.value
		}))
	};
}
//#endregion
export { n as default };
