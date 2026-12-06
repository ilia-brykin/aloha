import e from "../../../../const/AKeysCode.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/ARadio/ARadioItem/compositionAPI/EventsAPI.js
function r(r, { emit: i }, { disabledElement: a = t(() => void 0), isChecked: o = t(() => !1), valueLocal: s = t(() => void 0) }) {
	let c = n(r, "dataItem"), l = (e) => {
		a.value || o.value ? (e.preventDefault(), e.stopPropagation()) : (i("changeModelValue", {
			model: s.value,
			item: c.value,
			$event: e
		}), e.preventDefault(), e.stopPropagation());
	};
	return {
		onClick: l,
		onKeydown: (t) => {
			(t.key === "Enter" || t.keyCode === e.space) && (l(t), t.stopPropagation(), t.preventDefault());
		}
	};
}
//#endregion
export { r as default };
