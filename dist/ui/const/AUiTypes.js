import { ref as e } from "vue";
//#region src/ui/const/AUiTypes.js
var t = e({
	fieldset: !0,
	group: !0
}), n = e({
	checkbox: !0,
	multiselect: !0,
	multiselectOrdered: !0,
	multiselectIcon: !0,
	multiselectStyle: !0
}), r = e({
	dateRange: !0,
	integerNonNegativeRange: !0,
	integerPositiveRange: !0,
	integerRange: !0,
	numberRange: !0
}), i = e({
	checkbox: !0,
	multiselect: !0,
	multiselectOrdered: !0,
	radio: !0,
	select: !0
}), a = e({
	select: {
		hideFor: !0,
		prevent: !0
	},
	multiselect: {
		hideFor: !0,
		prevent: !0
	},
	file: { hideId: !0 },
	numberRange: {
		hideFor: !0,
		prevent: !0
	},
	integerNonNegativeRange: {
		hideFor: !0,
		prevent: !0
	},
	integerPositiveRange: {
		hideFor: !0,
		prevent: !0
	},
	integerRange: {
		hideFor: !0,
		prevent: !0
	},
	dateRange: {
		hideFor: !0,
		prevent: !0
	}
});
//#endregion
export { t as typesContainer, a as typesLabelProps, n as typesModelArray, r as typesModelObject, i as typesWithData };
