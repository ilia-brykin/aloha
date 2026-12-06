import { extractTextFromHtml as e } from "../../../utils/utils.js";
import { getTranslatedText as t } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyId as n, AKeyLabel as r, AKeyLabelSearch as i } from "../../../const/AKeys.js";
import { computed as a, toRef as o } from "vue";
import { keyBy as s } from "lodash-es";
//#region src/ui/ASelect/compositionAPI/ExclusiveOptionsAPI.js
function c(c) {
	let l = o(c, "exclusiveOptionLabel"), u = o(c, "exclusiveOptionValue"), d = o(c, "extra"), f = o(c, "isExclusiveOptionEnabled"), p = o(c, "searchTextInHtml"), m = a(() => {
		if (f.value) {
			let a = t({
				placeholder: l.value,
				extra: d.value
			}), o = {
				[n]: u.value,
				[r]: a
			};
			return p.value && (o[i] = e(a)), o;
		}
	});
	return {
		exclusiveOption: m,
		exclusiveDataKeyByKeyIdLocal: a(() => s([m.value], n))
	};
}
//#endregion
export { c as default };
