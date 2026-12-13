import { getTranslatedText as e } from "../../../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyId as t } from "../../../../const/AKeys.js";
import n from "../../compositionAPI/AValidatedJsonErrorLabelsAPI.js";
import { computed as r, toRef as i } from "vue";
//#region src/ui/AValidatedJson/AValidatedJsonItem/compositionAPI/LabelAPI.js
function a(a) {
	let o = i(a, "elementLabel"), s = i(a, "elementTemplate"), c = i(a, "hidePosition"), l = i(a, "mode"), u = i(a, "modelIndex"), d = i(a, "modelItem"), f = i(a, "parentId"), { setErrorLabel: p } = n();
	return { label: r(() => {
		let n = e({
			placeholder: s.value,
			extra: {
				elementLabel: o.value,
				...d.value
			}
		});
		c.value || (n = `${u.value + 1}. ${n}`);
		let r = l.value === "list" ? u.value : d.value[t];
		return p({
			label: n,
			id: r,
			parentId: f.value
		}), n;
	}) };
}
//#endregion
export { a as default };
