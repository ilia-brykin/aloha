import { computed as e, toRef as t } from "vue";
import { isNil as n, isNumber as r } from "lodash-es";
//#region src/ATooltip/compositionAPI/AttributesAPI.js
var i = (e) => r(e) ? `${e}px` : e;
function a(r) {
	let a = t(r, "id"), o = t(r, "minWidth"), s = t(r, "width"), c = t(r, "maxWidth"), l = e(() => `${a.value}_title`);
	return {
		descriptionId: e(() => `${a.value}_description`),
		titleId: l,
		tooltipStyles: e(() => {
			let e = {};
			return n(o.value) || (e["min-width"] = i(o.value)), n(s.value) || (e.width = i(s.value)), n(c.value) || (e["max-width"] = i(c.value)), e;
		})
	};
}
//#endregion
export { a as default };
