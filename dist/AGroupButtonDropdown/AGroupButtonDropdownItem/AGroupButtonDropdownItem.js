import e from "../../AButton/AButton.js";
import t from "../../ALink/ALink.js";
import { concatTwoStringsWithSpace as n } from "../../utils/actions.js";
import r from "../../ADropdown/ADropdown.js";
import i from "./compositionAPI/DropdownAPI.js";
import { h as a } from "vue";
//#region src/AGroupButtonDropdown/AGroupButtonDropdownItem/AGroupButtonDropdownItem.js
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
		let { isDropdownActionsAfterGroup: t, isDropdownActionsInGroup: n } = i(e);
		return {
			isDropdownActionsAfterGroup: t,
			isDropdownActionsInGroup: n
		};
	},
	render() {
		return [!!this.data.children.length && a("div", { class: this.btnGroupClass }, [...this.data.children.map((r) => {
			let i = r.classButton ? r.classButton : this.actionsClasses[r.actionNotDividerIndex];
			r.classExtra && (i = n({
				class1: i,
				class2: r.classExtra
			}));
			let o = r.id ? r.id : this.actionsIds[r.actionNotDividerIndex], s = this.disabled || r.disabled;
			if (r.type === "button") return a(e, {
				...r,
				id: o,
				class: i,
				classButton: void 0,
				classExtra: void 0,
				disabled: s,
				onClick: r.callback,
				callback: void 0,
				actionNotDividerIndex: void 0,
				isHidden: void 0,
				isConfirm: void 0,
				callbackLocal: void 0
			});
			if (r.type === "link") return a(t, {
				...r,
				id: o,
				classButton: void 0,
				classExtra: void 0,
				disabled: s,
				class: i,
				actionNotDividerIndex: void 0,
				isHidden: void 0,
				type: void 0,
				isConfirm: void 0,
				callbackLocal: void 0
			});
			if (r.type === "template" && r.slotName && this.$slots[r.slotName]) return this.$slots[r.slotName]({
				id: o,
				class: i,
				action: r
			});
		}), this.isDropdownActionsInGroup && a(r, {
			isHideWithoutActionAndSlot: !0,
			actions: this.actionsDropdown,
			disabled: this.disabled,
			...this.dropdownAttributes
		}, this.$slots)]), this.isDropdownActionsAfterGroup && a(r, {
			isHideWithoutActionAndSlot: !0,
			actions: this.actionsDropdown,
			disabled: this.disabled,
			...this.dropdownAttributes
		}, this.$slots)];
	}
};
//#endregion
export { o as default };
