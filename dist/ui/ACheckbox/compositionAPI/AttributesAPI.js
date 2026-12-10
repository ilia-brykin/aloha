import { computed as e, toRef as t } from "vue";
// src/ui/ACheckbox/compositionAPI/AttributesAPI.js
function n(n, { htmlIdLocal: r = e(() => "") }) {
	let i = t(n, "label"), a = e(() => `${r.value}_group`);
	return {
		groupAriaLabelledby: e(() => {
			if (i.value) return `${r.value}_legend`;
		}),
		groupId: a
	};
}
export { n as default };
