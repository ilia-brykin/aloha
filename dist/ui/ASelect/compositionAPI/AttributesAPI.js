import { computed as e, toRef as t } from "vue";
// src/ui/ASelect/compositionAPI/AttributesAPI.js
function n(n, { htmlIdLocal: r = e(() => "") }) {
	let i = t(n, "disabled"), a = e(() => `${r.value}_container`), o = e(() => `${r.value}_list`), s = e(() => `${r.value}_listbox`);
	return {
		ariaLabelledby: e(() => `${r.value}_label`),
		containerId: a,
		idForList: o,
		idForListbox: s,
		tabindex: e(() => i.value ? void 0 : 0)
	};
}
export { n as default };
