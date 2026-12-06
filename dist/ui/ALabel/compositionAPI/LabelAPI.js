import { computed as e, toRef as t } from "vue";
import { isNil as n } from "lodash-es";
//#region src/ui/ALabel/compositionAPI/LabelAPI.js
function r(r) {
	let i = t(r, "isLabelFloat"), a = t(r, "label"), o = t(r, "readonly"), s = t(r, "required"), c = e(() => !n(a.value)), l = e(() => c.value ? a.value : void 0);
	return {
		isLabel: c,
		labelLocal: l,
		textAfterLabel: e(() => s.value && c.value && !o.value ? "*" : ""),
		titleLocal: e(() => {
			if (i.value && !o.value) return l.value;
		})
	};
}
//#endregion
export { r as default };
