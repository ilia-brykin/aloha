import e from "./AGroupButtonDropdownItem/AGroupButtonDropdownItem.js";
import t from "./compositionAPI/ActionsAPI.js";
import { getPropDefault as n } from "../plugins/AComponentsPlugin.js";
import { h as r, watch as i } from "vue";
// src/AGroupButtonDropdown/AGroupButtonDropdown.js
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
			default: () => n({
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
			default: () => n({
				componentName: "AGroupButtonDropdown",
				propName: "dropdownAttributes",
				defaultValue: {}
			})
		},
		hasDividerBeforeDropdown: {
			type: Boolean,
			required: !1,
			default: () => n({
				componentName: "AGroupButtonDropdown",
				propName: "hasDividerBeforeDropdown",
				defaultValue: !0
			})
		},
		indexFirstDropdownAction: {
			type: Number,
			required: !1,
			default: () => n({
				componentName: "AGroupButtonDropdown",
				propName: "indexFirstDropdownAction",
				defaultValue: 1
			}),
			validator: (e) => e >= -1
		},
		indexFirstDropdownActionMobile: {
			type: Number,
			required: !1,
			default: () => n({
				componentName: "AGroupButtonDropdown",
				propName: "indexFirstDropdownActionMobile",
				defaultValue: 0
			}),
			validator: (e) => e >= -1
		},
		minDropdownActions: {
			type: Number,
			required: !1,
			default: () => n({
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
	setup(e, { emit: n }) {
		let { actionsAllWithClassesFiltered: r, actionsGrouped: a, hasActionsAllFiltered: o, hasDropdownActions: s } = t(e);
		return i(o, (e) => {
			n("update:innerFlagHasActions", e);
		}, { immediate: !0 }), {
			actionsAllWithClassesFiltered: r,
			actionsGrouped: a,
			hasActionsAllFiltered: o,
			hasDropdownActions: s
		};
	},
	render() {
		if (this.hasActionsAllFiltered) return r("div", { class: "a_group_btn_dropdown" }, [...this.actionsGrouped.buttons.map((t, n) => r(e, {
			btnGroupClass: this.btnGroupClass,
			data: t,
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
export { a as default };
