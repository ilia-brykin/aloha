import e from "../../AButton/AButton.js";
import t from "../../ADropdown/ADropdown.js";
import n from "../../ALink/ALink.js";
import r from "./compositionAPI/DropdownAPI.js";
import { concatTwoStringsWithSpace as i } from "../../utils/actions.js";
import { h as a } from "vue";
// src/AGroupButtonDropdown/AGroupButtonDropdownItem/AGroupButtonDropdownItem.js
var o = {
	name: "AGroupButtonDropdownItem",
	props: {
		actionsClasses: {
			type: Array,
			required: !0
		},
		actionsIds: {
			type: Array,
			required: !0
		},
		actionsDropdown: {
			type: Array,
			required: !0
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
		data: {
			type: Object,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		dropdownAttributes: {
			type: Object,
			required: !0
		},
		hasDividerBeforeDropdown: {
			type: Boolean,
			required: !0
		},
		hasDropdownActions: {
			type: Boolean,
			required: !0
		},
		isLast: {
			type: Boolean,
			required: !0
		}
	},
	setup(e) {
		let { isDropdownActionsAfterGroup: t, isDropdownActionsInGroup: n } = r(e);
		return {
			isDropdownActionsAfterGroup: t,
			isDropdownActionsInGroup: n
		};
	},
	render() {
		return [!!this.data.children.length && a("div", { class: this.btnGroupClass }, [...this.data.children.map((t) => {
			let r = t.classButton ? t.classButton : this.actionsClasses[t.actionNotDividerIndex];
			t.classExtra && (r = i({
				class1: r,
				class2: t.classExtra
			}));
			let o = t.id ? t.id : this.actionsIds[t.actionNotDividerIndex], s = this.disabled || t.disabled;
			if (t.type === "button") return a(e, {
				...t,
				id: o,
				class: r,
				classButton: void 0,
				classExtra: void 0,
				disabled: s,
				onClick: t.callback,
				callback: void 0,
				actionNotDividerIndex: void 0,
				isHidden: void 0,
				isConfirm: void 0,
				callbackLocal: void 0
			});
			if (t.type === "link") return a(n, {
				...t,
				id: o,
				classButton: void 0,
				classExtra: void 0,
				disabled: s,
				class: r,
				actionNotDividerIndex: void 0,
				isHidden: void 0,
				type: void 0,
				isConfirm: void 0,
				callbackLocal: void 0
			});
			if (t.type === "template" && t.slotName && this.$slots[t.slotName]) return this.$slots[t.slotName]({
				id: o,
				class: r,
				action: t
			});
		}), this.isDropdownActionsInGroup && a(t, {
			isHideWithoutActionAndSlot: !0,
			actions: this.actionsDropdown,
			disabled: this.disabled,
			...this.dropdownAttributes
		}, this.$slots)]), this.isDropdownActionsAfterGroup && a(t, {
			isHideWithoutActionAndSlot: !0,
			actions: this.actionsDropdown,
			disabled: this.disabled,
			...this.dropdownAttributes
		}, this.$slots)];
	}
};
export { o as default };
