import e from "../../../AElement/AElement.js";
import t from "./compositionAPI/CheckedAPI.js";
import n from "./compositionAPI/EventsAPI.js";
import r from "./compositionAPI/IdAPI.js";
import i from "./compositionAPI/LabelSearchAPI.js";
import { h as a } from "vue";
//#region src/ui/ACheckbox/ACheckboxLegend/ACheckboxLegend.js
var o = {
	name: "ACheckboxLegend",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		data: {
			type: Array,
			required: !1,
			default: () => []
		},
		dataKeyByKeyId: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		hasControlCheckbox: {
			type: Boolean,
			required: !1,
			default: !1
		},
		id: {
			type: String,
			required: !0
		},
		isErrors: {
			type: Boolean,
			required: !1
		},
		label: {
			type: String,
			required: !1,
			default: void 0
		},
		legendClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		labelScreenReader: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		main: {
			type: Boolean,
			required: !1
		},
		modelSearch: {
			type: String,
			required: !1,
			default: void 0
		},
		modelValue: {
			type: [
				String,
				Number,
				Boolean,
				Array
			],
			required: !1,
			default: () => []
		},
		modelValueObj: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		showSearchHighlight: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		textAfterLabel: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	emits: ["changeModelValue"],
	setup(e, a) {
		let { idGroup: o, idLocal: s } = r(e), { isCheckedAll: c, isIndeterminate: l } = t(e), { onClick: u, onKeydown: d } = n(e, a, {
			isCheckedAll: c,
			isIndeterminate: l
		}), { labelSearchHighlight: f } = i(e);
		return {
			idGroup: o,
			idLocal: s,
			isCheckedAll: c,
			isIndeterminate: l,
			labelSearchHighlight: f,
			onClick: u,
			onKeydown: d
		};
	},
	render() {
		return this.hasControlCheckbox ? a("legend", { class: [
			"a_legend",
			{ a_legend_invalid: this.isErrors },
			this.legendClass
		] }, [a("div", { class: ["a_custom_control a_custom_checkbox", { a_custom_control_invalid: this.isErrors }] }, [a("input", {
			id: this.idLocal,
			"aria-controls": this.idGroup,
			checked: this.isCheckedAll,
			class: "a_custom_control_input",
			disabled: this.disabled,
			indeterminate: this.isIndeterminate,
			type: "checkbox",
			onClick: this.onClick,
			onKeydown: this.onKeydown
		}), a(e, {
			alwaysTranslate: this.alwaysTranslate,
			class: "a_custom_control_label a_custom_control_label_width_auto",
			classDefault: "",
			for: this.idLocal,
			html: this.labelSearchHighlight,
			textScreenReader: this.labelScreenReader,
			tag: "label",
			textAfter: this.textAfterLabel,
			textClass: "a_custom_control_label__text",
			type: "text"
		})])]) : a(e, {
			id: this.idLocal,
			class: [
				"a_legend",
				{ a_legend_invalid: this.isErrors },
				this.legendClass
			],
			html: this.labelSearchHighlight,
			title: this.label,
			tag: "legend",
			textAfter: this.textAfterLabel,
			textScreenReader: this.labelScreenReader,
			type: "text"
		});
	}
};
//#endregion
export { o as default };
