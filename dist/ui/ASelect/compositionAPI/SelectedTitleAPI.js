import { getTranslatedText as e, isPlaceholderTranslate as t } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyLabel as n } from "../../../const/AKeys.js";
import { computed as r, toRef as i } from "vue";
import { forEach as a, get as o, isFunction as s } from "lodash-es";
//#region src/ui/ASelect/compositionAPI/SelectedTitleAPI.js
function c(c, { dataKeyByKeyIdLocal: l = r(() => ({})), isModelLengthLimitExceeded: u, isModelValue: d = r(() => !1), isModeOnePerGroup: f = r(() => !1), isMultiselect: p, modelValueLength: m, modelValueMultiselectFiltered: h = r(() => []) }) {
	let g = i(c, "alwaysTranslate"), _ = i(c, "isSelectionCloseable"), v = i(c, "keyGroup"), y = i(c, "keyGroupLabelCallback"), b = i(c, "keyTitle"), x = i(c, "keyTitleCallback"), S = i(c, "modelValue"), C = i(c, "translateGroup"), w = ({ item: r, _isModeOnePerGroup: i }) => {
		if (s(x.value)) return x.value({
			item: r,
			inDropdown: !1
		}) || "";
		if (b.value) return o(r, b.value) || "";
		if (i) {
			let i = o(r, v.value);
			if (i) {
				let a = i;
				return s(y.value) && (a = y.value({
					item: r,
					inDropdown: !1,
					group: i
				})), C.value && t(a) && (a = e({
					placeholder: a,
					alwaysTranslate: g.value
				})), `${a}: ${r[n]}`;
			}
		}
		return r[n];
	}, T = r(() => {
		if (!d.value) return;
		let e = "";
		if (p.value) _.value || !u.value ? a(h.value, (t, n) => {
			let r = l.value[t] || {};
			e += `${n > 0 ? ", " : ""}${w({
				item: r,
				_isModeOnePerGroup: f.value
			})}`;
		}) : e = `${m.value} ausgewählt`;
		else {
			let t = l.value[S.value] || {};
			e = w({ item: t });
		}
		return e;
	});
	return {
		hasSelectedTitle: r(() => !!T.value),
		selectedTitle: T
	};
}
//#endregion
export { c as default };
