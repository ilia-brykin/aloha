import e from "../../../directives/ASafeHtml.js";
import t from "../../../AIcon/AIcon.js";
import n from "../../compositionApi/UiCheckboxRadioItemAPI.js";
import r from "../../compositionApi/UiDisabledElementAPI.js";
import i from "../../compositionApi/UiVisibleElementWithSearchAPI.js";
import a from "./compositionAPI/CheckedAPI.js";
import o from "./compositionAPI/EventsAPI.js";
import { h as s, withDirectives as c } from "vue";
//#region src/ui/ASelect/ASelectElement/ASelectElement.js
var l = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-check-lg\" viewBox=\"0 0 16 16\">\n  <path d=\"M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z\"/>\n</svg>", u = {
	name: "ASelectElement",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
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
		isHiddenWithSearch: {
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
			required: !1
		},
		searching: {
			type: Boolean,
			required: !1
		},
		searchingElements: {
			type: Object,
			required: !0
		},
		searchTextInHtml: {
			type: Boolean,
			required: !1
		},
		showElementWennGroupFound: {
			type: Boolean,
			required: !1
		},
		slotName: {
			type: String,
			required: !1,
			default: void 0
		},
		type: {
			type: String,
			required: !0
		}
	},
	emits: ["changeModelValue"],
	setup(e, t) {
		let { idLocal: s, labelLocal: c, valueLocal: l } = n(e), { isChecked: u } = a(e, { valueLocal: l }), { disabledElement: d } = r(e), { onClick: f, onKeydown: p } = o(e, t, {
			disabledElement: d,
			isChecked: u,
			valueLocal: l
		}), { currentLabelFiltered: m, dataHideWithSearch: h, styleWithSearch: g } = i(e, {
			labelLocal: c,
			valueLocal: l
		});
		return {
			currentLabelFiltered: m,
			dataHideWithSearch: h,
			disabledElement: d,
			idLocal: s,
			isChecked: u,
			labelLocal: c,
			onClick: f,
			onKeydown: p,
			styleWithSearch: g
		};
	},
	render() {
		return s("div", {
			"aria-selected": this.isChecked,
			class: ["a_select__menu__link a_select__element_clickable", {
				a_select__menu__link_invalid: this.dataItem.__invalidEntry__,
				a_select__menu__link_selected: this.isChecked,
				a_select__menu__link_disabled: this.disabledElement
			}],
			"data-hide": this.dataHideWithSearch,
			disabled: this.disabledElement,
			role: "option",
			style: this.styleWithSearch,
			tabindex: "-1",
			onClick: this.onClick,
			onKeydown: this.onKeydown
		}, [s("span", { class: "a_select__menu__link__icon_box" }, [this.isChecked && s(t, { icon: l })]), this.slotName && this.$slots[this.slotName] ? this.$slots[this.slotName]({
			id: this.id,
			item: this.dataItem,
			itemIndex: this.itemIndex,
			label: this.labelLocal,
			labelFiltered: this.currentLabelFiltered,
			inDropdown: !0
		}) : c(s("span"), [[e, this.currentLabelFiltered]])]);
	}
};
//#endregion
export { u as default };
