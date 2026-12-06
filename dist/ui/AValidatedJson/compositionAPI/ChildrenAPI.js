import { AKeyId as e } from "../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { cloneDeep as r, isArray as i } from "lodash-es";
//#region src/ui/AValidatedJson/compositionAPI/ChildrenAPI.js
function a(a) {
	let o = n(a, "children"), s = n(a, "keyId"), c = n(a, "mode"), l = n(a, "readonly"), u = n(a, "showReadonlyChildren"), d = t(() => ({
		id: e,
		type: "text",
		required: !0,
		label: "_A_VALIDATED_JSON_ID_LABEL_",
		helpText: "_A_VALIDATED_JSON_ID_HELP_TEXT_"
	})), f = (e) => e.reduce((e, t) => (t.readonly || (i(t.children) && t.children.length && (t.children = f(t.children)), e.push(t)), e), []);
	return { childrenFiltered: t(() => {
		if (l.value || u.value) return c.value === "json" && !s.value ? [d.value, ...o.value] : o.value;
		let e = f(r(o.value));
		return c.value === "json" && !s.value ? [d.value, ...e] : e;
	}) };
}
//#endregion
export { a as default };
