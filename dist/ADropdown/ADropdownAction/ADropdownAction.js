import e from "../../AButton/AButton.js";
import t from "../../ALink/ALink.js";
import n from "./compositionAPI/AttributesAPI.js";
import { h as r } from "vue";
//#region src/ADropdown/ADropdownAction/ADropdownAction.js
var i = {
	name: "ADropdownAction",
	props: {
		action: {
			type: Object,
			required: !0
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		isMenu: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let { attributesAction: t } = n(e);
		return { attributesAction: t };
	},
	render() {
		let n = this.isMenu ? {
			role: "menuitem",
			tabindex: "-1"
		} : {}, i = this.isMenu ? "none" : void 0;
		return this.action.type === "button" ? r("li", {
			class: this.action.liClass,
			role: i
		}, [r(e, {
			...this.attributesAction,
			...n,
			alwaysTranslate: this.alwaysTranslate,
			isHidden: void 0,
			callback: void 0,
			classButton: void 0,
			classExtra: void 0,
			isConfirm: void 0,
			callbackLocal: void 0,
			onClick: this.action.callback
		})]) : this.action.type === "divider" ? r("li", {
			"aria-hidden": this.isMenu ? void 0 : "true",
			class: ["a_dropdown__divider", this.action.liClass],
			role: this.isMenu ? "separator" : void 0
		}) : this.action.type === "link" ? r("li", {
			class: this.action.liClass,
			role: i
		}, [r(t, {
			...this.attributesAction,
			...n,
			alwaysTranslate: this.alwaysTranslate,
			classButton: void 0,
			classExtra: void 0,
			isHidden: void 0,
			isConfirm: void 0,
			callbackLocal: void 0
		})]) : this.action.type === "template" && this.action.slotName && this.$slots[this.action.slotName] ? this.$slots[this.action.slotName]({ action: this.action }) : null;
	}
};
//#endregion
export { i as default };
