import e from "../../../../const/AKeysCode.js";
import { computed as t, toRef as n } from "vue";
import { cloneDeep as r } from "lodash-es";
//#region src/ui/ACheckbox/ACheckboxItem/compositionAPI/EventsAPI.js
function i(i, { emit: a }, { disabledElement: o = t(() => void 0), isChecked: s = t(() => !1), valueLocal: c = t(() => void 0) }) {
	let l = n(i, "dataItem"), u = n(i, "modelValue"), d = (e) => {
		if (o.value) {
			e.preventDefault(), e.stopPropagation();
			return;
		}
		let t = r(u.value) || [];
		if (s.value) {
			let e = t.indexOf(c.value);
			t.splice(e, 1);
		} else t.push(c.value);
		a("changeModelValue", {
			model: t,
			item: l.value,
			$event: e
		}), e.preventDefault(), e.stopPropagation();
	};
	return {
		onClick: d,
		onKeydown: (t) => {
			(t.key === "Enter" || t.keyCode === e.space) && (d(t), t.stopPropagation(), t.preventDefault());
		}
	};
}
//#endregion
export { i as default };
