import e from "../../AIcon/AIcon.js";
import t from "../../ATranslation/ATranslation.js";
import n from "../../AElement/AElement.js";
import r from "../../AIcon/Icons/Close.js";
import i from "../../ADropdown/ADropdown.js";
import a from "../../ui/ASelect/ASelect.js";
import o from "../../ui/AForm/AForm.js";
import s from "../AFiltersSaveModal/AFiltersSaveModal.js";
import c from "./compositionAPI/DropdownAPI.js";
import l from "./compositionAPI/EventBusAPI.js";
import u from "./compositionAPI/FiltersHiddenAPI.js";
import d from "./compositionAPI/FiltersSaveAPI.js";
import f from "./compositionAPI/FiltersSavedDeleteAPI.js";
import p from "./compositionAPI/FormAPI.js";
import m from "./compositionAPI/IdAPI.js";
import h from "./compositionAPI/SearchAPI.js";
import { h as g, onBeforeUnmount as _ } from "vue";
//#region src/AFilters/AFiltersHorizontal/AFiltersHorizontal.js
var v = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-filter\" viewBox=\"0 0 16 16\">\n  <path d=\"M6 10.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5m-2-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m-2-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5\"/>\n</svg>", y = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-floppy2-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"M12 2h-2v3h2z\"/>\n  <path d=\"M1.5 0A1.5 1.5 0 0 0 0 1.5v13A1.5 1.5 0 0 0 1.5 16h13a1.5 1.5 0 0 0 1.5-1.5V2.914a1.5 1.5 0 0 0-.44-1.06L14.147.439A1.5 1.5 0 0 0 13.086 0zM4 6a1 1 0 0 1-1-1V1h10v4a1 1 0 0 1-1 1zM3 9h10a1 1 0 0 1 1 1v5H2v-5a1 1 0 0 1 1-1\"/>\n</svg>", b = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-plus-lg\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2\"/>\n</svg>", x = "<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 1024 1024\">\n    <path d=\"M761.37 637.327l256.642 256.642q5.988 6.844 5.988 15.399t-5.988 15.399l-93.246 93.246q-6.844 5.988-15.399 5.988t-15.399-5.988l-256.642-256.642q-101.802 66.727-223.278 66.727-171.095 0-292.572-121.477t-121.477-292.572 121.477-292.572 292.572-121.477 292.572 121.477 121.477 292.572q0 121.477-66.727 223.278zM130.887 414.049q0 116.344 82.981 199.325t200.181 82.981 199.753-82.553 82.553-199.753-82.553-199.753-199.753-82.553-200.181 82.981-82.981 199.325z\"></path>\n</svg>\n", S = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-trash\" viewBox=\"0 0 16 16\">\n  <path d=\"M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z\"/>\n  <path d=\"M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z\"/>\n</svg>", C = {
	name: "AFiltersHorizontal",
	props: {
		canSave: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		filtersGroup: {
			type: Object,
			required: !0,
			default: () => ({
				alwaysVisible: [],
				filters: []
			})
		},
		filtersKeyById: {
			type: Object,
			required: !0
		},
		filtersSaved: {
			type: Array,
			required: !0
		},
		filtersVisible: {
			type: Array,
			required: !0
		},
		id: {
			type: String,
			required: !0
		},
		mainModel: {
			type: Object,
			required: !1
		},
		showAddFilterButtonWhenEmpty: {
			type: Boolean,
			required: !1,
			default: !0
		},
		onUpdateModelFilters: {
			type: Function,
			required: !0
		},
		unappliedModel: {
			type: Object,
			required: !0
		},
		updateDataKeyByIdFromFilter: {
			type: Function,
			required: !0
		},
		updateFiltersSaved: {
			type: Function,
			required: !0
		}
	},
	emits: ["startSearch", "toggleFiltersVisible"],
	setup(e, t) {
		let { dataForForm: n } = p(e), { closeDropdown: r, dropdownRef: i, isDropdownVisible: a, openDropdown: o } = c(e), { idFilterTop: s } = m(e), { onSearch: g } = h(e, t, { closeDropdown: r }), { destroyEventBus: v, initEventBus: y, initEventName: b } = l(e, { openDropdown: o }), { addFiltersVisible: x, deleteFiltersVisible: S, filtersHidden: C, hasFiltersHiddenDefault: w } = u(e, t), { buttonSaveComponentId: T, changeModelFiltersSaved: E, closeModalSave: D, filtersSavedLocal: O, initModelFiltersSaved: k, isModalSaveVisible: A, isModelFilterSavedNew: j, modelFiltersSaved: M, openModalSave: N, selectorCloseIds: P } = d(e, { openDropdown: o }), { buttonDeleteId: F, isConfirmHidden: I, openDeleteConfirm: L, textScreenreaderButtonDeleteFiltersSaved: R, titleButtonDeleteFiltersSaved: z } = f(e, {
			changeModelFiltersSaved: E,
			idFilterTop: s,
			isModelFilterSavedNew: j,
			modelFiltersSaved: M
		});
		return b(), k(), y(), _(() => {
			v();
		}), {
			addFiltersVisible: x,
			buttonDeleteId: F,
			buttonSaveComponentId: T,
			changeModelFiltersSaved: E,
			closeDropdown: r,
			closeModalSave: D,
			dataForForm: n,
			deleteFiltersVisible: S,
			dropdownRef: i,
			filtersHidden: C,
			filtersSavedLocal: O,
			hasFiltersHiddenDefault: w,
			idFilterTop: s,
			initModelFiltersSaved: k,
			isConfirmHidden: I,
			isDropdownVisible: a,
			isModalSaveVisible: A,
			isModelFilterSavedNew: j,
			modelFiltersSaved: M,
			onSearch: g,
			openDeleteConfirm: L,
			openModalSave: N,
			selectorCloseIds: P,
			textScreenreaderButtonDeleteFiltersSaved: R,
			titleButtonDeleteFiltersSaved: z
		};
	},
	render() {
		return this.isDropdownVisible ? [g(i, {
			ref: "dropdownRef",
			buttonIconLeft: v,
			buttonText: "Filter",
			buttonClass: "a_btn a_btn_primary a_btn_small a_filter_horizontal__btn_dropdown",
			dropdownTag: "div",
			dropdownClass: "a_filter_horizontal__wrapper",
			dropdownRenderDefault: !0,
			isCloseByClickInside: !1,
			hasCaret: !1,
			inBody: !0,
			lockArrowsNavigation: !1,
			lockTabNavigation: !1,
			useEscape: !this.isModalSaveVisible && this.isConfirmHidden
		}, {
			...this.$slots,
			dropdown: () => g("div", { class: "a_filter_horizontal" }, [g("div", { class: "a_filter_horizontal__header__wrapper" }, [g("div", { class: "a_filter_horizontal__header" }, [g("div", { class: "a_filter_horizontal__header__texts" }, [g(t, {
				class: "a_filter_horizontal__header__texts__filter",
				tag: "span",
				text: "_A_FILTERS_HOR_FILTER_HEADER_"
			}), this.isModelFilterSavedNew ? g(t, {
				class: "a_filter_horizontal__header__texts__new",
				tag: "em",
				text: this.modelFiltersSaved
			}) : g("span", {}, this.modelFiltersSaved)]), this.canSave ? g(a, {
				modelValue: this.modelFiltersSaved,
				change: this.changeModelFiltersSaved,
				class: "a_filters_top__save_select",
				data: this.filtersSavedLocal,
				deselectable: !1,
				keyId: "label",
				keyLabel: "label",
				keyGroup: "group",
				label: "_A_FILTERS_SAVE_SELECT_",
				menuWidthType: "by_content",
				search: !0,
				translateData: !0,
				type: "select"
			}) : ""])]), g("div", { class: "a_filter_horizontal__body__wrapper" }, [g("div", { class: "a_filter_horizontal__body" }, [g(o, {
				idPrefix: this.idFilterTop,
				class: "a_filter_horizontal__body__form",
				classColumnDefault: "",
				classColumns: "",
				data: this.dataForForm,
				excludeRenderAttributes: this.excludeRenderAttributes,
				modelValue: this.unappliedModel,
				showErrors: !1,
				onChange: this.onUpdateModelFilters,
				onSubmit: this.onSearch
			}, {
				...this.$slots,
				groupAppend: ({ item: e }) => g(n, {
					type: "button",
					class: "a_btn a_btn_primary a_ml_2",
					title: "_A_FILTERS_TOP_CLOSE_",
					textScreenReader: "_A_FILTERS_TOP_CLOSE_",
					iconLeft: r,
					stop: !0,
					onClick: () => this.deleteFiltersVisible({ filter: e })
				}),
				formDataAppend: () => this.filtersHidden.length || this.showAddFilterButtonWhenEmpty ? g("div", { class: "a_filter_horizontal__add_filter__wrapper" }, [g(a, {
					buttonClassDefault: "a_btn a_btn_primary a_filter_horizontal__add_filter",
					change: this.addFiltersVisible,
					data: this.filtersHidden,
					hasCaret: !1,
					disabled: !this.filtersHidden.length,
					labelPosition: "top",
					keyGroup: "group",
					keyId: "id",
					keyLabel: "label",
					label: "_A_FILTERS_ADD_FILTER_",
					labelClass: "a_sr_only",
					menuWidthType: "by_content",
					sortOrderGroup: "asc",
					placement: "bottom-start",
					search: !0,
					translateData: !0,
					type: "select"
				}, { fixedPlaceholder: () => [g(t, {
					tag: "span",
					"aria-hidden": !0,
					class: "a_position_absolute_all",
					title: "_A_FILTERS_ADD_FILTER_"
				}), g(e, { icon: b })] })]) : "",
				formAppend: () => this.canSave ? g("div", { class: "a_filter_horizontal__save_actions" }, [g(n, {
					id: this.buttonSaveComponentId,
					class: "a_btn a_btn_primary",
					iconLeft: y,
					type: "button",
					text: "_A_FILTERS_SAVE_FILTER_SAVED_BTN_TEXT_",
					onClick: this.openModalSave
				}), g(n, {
					id: this.buttonDeleteId,
					"aria-disabled": this.isModelFilterSavedNew,
					class: "a_btn a_btn_secondary",
					iconLeft: S,
					text: { desktop: "_A_FILTERS_DELETE_FILTER_SAVED_BTN_TEXT_" },
					textAriaHidden: !0,
					textScreenReader: this.textScreenreaderButtonDeleteFiltersSaved,
					title: this.titleButtonDeleteFiltersSaved,
					type: "button",
					onClick: this.openDeleteConfirm
				})]) : ""
			})]), g("div", { class: "a_filter_horizontal__footer" }, [g("div", { class: "a_filter_horizontal__footer__actions" }, [g(n, {
				type: "button",
				class: "a_btn a_btn_primary a_text_nowrap a_filter_horizontal__footer__actions__btn_search",
				iconLeft: x,
				text: "_A_FILTERS_START_SEARCH_",
				disabled: this.disabled,
				onClick: this.onSearch
			}), g(n, {
				type: "button",
				class: "a_btn a_btn_secondary a_text_nowrap a_filter_horizontal__footer__actions__btn_close",
				text: "_A_FILTERS_HOR_CLOSE_DROPDOWN_",
				onClick: this.closeDropdown
			})])])])])
		}), this.isModalSaveVisible ? g(s, {
			changeModelFiltersSaved: this.changeModelFiltersSaved,
			filtersSaved: this.filtersSaved,
			isModelFilterSavedNew: this.isModelFilterSavedNew,
			modelFiltersSaved: this.modelFiltersSaved,
			selectorCloseIds: this.selectorCloseIds,
			updateFiltersSaved: this.updateFiltersSaved,
			onClose: this.closeModalSave
		}) : ""] : null;
	}
};
//#endregion
export { C as default };
