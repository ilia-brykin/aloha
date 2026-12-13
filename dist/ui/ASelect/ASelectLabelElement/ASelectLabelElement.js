import e from "../../../directives/ASafeHtml.js";
import { getTranslatedText as t } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyLabel as n } from "../../../const/AKeys.js";
import { computed as r, h as i, toRef as a, withDirectives as o } from "vue";
//#region src/ui/ASelect/ASelectLabelElement/ASelectLabelElement.js
var s = {
	name: "ASelectLabelElement",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		data: {
			type: Object,
			required: !0
		},
		labelNotFound: {
			type: String,
			required: !1,
			default: void 0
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
		tag: {
			type: String,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let i = a(e, "data"), o = a(e, "labelNotFound"), s = a(e, "showNotFound");
		return { currentLabel: r(() => "_a_label" in i.value ? i.value[n] : s.value ? t({ placeholder: o.value }) : "") };
	},
	render() {
		return i(this.tag, { class: { a_select__label_invalid: this.data.__invalidEntry__ } }, [this.slotName && this.$slots[this.slotName] ? this.$slots[this.slotName]({
			item: this.data,
			label: this.currentLabel,
			inDropdown: !1
		}) : o(i("span"), [[e, this.currentLabel]])]);
	}
};
//#endregion
export { s as default };
