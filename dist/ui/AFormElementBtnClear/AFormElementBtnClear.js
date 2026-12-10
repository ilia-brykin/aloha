import e from "../../AElement/AElement.js";
import t from "./compositionAPI/ClearAPI.js";
import n from "../../AIcon/Icons/Close.js";
import { h as r } from "vue";
// src/ui/AFormElementBtnClear/AFormElementBtnClear.js
var i = {
	name: "AFormElementBtnClear",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		class: {
			type: [String, Object],
			required: !1,
			default: "a_btn a_btn_transparent_dark a_btn_small"
		},
		icon: {
			type: String,
			required: !1,
			default: n
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		title: {
			type: String,
			required: !1,
			default: "_A_FORM_ELEMENT_REMOVE_FIELD_CONTENT_"
		},
		textScreenReader: {
			type: String,
			required: !1,
			default: "_A_FORM_ELEMENT_REMOVE_FIELD_CONTENT_"
		},
		tabindex: {
			type: Number,
			required: !1,
			default: -1
		},
		iconClass: {
			type: String,
			required: !1,
			default: "a_form_element__btn_close__icon"
		}
	},
	emits: ["clear"],
	setup(e, n) {
		let { clearLocal: r } = t(n);
		return { clearLocal: r };
	},
	render() {
		if (!this.disabled) return r(e, {
			class: ["a_form_control__actions__btn", this.class],
			disabled: this.disabled,
			iconClass: this.iconClass,
			iconLeft: this.icon,
			onClick: this.clearLocal,
			tabindex: this.tabindex,
			textScreenReader: this.textScreenReader,
			title: this.title,
			type: "button"
		});
	}
};
export { i as default };
