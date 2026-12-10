import e from "../../../AElement/AElement.js";
import t from "../../../ATranslation/ATranslation.js";
import n from "./compositionAPI/CloseAPI.js";
import r from "./compositionAPI/GroupAPI.js";
import i from "./compositionAPI/LabelAPI.js";
import { getTranslatedText as a } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import o from "../../../AIcon/Icons/Close.js";
import s from "../../../filters/filterStripHtml.js";
import { h as c } from "vue";
// src/ui/ASelect/ASelectValueCloseable/ASelectValueCloseable.js
var l = {
	name: "ASelectValueCloseable",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		data: {
			type: Object,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		hideDeleteButton: {
			type: Boolean,
			required: !1,
			default: !1
		},
		keyGroup: {
			type: [
				String,
				Number,
				Array
			],
			required: !1,
			default: void 0
		},
		keyGroupLabelCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		labelNotFound: {
			type: String,
			required: !1,
			default: void 0
		},
		mode: {
			type: String,
			default: "default",
			validator: (e) => ["default", "one_per_group"].includes(e)
		},
		showNotFound: {
			type: Boolean,
			required: !1,
			default: !1
		},
		slotName: {
			type: String,
			required: !1,
			default: void 0
		},
		translateGroup: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: ["changeModelValue"],
	setup(e, t) {
		let { currentLabel: a } = i(e), { closeModel: o } = n(e, t), { groupLabel: s } = r(e);
		return {
			closeModel: o,
			currentLabel: a,
			groupLabel: s
		};
	},
	render() {
		return c("li", { class: ["a_select__ul_closeable__item", { a_select__ul_closeable__item_invalid: this.data.__invalidEntry__ }] }, [this.slotName && this.$slots[this.slotName] ? this.$slots[this.slotName]({
			item: this.data,
			label: this.currentLabel,
			inDropdown: !1
		}) : c("span", [this.groupLabel ? c(t, {
			alwaysTranslate: this.alwaysTranslate,
			tag: "span",
			html: this.groupLabel,
			extra: this.data.extra,
			textAfter: ":&nbsp;"
		}) : "", c(t, {
			alwaysTranslate: this.alwaysTranslate,
			tag: "span",
			html: this.currentLabel,
			extra: this.data.extra
		})]), !this.hideDeleteButton && !this.disabled ? c(e, {
			class: "a_btn a_btn_link a_select__ul_closeable__item__btn",
			disabled: this.disabled,
			iconLeft: o,
			prevent: !0,
			stop: !0,
			textScreenReader: "_A_SELECT_REMOVE_{{label}}_",
			extra: { label: s(a({
				placeholder: this.currentLabel,
				extra: this.data.extra
			}) || "") },
			type: "button",
			onClick: this.closeModel
		}) : ""]);
	}
};
export { l as default };
