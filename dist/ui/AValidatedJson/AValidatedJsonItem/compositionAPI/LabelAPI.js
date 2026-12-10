import e from "../../compositionAPI/AValidatedJsonErrorLabelsAPI.js";
import { getTranslatedText as t } from "../../../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyId as n } from "../../../../const/AKeys.js";
import { computed as r, toRef as i } from "vue";
// src/ui/AValidatedJson/AValidatedJsonItem/compositionAPI/LabelAPI.js
function a(a) {
	let o = i(a, "elementLabel"), s = i(a, "elementTemplate"), c = i(a, "hidePosition"), l = i(a, "mode"), u = i(a, "modelIndex"), d = i(a, "modelItem"), f = i(a, "parentId"), { setErrorLabel: p } = e();
	return { label: r(() => {
		let e = t({
			placeholder: s.value,
			extra: {
				elementLabel: o.value,
				...d.value
			}
		});
		c.value || (e = `${u.value + 1}. ${e}`);
		let r = l.value === "list" ? u.value : d.value[n];
		return p({
			label: e,
			id: r,
			parentId: f.value
		}), e;
	}) };
}
export { a as default };
