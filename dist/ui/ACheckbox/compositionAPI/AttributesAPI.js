import { computed as e, toRef as t } from "vue";
//#region src/ui/ACheckbox/compositionAPI/AttributesAPI.js
function n(n, { htmlIdLocal: r = e(() => "") }) {
	let i = t(n, "label"), a = e(() => `${r.value}_group`);
	return {
		groupAriaLabelledby: e(() => {
			if (i.value) return `${r.value}_legend`;
		}),
		groupId: a
	};
}
//#endregion
export { n as default };
