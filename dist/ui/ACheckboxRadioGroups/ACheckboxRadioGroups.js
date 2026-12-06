import e from "../ACheckbox/ACheckboxLegend/ACheckboxLegend.js";
import t from "./compostionAPI/ChangeModelAPI.js";
import n from "./compostionAPI/ComponentAPI.js";
import r from "./compostionAPI/DataAPI.js";
import { h as i, resolveComponent as a } from "vue";
//#region src/ui/ACheckboxRadioGroups/ACheckboxRadioGroups.js
var o = {
	name: "ACheckboxRadioGroups",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		classButtonGroupDefault: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: "a_btn a_btn_outline_primary"
		},
		dataGrouped: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		groupParentKey: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		groupsForLever: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		hasControlCheckbox: {
			type: Boolean,
			required: !1,
			default: !1
		},
		hideParentWithSearch: {
			type: Boolean,
			required: !1
		},
		id: {
			type: String,
			required: !0
		},
		isButtonGroup: {
			type: Boolean,
			required: !1
		},
		isErrors: {
			type: Boolean,
			required: !1
		},
		isHiddenWithSearch: {
			type: Boolean,
			required: !1
		},
		isWidthAuto: {
			type: Boolean,
			required: !1
		},
		keyDisabled: {
			type: String,
			required: !1,
			default: void 0
		},
		keyDisabledCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		keyTitle: {
			type: String,
			required: !1,
			default: void 0
		},
		keyTitleCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		levelIndex: {
			type: Number,
			required: !0
		},
		modelSearch: {
			type: String,
			required: !0
		},
		modelValue: {
			type: [
				String,
				Number,
				Boolean,
				Array
			],
			required: !1
		},
		modelValueObj: {
			type: Object,
			required: !1,
			default: void 0
		},
		searching: {
			type: Boolean,
			required: !1
		},
		searchingElements: {
			type: Object,
			required: !0
		},
		searchingGroups: {
			type: Object,
			required: !0
		},
		searchingGroupsWithSearchInGroup: {
			type: Object,
			required: !0
		},
		searchTextInHtml: {
			type: Boolean,
			required: !1
		},
		slotAppendName: {
			type: String,
			required: !1,
			default: void 0
		},
		slotName: {
			type: String,
			required: !1,
			default: void 0
		},
		type: {
			type: String,
			required: !0,
			validator: (e) => [
				"radio",
				"checkbox",
				"select",
				"multiselect"
			].indexOf(e) !== -1
		}
	},
	emits: ["changeModelValue"],
	setup(e, i) {
		let { onChangeModelValue: a } = t(i), { currentComponent: o, isComponentSelect: s } = n(e), { isComponentVisible: c, currentGroups: l } = r(e);
		return {
			currentComponent: o,
			currentGroups: l,
			isComponentSelect: s,
			isComponentVisible: c,
			onChangeModelValue: a
		};
	},
	render() {
		return this.isComponentVisible ? [...this.currentGroups.map((t, n) => {
			let r, o = !1, s = !1;
			if (this.searching) {
				let e = `${this.groupParentKey ? `${this.groupParentKey}_` : ""}${t.groupKey}`;
				s = this.searchingGroupsWithSearchInGroup[e], (this.isHiddenWithSearch || !this.searchingGroups[e] && !s) && (r = "display: none;", o = !0);
			}
			return t.groupKey === "_not_grouped" ? i("div", {
				class: ["a_checkbox_radio_group__data", { a_btn_group: this.isButtonGroup }],
				style: r
			}, [...this.dataGrouped[t.allGroupKeys].map((e, t) => i(this.currentComponent, {
				id: `${this.id}`,
				alwaysTranslate: this.alwaysTranslate,
				classButtonGroupDefault: this.isComponentSelect ? void 0 : this.classButtonGroupDefault,
				dataItem: e,
				disabled: this.disabled,
				isButtonGroup: this.isComponentSelect ? void 0 : this.isButtonGroup,
				isErrors: this.isComponentSelect ? void 0 : this.isErrors,
				isHiddenWithSearch: o,
				isWidthAuto: this.isComponentSelect ? void 0 : this.isWidthAuto,
				itemIndex: t,
				keyDisabled: this.keyDisabled,
				keyDisabledCallback: this.keyDisabledCallback,
				keyTitle: this.keyTitle,
				keyTitleCallback: this.keyTitleCallback,
				modelSearch: this.modelSearch,
				modelValue: this.modelValue,
				searching: this.searching,
				searchingElements: this.searchingElements,
				searchTextInHtml: this.searchTextInHtml,
				showElementWennGroupFound: s,
				slotAppendName: this.slotAppendName,
				slotName: this.slotName,
				type: this.type,
				onChangeModelValue: this.onChangeModelValue
			}, this.$slots))]) : i("fieldset", {
				class: "a_fieldset a_fieldset_with_legend",
				style: r
			}, [i(e, {
				id: `${this.id}_lev_${this.levelIndex + 1}_gr_${n}`,
				alwaysTranslate: this.alwaysTranslate,
				data: t.data,
				dataKeyByKeyId: t.dataKeyByKeyId,
				disabled: this.disabled,
				hasControlCheckbox: this.hasControlCheckbox,
				isErrors: this.isErrors,
				label: t.groupLabel,
				modelSearch: this.modelSearch,
				modelValue: this.modelValue,
				modelValueObj: this.modelValueObj,
				showSearchHighlight: s,
				onChangeModelValue: this.onChangeModelValue
			}), i("div", {
				id: `${this.id}_lev_${this.levelIndex + 1}_gr_${n}_group`,
				"aria-labelledby": `${this.id}_lev_${this.levelIndex + 1}_gr_${n}_legend`,
				role: "group"
			}, [!!(this.dataGrouped[t.allGroupKeys] || []).length && i("div", { class: ["a_checkbox_radio_group__data", { a_btn_group: this.isButtonGroup }] }, [...(this.dataGrouped[t.allGroupKeys] || []).map((e, t) => i(this.currentComponent, {
				id: `${this.id}_gr_${n}`,
				alwaysTranslate: this.alwaysTranslate,
				classButtonGroupDefault: this.isComponentSelect ? void 0 : this.classButtonGroupDefault,
				dataItem: e,
				disabled: this.disabled,
				isButtonGroup: this.isComponentSelect ? void 0 : this.isButtonGroup,
				isErrors: this.isComponentSelect ? void 0 : this.isErrors,
				isHiddenWithSearch: o,
				isWidthAuto: this.isComponentSelect ? void 0 : this.isWidthAuto,
				itemIndex: t,
				keyDisabled: this.keyDisabled,
				keyDisabledCallback: this.keyDisabledCallback,
				keyTitle: this.keyTitle,
				keyTitleCallback: this.keyTitleCallback,
				modelSearch: this.modelSearch,
				modelValue: this.modelValue,
				searching: this.searching,
				searchingElements: this.searchingElements,
				searchTextInHtml: this.searchTextInHtml,
				showElementWennGroupFound: s,
				slotAppendName: this.slotAppendName,
				slotName: this.slotName,
				type: this.type,
				onChangeModelValue: this.onChangeModelValue
			}, this.$slots))]), i(a("ACheckboxRadioGroups"), {
				id: `${this.id}_lev_${this.levelIndex + 1}_gr_${n}`,
				alwaysTranslate: this.alwaysTranslate,
				classButtonGroupDefault: this.classButtonGroupDefault,
				dataGrouped: this.dataGrouped,
				disabled: this.disabled,
				groupParentKey: t.groupKey,
				groupsForLever: this.groupsForLever,
				hasControlCheckbox: this.hasControlCheckbox,
				isButtonGroup: this.isButtonGroup,
				isErrors: this.isErrors,
				isHiddenWithSearch: o,
				isWidthAuto: this.isWidthAuto,
				keyDisabled: this.keyDisabled,
				keyDisabledCallback: this.keyDisabledCallback,
				keyTitle: this.keyTitle,
				keyTitleCallback: this.keyTitleCallback,
				levelIndex: this.levelIndex + 1,
				modelSearch: this.modelSearch,
				modelValue: this.modelValue,
				modelValueObj: this.modelValueObj,
				searching: this.searching,
				searchingElements: this.searchingElements,
				searchingGroups: this.searchingGroups,
				searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
				searchTextInHtml: this.searchTextInHtml,
				slotName: this.slotName,
				slotAppendName: this.slotAppendName,
				type: this.type,
				onChangeModelValue: this.onChangeModelValue
			}, this.$slots)])]);
		})] : null;
	}
};
//#endregion
export { o as default };
