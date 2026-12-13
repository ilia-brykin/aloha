import e from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import t from "../../AElement/AElement.js";
import n from "./compositionAPI/ClickAPI.js";
import r from "./compositionAPI/IdAPI.js";
import i from "./compositionAPI/LabelAPI.js";
import a from "./compositionAPI/PropsTypeAPI.js";
import { h as o } from "vue";
//#region src/ui/ALabel/ALabel.js
var s = {
	name: "ALabel",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		clickLabel: {
			type: Function,
			required: !1,
			default: void 0
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		hideFor: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		hideId: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !0
		},
		idSuffix: {
			type: String,
			required: !1,
			default: "_label"
		},
		isError: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isLabelFloat: {
			type: Boolean,
			required: !1
		},
		label: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		labelClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		labelScreenReader: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		loading: {
			type: Boolean,
			required: !1
		},
		prevent: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		readonly: {
			type: Boolean,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		stop: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		tag: {
			type: String,
			required: !1,
			default: "label"
		},
		type: {
			type: String,
			required: !1
		}
	},
	setup(t) {
		let { attributesToExcludeFromRender: o } = e(t), { hideForLocal: s, hideIdLocal: c, preventLocal: l, stopLocal: u } = a(t), { forLabelLocal: d, idLabelLocal: f } = r(t, {
			hideForLocal: s,
			hideIdLocal: c
		}), { isLabel: p, labelLocal: m, textAfterLabel: h, titleLocal: g } = i(t), { onClick: _ } = n(t, {
			idLabelLocal: f,
			preventLocal: l,
			stopLocal: u
		});
		return {
			attributesToExcludeFromRender: o,
			forLabelLocal: d,
			idLabelLocal: f,
			isLabel: p,
			labelLocal: m,
			onClick: _,
			textAfterLabel: h,
			titleLocal: g
		};
	},
	render() {
		return o(t, {
			id: this.idLabelLocal,
			alwaysTranslate: this.alwaysTranslate,
			class: [
				"a_form_element_label",
				this.labelClass,
				this.isLabelFloat && !this.readonly ? "a_form_element_label_float" : "a_form_element_label_static",
				{
					a_form_element_label_error: this.isError,
					a_form_element_readonly_label: this.readonly
				}
			],
			extra: this.extra,
			for: this.forLabelLocal,
			html: this.labelLocal,
			htmlScreenReader: this.labelScreenReader,
			loading: this.loading,
			loadingAlign: "right",
			loadingClass: "a_spinner_small a_form_element_label__spinner",
			tag: this.tag,
			textAfter: this.textAfterLabel,
			textAriaHidden: !!this.labelScreenReader,
			title: this.titleLocal,
			type: "text",
			onClick: this.readonly ? void 0 : this.onClick,
			...this.attributesToExcludeFromRender
		});
	}
};
//#endregion
export { s as default };
