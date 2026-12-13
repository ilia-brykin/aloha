import e from "../../../directives/ASafeHtml.js";
import t from "../../../AIcon/AIcon.js";
import n from "../../../ATranslation/ATranslation.js";
import r from "../../compositionApi/UiCheckboxRadioItemAPI.js";
import i from "../../compositionApi/UiDisabledElementAPI.js";
import a from "../../compositionApi/UiVisibleElementWithSearchAPI.js";
import o from "./compositionAPI/CheckedAPI.js";
import s from "./compositionAPI/EventsAPI.js";
import { h as c, withDirectives as l } from "vue";
//#region src/ui/ASelect/ASelectElement/ASelectElement.js
var u = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-check-lg\" viewBox=\"0 0 16 16\">\n  <path d=\"M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z\"/>\n</svg>", d = {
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
		},
		virtualGroupLabels: {
			type: Array,
			required: !1,
			default: void 0
		},
		virtualIndex: {
			type: Number,
			required: !1,
			default: void 0
		},
		virtualItemSize: {
			type: Number,
			required: !1,
			default: void 0
		},
		virtualItemsCount: {
			type: Number,
			required: !1,
			default: void 0
		},
		virtualPosinset: {
			type: Number,
			required: !1,
			default: void 0
		},
		virtualStyle: {
			type: Object,
			required: !1,
			default: void 0
		}
	},
	emits: ["changeModelValue"],
	setup(e, t) {
		let { idLocal: n, labelLocal: c, valueLocal: l } = r(e), { isChecked: u } = o(e, { valueLocal: l }), { disabledElement: d } = i(e), { onClick: f, onKeydown: p } = s(e, t, {
			disabledElement: d,
			isChecked: u,
			valueLocal: l
		}), { currentLabelFiltered: m, dataHideWithSearch: h, styleWithSearch: g } = a(e, {
			labelLocal: c,
			valueLocal: l
		});
		return {
			currentLabelFiltered: m,
			dataHideWithSearch: h,
			disabledElement: d,
			idLocal: n,
			isChecked: u,
			labelLocal: c,
			onClick: f,
			onKeydown: p,
			styleWithSearch: g
		};
	},
	render() {
		return c("div", {
			"aria-selected": this.isChecked,
			"aria-posinset": this.virtualIndex === void 0 ? void 0 : (this.virtualPosinset ?? this.virtualIndex) + 1,
			"aria-setsize": this.virtualIndex === void 0 ? void 0 : this.virtualItemsCount,
			"data-virtual-index": this.virtualIndex,
			class: ["a_select__menu__link a_select__element_clickable", {
				a_select__menu__link_virtual: this.virtualIndex !== void 0,
				a_select__menu__link_invalid: this.dataItem.__invalidEntry__,
				a_select__menu__link_selected: this.isChecked,
				a_select__menu__link_disabled: this.disabledElement
			}],
			"data-hide": this.dataHideWithSearch,
			disabled: this.disabledElement,
			role: "option",
			style: this.virtualIndex === void 0 ? this.styleWithSearch : {
				height: `${this.virtualItemSize}px`,
				...this.virtualStyle
			},
			tabindex: "-1",
			onClick: this.onClick,
			onKeydown: this.onKeydown
		}, [
			c("span", { class: "a_select__menu__link__icon_box" }, [this.isChecked && c(t, { icon: u })]),
			this.slotName && this.$slots[this.slotName] ? this.$slots[this.slotName]({
				id: this.id,
				item: this.dataItem,
				itemIndex: this.itemIndex,
				label: this.labelLocal,
				labelFiltered: this.currentLabelFiltered,
				inDropdown: !0
			}) : l(c("span"), [[e, this.currentLabelFiltered]]),
			!!this.virtualGroupLabels?.length && c(n, {
				class: "a_sr_only",
				tag: "span",
				html: `, ${this.virtualGroupLabels.join(", ")}`,
				alwaysTranslate: !1
			})
		]);
	}
};
//#endregion
export { d as default };
