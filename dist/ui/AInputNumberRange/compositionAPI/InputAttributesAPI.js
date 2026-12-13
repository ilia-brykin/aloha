import { computed as e, toRef as t } from "vue";
//#region src/ui/AInputNumberRange/compositionAPI/InputAttributesAPI.js
function n(n, { htmlIdLocal: r = e(() => ""), idMax: i = e(() => ""), idMin: a = e(() => "") }) {
	let o = t(n, "inputAttributes"), s = t(n, "inputAttributesMax"), c = t(n, "inputAttributesMin"), l = e(() => `${r.value}_label`), u = e(() => ({
		"aria-labelledby": `${l.value} ${a.value}`,
		...o.value,
		...c.value
	}));
	return {
		inputAttributesMaxLocal: e(() => ({
			"aria-labelledby": `${l.value} ${i.value}`,
			...o.value,
			...s.value
		})),
		inputAttributesMinLocal: u
	};
}
//#endregion
export { n as default };
