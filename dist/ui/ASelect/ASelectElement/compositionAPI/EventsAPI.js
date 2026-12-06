import { computed as e, toRef as t } from "vue";
//#region src/ui/ASelect/ASelectElement/compositionAPI/EventsAPI.js
function n(n, { emit: r }, { disabledElement: i = e(() => void 0), isChecked: a = e(() => !1), valueLocal: o = e(() => void 0) }) {
	let s = t(n, "dataItem"), c = (e) => {
		i.value || (r("changeModelValue", {
			currentValue: o.value,
			dataItem: s.value,
			$event: e,
			isSelected: a.value
		}), e.stopPropagation(), e.preventDefault());
	};
	return {
		onClick: c,
		onKeydown: (e) => {
			i.value || (e.key === "Enter" || e.key === " ") && c(e);
		}
	};
}
//#endregion
export { n as default };
