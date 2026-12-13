import { getPropDefault as e } from "../plugins/AComponentsPlugin.js";
import t from "./AGroupButtonDropdownItem/AGroupButtonDropdownItem.js";
import n from "./compositionAPI/ActionsAPI.js";
import { h as r, watch as i } from "vue";
//#region src/AGroupButtonDropdown/AGroupButtonDropdown.js
var a = {
	name: "AGroupButtonDropdown",
	props: {
		actions: {
			type: Array,
			required: !1,
			default: () => []
		},
		actionsClasses: {
			type: Array,
			required: !1,
			default: () => e({
				componentName: "AGroupButtonDropdown",
				propName: "actionsClasses",
				defaultValue: ["a_btn a_btn_primary", "a_btn a_btn_secondary"]
			})
		},
		actionsIds: {
			type: Array,
			required: !1,
			default: () => []
		},
		btnGroupClass: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: "a_btn_group"
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		dropdownAttributes: {
			type: Object,
			required: !1,
			default: () => e({
				componentName: "AGroupButtonDropdown",
				propName: "dropdownAttributes",
				defaultValue: {}
			})
		},
		hasDividerBeforeDropdown: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "AGroupButtonDropdown",
				propName: "hasDividerBeforeDropdown",
				defaultValue: !0
			})
		},
		indexFirstDropdownAction: {
			type: Number,
			required: !1,
			default: () => e({
				componentName: "AGroupButtonDropdown",
				propName: "indexFirstDropdownAction",
				defaultValue: 1
			}),
			validator: (e) => e >= -1
		},
		indexFirstDropdownActionMobile: {
			type: Number,
			required: !1,
			default: () => e({
				componentName: "AGroupButtonDropdown",
				propName: "indexFirstDropdownActionMobile",
				defaultValue: 0
			}),
			validator: (e) => e >= -1
		},
		minDropdownActions: {
			type: Number,
			required: !1,
			default: () => e({
				componentName: "AGroupButtonDropdown",
				propName: "minDropdownActions",
				defaultValue: 2
			})
		},
		innerFlagHasActions: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:innerFlagHasActions"],
	setup(e, { emit: t }) {
		let { actionsAllWithClassesFiltered: r, actionsGrouped: a, hasActionsAllFiltered: o, hasDropdownActions: s } = n(e);
		return i(o, (e) => {
			t("update:innerFlagHasActions", e);
		}, { immediate: !0 }), {
			actionsAllWithClassesFiltered: r,
			actionsGrouped: a,
			hasActionsAllFiltered: o,
			hasDropdownActions: s
		};
	},
	render() {
		if (this.hasActionsAllFiltered) return r("div", { class: "a_group_btn_dropdown" }, [...this.actionsGrouped.buttons.map((e, n) => r(t, {
			btnGroupClass: this.btnGroupClass,
			data: e,
			disabled: this.disabled,
			actionsDropdown: this.actionsGrouped.dropdown,
			hasDropdownActions: this.hasDropdownActions,
			dropdownAttributes: this.dropdownAttributes,
			actionsClasses: this.actionsClasses,
			actionsIds: this.actionsIds,
			isLast: n === this.actionsGrouped.buttons.length - 1,
			hasDividerBeforeDropdown: this.hasDividerBeforeDropdown
		}, this.$slots))]);
	}
};
//#endregion
export { a as default };
