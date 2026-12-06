import e from "../../../directives/ASafeHtml.js";
import t from "../../../AElement/AElement.js";
import n from "./compositionAPI/ButtonGroupAPI.js";
import r from "./compositionAPI/CheckedAPI.js";
import i from "./compositionAPI/EventsAPI.js";
import a from "../../compositionApi/UiCheckboxRadioItemAPI.js";
import o from "../../compositionApi/UiDisabledElementAPI.js";
import s from "../../compositionApi/UiTitleElementAPI.js";
import c from "../../compositionApi/UiVisibleElementWithSearchAPI.js";
import { h as l, withDirectives as u } from "vue";
//#region src/ui/ACheckbox/ACheckboxItem/ACheckboxItem.js
var d = {
	name: "ACheckboxItem",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		classButtonGroupDefault: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		dataItem: {
			type: Object,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		id: {
			type: String,
			required: !0
		},
		idSuffix: {
			type: String,
			required: !1,
			default: void 0
		},
		isButtonGroup: {
			type: Boolean,
			required: !1
		},
		isErrors: {
			type: Boolean,
			required: !1
		},
		isHiddenWithSearch: {
			type: Boolean,
			required: !1
		},
		isWidthAuto: {
			type: Boolean,
			required: !1
		},
		itemIndex: {
			type: Number,
			required: !0
		},
		keyDisabled: {
			type: String,
			required: !1,
			default: void 0
		},
		keyDisabledCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		keyTitle: {
			type: String,
			required: !1,
			default: void 0
		},
		keyTitleCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		modelSearch: {
			type: String,
			required: !1,
			default: ""
		},
		modelValue: {
			type: Array,
			required: !1
		},
		readonly: {
			type: Boolean,
			required: !1
		},
		readonlyValueParentClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		searching: {
			type: Boolean,
			required: !1
		},
		searchingElements: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		searchTextInHtml: {
			type: Boolean,
			required: !1
		},
		showElementWennGroupFound: {
			type: Boolean,
			required: !1
		},
		slotAppendName: {
			type: String,
			required: !1,
			default: void 0
		},
		slotName: {
			type: String,
			required: !1,
			default: void 0
		},
		type: {
			type: String,
			required: !1
		}
	},
	emits: ["changeModelValue"],
	setup(e, t) {
		let { idLocal: l, labelLocal: u, valueLocal: d } = a(e), { classButton: f } = n(e), { isChecked: p } = r(e, { valueLocal: d }), { disabledElement: m } = o(e), { onClick: h, onKeydown: g } = i(e, t, {
			isChecked: p,
			valueLocal: d
		}), { currentLabelFiltered: _, styleWithSearch: v } = c(e, {
			labelLocal: u,
			valueLocal: d
		}), { titleLocal: y } = s(e);
		return {
			classButton: f,
			currentLabelFiltered: _,
			disabledElement: m,
			idLocal: l,
			isChecked: p,
			labelLocal: u,
			onClick: h,
			onKeydown: g,
			styleWithSearch: v,
			titleLocal: y,
			valueLocal: d
		};
	},
	render() {
		return this.readonly ? l(t, {
			class: this.readonlyValueParentClass,
			alwaysTranslate: this.alwaysTranslate,
			classDefault: "",
			extra: {
				label: this.labelLocal,
				labelFiltered: this.currentLabelFiltered
			},
			tag: "li",
			title: this.titleLocal,
			type: "text"
		}, () => [this.slotName && this.$slots[this.slotName] ? this.$slots[this.slotName]({
			id: this.id,
			item: this.dataItem,
			itemIndex: this.itemIndex,
			label: this.labelLocal,
			labelFiltered: this.currentLabelFiltered
		}) : this.labelLocal && u(l("span", { class: "a_custom_control_label__text" }), [[e, this.currentLabelFiltered]])]) : this.isButtonGroup ? [l("input", {
			id: this.idLocal,
			checked: this.isChecked,
			class: "a_btn_check",
			disabled: this.disabledElement,
			name: this.id,
			style: this.styleWithSearch,
			type: "checkbox",
			value: this.valueLocal,
			onClick: this.onClick,
			onKeydown: this.onKeydown
		}), l(t, {
			alwaysTranslate: this.alwaysTranslate,
			class: this.classButton,
			classDefault: "",
			extra: {
				label: this.labelLocal,
				labelFiltered: this.currentLabelFiltered
			},
			for: this.idLocal,
			tag: "label",
			title: this.titleLocal,
			type: "button"
		}, () => [this.slotName && this.$slots[this.slotName] ? this.$slots[this.slotName]({
			id: this.id,
			item: this.dataItem,
			itemIndex: this.itemIndex,
			label: this.labelLocal,
			labelFiltered: this.currentLabelFiltered
		}) : this.labelLocal && u(l("span", {}), [[e, this.currentLabelFiltered]])])] : [l("div", {
			class: ["a_custom_control a_custom_checkbox", {
				a_custom_control_invalid: this.isErrors,
				a_custom_control_invalid_entry: this.dataItem.__invalidEntry__
			}],
			style: this.styleWithSearch
		}, [l("input", {
			id: this.idLocal,
			checked: this.isChecked,
			class: "a_custom_control_input",
			disabled: this.disabledElement,
			name: this.id,
			type: "checkbox",
			value: this.valueLocal,
			onClick: this.onClick,
			onKeydown: this.onKeydown
		}), l(t, {
			alwaysTranslate: this.alwaysTranslate,
			class: {
				a_custom_control_label: !0,
				a_custom_control_label_width_auto: this.isWidthAuto,
				a_custom_control_label_invalid_entry: this.dataItem.__invalidEntry__
			},
			classDefault: "",
			extra: {
				label: this.labelLocal,
				labelFiltered: this.currentLabelFiltered
			},
			for: this.idLocal,
			tag: "label",
			title: this.titleLocal,
			type: "button"
		}, () => [this.slotName && this.$slots[this.slotName] ? this.$slots[this.slotName]({
			id: this.id,
			item: this.dataItem,
			itemIndex: this.itemIndex,
			label: this.labelLocal,
			labelFiltered: this.currentLabelFiltered
		}) : this.labelLocal && u(l("span", { class: "a_custom_control_label__text" }), [[e, this.currentLabelFiltered]])])]), this.slotAppendName && this.$slots[this.slotAppendName] ? this.$slots[this.slotAppendName]({
			id: this.id,
			item: this.dataItem,
			itemIndex: this.itemIndex,
			isChecked: this.isChecked,
			label: this.labelLocal,
			labelFiltered: this.currentLabelFiltered
		}) : ""];
	}
};
//#endregion
export { d as default };
