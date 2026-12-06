import { AKeyId as e } from "../../../../const/AKeys.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { cloneDeep as i, forEach as a, get as o, some as s } from "lodash-es";
//#region src/ui/AValidatedJson/AValidatedJsonModalCreateOrUpdate/composiitionAPI/SaveAPI.js
function c(c, { deleteErrorsLocal: l = () => {}, errorsLocal: u = n(void 0), isAnyRequiredElementEmpty: d = t(() => !1), model: f = n({}) }) {
	let p = r(c, "close"), m = r(c, "currentIndex"), h = r(c, "isCreate"), g = r(c, "keyId"), _ = r(c, "mode"), v = r(c, "modelAll"), y = r(c, "uniqueChildrenIds"), b = t(() => _.value === "json" ? g.value && !y.value.includes(g.value) ? [...y.value, g.value] : [...y.value, e] : y.value), x = t(() => {
		if (h.value) return v.value;
		let e = i(v.value);
		return e.splice(m.value, 1), e;
	}), S = (e) => {
		let t = o(f.value, e);
		return s(x.value, (n) => o(n, e) === t);
	}, C = () => {
		let e = !0, t = {};
		return b.value.length ? (a(b.value, (n) => {
			S(n) && (e = !1, t[n] = ["_A_VALIDATED_JSON_MODAL_CREATE_ERROR_ID_UNIQUE_"]);
		}), {
			errors: t,
			isValid: e
		}) : { isValid: e };
	};
	return { save: () => {
		if (d.value) return;
		l();
		let { isValid: e, errors: t } = C();
		e ? p.value({ model: f.value }) : u.value = t;
	} };
}
//#endregion
export { c as default };
