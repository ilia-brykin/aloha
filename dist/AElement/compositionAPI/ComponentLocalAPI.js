import e from "../../ATooltip/ATooltip.js";
import { computed as t, toRef as n } from "vue";
// src/AElement/compositionAPI/ComponentLocalAPI.js
function r(r, { tagLocal: i = t(() => "") }) {
	let a = n(r, "isTitleHtml");
	return { componentLocal: t(() => a.value ? e : i.value) };
}
export { r as default };
