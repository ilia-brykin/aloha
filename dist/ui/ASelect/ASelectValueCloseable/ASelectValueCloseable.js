import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import t from "../../../ATranslation/ATranslation.js";
import n from "../../../AElement/AElement.js";
import r from "../../../AIcon/Icons/Close.js";
import i from "../../../filters/filterStripHtml.js";
import a from "./compositionAPI/CloseAPI.js";
import o from "./compositionAPI/GroupAPI.js";
import s from "./compositionAPI/LabelAPI.js";
import { h as c } from "vue";
//#region src/ui/ASelect/ASelectValueCloseable/ASelectValueCloseable.js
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
		let { currentLabel: n } = s(e), { closeModel: r } = a(e, t), { groupLabel: i } = o(e);
		return {
			closeModel: r,
			currentLabel: n,
			groupLabel: i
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
		})]), !this.hideDeleteButton && !this.disabled ? c(n, {
			class: "a_btn a_btn_link a_select__ul_closeable__item__btn",
			disabled: this.disabled,
			iconLeft: r,
			prevent: !0,
			stop: !0,
			textScreenReader: "_A_SELECT_REMOVE_{{label}}_",
			extra: { label: i(e({
				placeholder: this.currentLabel,
				extra: this.data.extra
			}) || "") },
			type: "button",
			onClick: this.closeModel
		}) : ""]);
	}
};
//#endregion
export { l as default };
