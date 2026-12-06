import { AKeyId as e } from "../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { isArray as r, isNil as i } from "lodash-es";
//#region src/ui/ASelect/compositionAPI/SelectedFirstAPI.js
function a(a, { data: o = t(() => []), dataExtra: s = t(() => []), exclusiveOption: c = t(() => void 0) }) {
	let l = n(a, "modelValue"), u = n(a, "showSelectedFirst"), d = n(a, "type"), f = t(() => !u.value || i(l.value) ? [] : d.value === "multiselect" ? r(l.value) ? [...new Set(l.value)] : [] : [l.value]), p = t(() => new Set(f.value)), m = t(() => {
		let t = /* @__PURE__ */ new Set();
		return [
			c.value,
			...s.value,
			...o.value
		].filter((n) => !n || !p.value.has(n._a_id) || t.has(n._a_id) ? !1 : (t.add(n[e]), !0));
	}), h = (t) => !u.value || !p.value.size ? t : t.filter((t) => !p.value.has(t[e])), g = t(() => h(o.value));
	return {
		dataExtraWithoutSelected: t(() => h(s.value)),
		dataSelected: m,
		dataWithoutSelected: g,
		exclusiveOptionWithoutSelected: t(() => {
			if (!c.value || !p.value.has(c.value._a_id)) return c.value;
		})
	};
}
//#endregion
export { a as default };
