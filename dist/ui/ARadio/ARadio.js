import e from "../ACheckboxRadioGroups/ACheckboxRadioGroups.js";
import t from "../../ACloak/ACloak.js";
import n from "../../AElement/AElement.js";
import r from "../AErrorsText/AErrorsText.js";
import i from "../AFormHelpText/AFormHelpText.js";
import a from "../AFormLabelDescription/AFormLabelDescription.js";
import o from "../AFormReadonly/AFormReadonly.js";
import s from "../AInput/AInput.js";
import c from "./ARadioItem/ARadioItem.js";
import l from "../../ATranslation/ATranslation.js";
import u from "../ACheckbox/compositionAPI/AttributesAPI.js";
import d from "./compositionAPI/ChangeAPI.js";
import f from "./compositionAPI/ReadonlyAPI.js";
import p from "../compositionApi/UIDataGroupAPI.js";
import m from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import h from "../compositionApi/UiAPI.js";
import g from "../compositionApi/UiCollapseAPI.js";
import _ from "../compositionApi/UiDataFromServerAPI.js";
import ee from "../compositionApi/UiDataSortAPI.js";
import te from "../compositionApi/UiDataWatchEmitAPI.js";
import v from "../compositionApi/UiDataWithKeyIdAndLabelAPI.js";
import y from "../compositionApi/UiLoadingAPI.js";
import b from "../compositionApi/UiSearchAPI.js";
import x from "../compositionApi/UiStyleHideAPI.js";
import S from "../compositionApi/UiTextAfterLabelAPI.js";
import { AKeyId as C } from "../../const/AKeys.js";
import { getPropDefault as w } from "../../plugins/AComponentsPlugin.js";
import { mergeSkeleton as T } from "../../ASkeleton/utils/renderSkeleton.js";
import { computed as E, h as D, watch as ne } from "vue";
import { uniqueId as O } from "lodash-es";
// src/ui/ARadio/ARadio.js
var k = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-search\" viewBox=\"0 0 16 16\">\n  <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>\n</svg>", A = {
	name: "ARadio",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		apiSaveId: {
			type: String,
			required: !1,
			default: void 0
		},
		attributesFieldset: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		classButtonGroupDefault: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: "a_btn a_btn_outline_primary"
		},
		classDataParent: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		classFieldset: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		collapsible: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		data: {
			type: Array,
			required: !1,
			default: void 0
		},
		dataExtra: {
			type: Array,
			required: !1,
			default: () => []
		},
		mergeData: {
			type: Boolean,
			required: !1,
			default: !1
		},
		dependencies: {
			type: [Array, Object],
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		errors: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		errorsClass: {
			type: [String, Object],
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
		hasBorder: {
			type: Boolean,
			required: !1,
			default: !0
		},
		hideHelpTextWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		helpText: {
			type: String,
			required: !1,
			default: void 0
		},
		htmlId: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => O("a_radio_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		inline: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isButtonGroup: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isCollapsed: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isDataSimpleArray: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isHide: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isModelArray: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isWidthAuto: {
			type: Boolean,
			required: !1,
			default: void 0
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
		keyId: {
			type: String,
			required: !1,
			default: "value"
		},
		keyLabel: {
			type: String,
			required: !1,
			default: "label"
		},
		keyLabelCallback: {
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
		hideLabelDescriptionWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		labelDescription: {
			type: String,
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
			required: !1,
			default: void 0
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelUndefined: {
			type: [
				String,
				Number,
				Object,
				Array,
				Boolean
			],
			required: !1,
			default: null
		},
		modelValue: {
			type: [
				String,
				Number,
				Boolean,
				Array
			],
			required: !1,
			default: void 0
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
		readonlyDefault: {
			type: String,
			required: !1,
			default: ""
		},
		required: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		search: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		searchApi: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		searchApiKey: {
			type: String,
			required: !1,
			default: void 0
		},
		searchInGroup: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		searchOutside: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		searchTextInHtml: {
			type: Boolean,
			required: !1
		},
		searchTimeout: {
			type: Number,
			required: !1,
			default: 0,
			validator: (e) => e >= 0
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => w({
				componentName: "ARadio",
				propName: "skeleton",
				defaultValue: !1
			})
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
		sortOrder: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		sortOrderGroup: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		texts: {
			type: Object,
			required: !1,
			default: () => ({
				collapseClose: "_A_FIELDSET_COLLAPSE_CLOSE_",
				collapseOpen: "_A_FIELDSET_COLLAPSE_OPEN_",
				notElementsWithSearch: "_A_RADIO_HAS_NOT_ELEMENTS_WITH_SEARCH_",
				search: "_A_RADIO_SEARCH_"
			})
		},
		translateData: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		translateGroup: {
			type: Boolean,
			required: !1,
			default: !1
		},
		url: {
			type: String,
			required: !1,
			default: void 0
		},
		urlRetrieve: {
			type: String,
			required: !1,
			default: void 0
		},
		urlParams: {
			type: Object,
			required: !1,
			default: void 0
		},
		urlRetrieveParams: {
			type: Object,
			required: !1,
			default: void 0
		},
		urlTemplateData: {
			type: Object,
			required: !1,
			default: void 0
		}
	},
	emits: [
		"focusin",
		"focusout",
		"onSearchOutside",
		"toggleCollapse",
		"update:modelValue",
		"updateData"
	],
	setup(e, t) {
		let { attributesToExcludeFromRender: n } = m(e), { componentStyleHide: r } = x(e), { ariaDescribedbyLocal: i, changeModel: a, errorsId: o, helpTextId: s, htmlIdLocal: c, isErrors: l, labelDescriptionId: C, onFocusin: w, onFocusout: T, rootRef: D } = h(e, t), { textAfterLabel: O } = S(e), { dataFromRetrieve: k, dataFromServer: A, dataExtraLocal: j, dataKeyByKeyIdLocal: M, dataLocal: N, hasDataExtra: P } = v(e), { loadDataFromServer: F, loadDataFromServerForRetrieve: I, loadDataFromServerForSearchAPI: L, loadingDataFromServer: R, loadingSearchApi: z, onSearchInApi: B, searchApiLocal: V, updateUrlPropsComputed: H, urlPropsComputed: U } = _(e, {
			changeModel: a,
			dataExtraLocal: j,
			dataFromRetrieve: k,
			dataFromServer: A
		}), { loadingLocal: W } = y(e, { loadingDataFromServer: R });
		te(t, {
			dataKeyByKeyIdLocal: M,
			dataLocal: N
		});
		let { dataSort: G } = ee(e, { data: N }), { dataGrouped: K, groupsForLever: q, hasKeyGroup: J, keyGroupArray: Y } = p(e, { data: G }), { dataGrouped: X, groupsForLever: Z } = p(e, { data: j }), Q = E(() => G.value.filter((e) => !e.__invalidEntry__)), re = E(() => G.value.filter((e) => e.__invalidEntry__)), { dataGrouped: ie, groupsForLever: ae } = p(e, { data: Q }), { hasNotElementsExtraWithSearch: oe, hasNotElementsWithSearch: se, idForButtonSearchOutside: ce, modelSearch: le, modelSearchLowerCase: ue, modelSearchOutside: de, onSearchOutside: fe, searching: pe, searchingElements: me, searchingElementsExtra: he, searchingGroups: ge, searchingGroupsWithSearchInGroup: _e, searchOutsideOrApi: ve, searchOutsideRef: ye, updateModelSearch: be, updateModelSearchOutside: $ } = b(e, t, {
			data: G,
			dataExtra: j,
			groupsForLever: q,
			groupsForLeverExtra: Z,
			htmlIdLocal: c,
			hasKeyGroup: J,
			keyGroupArray: Y,
			searchApiLocal: V,
			onSearchInApi: B
		}), { onChangeModelValue: xe } = d(e, {
			changeModel: a,
			dataKeyByKeyIdLocal: M
		}), { iconCollapse: Se, initIsCollapsedLocal: Ce, isCollapsedLocal: we, titleCollapse: Te, toggleCollapse: Ee } = g(e, t), { groupId: De } = u(e, { htmlIdLocal: c }), { modelValueItemReadonly: Oe } = f(e, { dataKeyByKeyIdLocal: M });
		return ne(U, H), Ce(), F(), L(), (!e.url || e.searchApi) && I(), {
			ariaDescribedbyLocal: i,
			attributesToExcludeFromRender: n,
			componentStyleHide: r,
			dataExtraLocal: j,
			dataExtraGrouped: X,
			dataGrouped: K,
			dataGroupedValid: ie,
			dataSort: G,
			errorsId: o,
			groupId: De,
			groupsForLever: q,
			groupsForLeverExtra: Z,
			groupsForLeverValid: ae,
			hasDataExtra: P,
			hasKeyGroup: J,
			hasNotElementsExtraWithSearch: oe,
			hasNotElementsWithSearch: se,
			helpTextId: s,
			htmlIdLocal: c,
			iconCollapse: Se,
			idForButtonSearchOutside: ce,
			invalidDataSort: re,
			isCollapsedLocal: we,
			isErrors: l,
			labelDescriptionId: C,
			loadingLocal: W,
			loadingSearchApi: z,
			modelSearch: le,
			modelSearchLowerCase: ue,
			modelSearchOutside: de,
			modelValueItemReadonly: Oe,
			onChangeModelValue: xe,
			onFocusin: w,
			onFocusout: T,
			onSearchOutside: fe,
			rootRef: D,
			searching: pe,
			searchingElements: me,
			searchingElementsExtra: he,
			searchingGroups: ge,
			searchingGroupsWithSearchInGroup: _e,
			searchOutsideOrApi: ve,
			searchOutsideRef: ye,
			textAfterLabel: O,
			titleCollapse: Te,
			toggleCollapse: Ee,
			updateModelSearch: be,
			updateModelSearchOutside: $,
			validDataSort: Q
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return D(o, {
			...this.$attrs,
			valueParentClass: this.readonlyValueParentClass,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			label: this.label,
			labelClass: this.labelClass,
			labelScreenReader: this.labelScreenReader,
			modelValue: void 0,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide,
			type: "radio"
		}, this.modelValueItemReadonly ? () => [D(c, {
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			dataItem: this.modelValueItemReadonly,
			itemIndex: -1,
			modelValue: this.modelValue,
			readonly: !0,
			slotAppendName: this.slotAppendName,
			slotName: this.slotName
		}, this.$slots)] : void 0);
		let u = this.invalidDataSort.length > 0, d = !!(this.validDataSort.length || this.hasDataExtra), f = () => u ? D("div", { class: "a_radio__invalid_entries" }, [
			d ? D("div", {
				class: "a_divider",
				"aria-hidden": !0
			}) : "",
			D(l, {
				alwaysTranslate: this.alwaysTranslate,
				class: "text-muted",
				tag: "strong",
				text: "_A_RADIO_GROUP_INVALID_ENTRIES_"
			}),
			D("div", { class: [
				"a_radio_data",
				{ a_btn_group: this.isButtonGroup },
				this.classDataParent,
				"text-muted"
			] }, [...this.invalidDataSort.map((e, t) => D(c, {
				key: e[C],
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				classButtonGroupDefault: this.classButtonGroupDefault,
				dataItem: e,
				disabled: this.disabled,
				isButtonGroup: this.isButtonGroup,
				isErrors: this.isErrors,
				isWidthAuto: this.isWidthAuto,
				itemIndex: this.validDataSort.length + t,
				keyDisabled: this.keyDisabled,
				keyTitle: this.keyTitle,
				keyTitleCallback: this.keyTitleCallback,
				modelSearch: this.modelSearchLowerCase,
				modelValue: this.modelValue,
				searching: this.searching,
				searchingElements: this.searchingElements,
				searchTextInHtml: this.searchTextInHtml,
				slotName: this.slotName,
				slotAppendName: this.slotAppendName,
				onChangeModelValue: this.onChangeModelValue
			}, this.$slots))])
		]) : null;
		return D("div", {
			ref: "rootRef",
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			onFocusin: this.onFocusin,
			onFocusout: this.onFocusout,
			...this.attributesToExcludeFromRender
		}, [D("div", { class: ["a_form_element__parent", { a_radio_inline: this.inline }] }, [
			D("div", { class: "a_form_element" }, [D("fieldset", {
				id: this.htmlIdLocal,
				tabindex: -1,
				class: [
					"a_fieldset",
					this.classFieldset,
					{
						a_fieldset_no_border: !this.hasBorder,
						a_fieldset_invalid: this.isErrors,
						a_fieldset_collapsed: this.isCollapsedLocal,
						a_fieldset_collapsible: this.collapsible,
						a_fieldset_with_legend: this.label
					}
				],
				"aria-describedby": this.ariaDescribedbyLocal,
				...this.attributesFieldset
			}, [
				this.label || this.labelScreenReader ? D(n, {
					type: "text",
					alwaysTranslate: this.alwaysTranslate,
					tag: "legend",
					class: [
						"a_legend",
						{ a_legend_invalid: this.isErrors },
						this.labelClass
					],
					extra: this.extra,
					html: this.label,
					textScreenReader: this.labelScreenReader,
					textAfter: this.textAfterLabel
				}) : "",
				this.collapsible ? D(n, {
					"aria-controls": this.groupId,
					"aria-expanded": !this.isCollapsedLocal,
					alwaysTranslate: this.alwaysTranslate,
					class: "a_fieldset__btn_collapse a_btn a_btn_transparent_secondary",
					iconLeft: this.iconCollapse,
					title: this.titleCollapse,
					textScreenReader: this.titleCollapse,
					type: "button",
					onClick: this.toggleCollapse
				}) : "",
				D("div", {
					id: this.groupId,
					class: "a_fieldset__content"
				}, [
					D(a, {
						hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
						id: this.labelDescriptionId,
						alwaysTranslate: this.alwaysTranslate,
						html: this.labelDescription,
						extra: this.extra
					}),
					this.searchOutsideOrApi ? D("div", { class: "a_fieldset__search" }, [D("form", { onSubmit: this.onSearchOutside }, [D("div", { class: "input-group" }, [D(s, {
						alwaysTranslate: this.alwaysTranslate,
						label: this.texts?.search || "_A_RADIO_SEARCH_",
						inputClass: "a_select__element_clickable",
						modelValue: this.modelSearchOutside,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearchOutside
					}), D(n, {
						alwaysTranslate: this.alwaysTranslate,
						"aria-disabled": this.loadingSearchApi,
						class: "a_btn a_btn_primary",
						disabled: this.disabled,
						iconLeft: k,
						type: "submit"
					})])])]) : "",
					this.search ? D(s, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_fieldset__search",
						label: this.texts?.search || "_A_RADIO_SEARCH_",
						modelValue: this.modelSearch,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearch
					}) : "",
					this.loadingLocal ? D(t, { skeleton: T(this.skeleton, {
						title: !1,
						rows: 3
					}) }) : "",
					this.hasDataExtra ? D("div", { class: "a_radio__data_extra" }, [...this.hasKeyGroup ? [D(e, {
						id: `${this.htmlIdLocal}_extra_lev_0`,
						alwaysTranslate: this.alwaysTranslate,
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataGrouped: this.dataExtraGrouped,
						disabled: this.disabled,
						groupsForLever: this.groupsForLeverExtra,
						isButtonGroup: this.isButtonGroup,
						isErrors: this.isErrors,
						isWidthAuto: this.isWidthAuto,
						keyDisabled: this.keyDisabled,
						keyTitle: this.keyTitle,
						keyTitleCallback: this.keyTitleCallback,
						levelIndex: 0,
						modelSearch: this.modelSearchLowerCase,
						modelValue: this.modelValue,
						searching: this.searching,
						searchingElements: this.searchingElementsExtra,
						searchingGroups: this.searchingGroups,
						searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
						searchTextInHtml: this.searchTextInHtml,
						slotAppendName: this.slotAppendName,
						slotName: this.slotName,
						type: "radio",
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)] : this.dataExtraLocal.map((e, t) => D(c, {
						key: e[C],
						id: this.htmlIdLocal,
						alwaysTranslate: this.alwaysTranslate,
						idSuffix: "extra",
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataItem: e,
						disabled: this.disabled,
						isButtonGroup: this.isButtonGroup,
						isErrors: this.isErrors,
						isWidthAuto: this.isWidthAuto,
						itemIndex: t,
						keyDisabled: this.keyDisabled,
						keyTitle: this.keyTitle,
						keyTitleCallback: this.keyTitleCallback,
						modelSearch: this.modelSearchLowerCase,
						modelValue: this.modelValue,
						searching: this.searching,
						searchingElements: this.searchingElementsExtra,
						searchTextInHtml: this.searchTextInHtml,
						slotName: this.slotName,
						slotAppendName: this.slotAppendName,
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)), this.hasNotElementsExtraWithSearch ? "" : D("div", {
						class: "a_divider",
						"aria-hidden": !0
					})]) : "",
					D("div", {}, this.hasKeyGroup ? [D(e, {
						id: `${this.htmlIdLocal}_lev_0`,
						alwaysTranslate: this.alwaysTranslate,
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataGrouped: this.dataGroupedValid,
						disabled: this.disabled,
						groupsForLever: this.groupsForLeverValid,
						isButtonGroup: this.isButtonGroup,
						isErrors: this.isErrors,
						isWidthAuto: this.isWidthAuto,
						keyDisabled: this.keyDisabled,
						keyTitle: this.keyTitle,
						keyTitleCallback: this.keyTitleCallback,
						levelIndex: 0,
						modelSearch: this.modelSearchLowerCase,
						modelValue: this.modelValue,
						searching: this.searching,
						searchingElements: this.searchingElements,
						searchingGroups: this.searchingGroups,
						searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
						searchTextInHtml: this.searchTextInHtml,
						slotAppendName: this.slotAppendName,
						slotName: this.slotName,
						type: "radio",
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)] : [D("div", { class: [
						"a_radio_data",
						{ a_btn_group: this.isButtonGroup },
						this.classDataParent
					] }, [...this.validDataSort.map((e, t) => D(c, {
						key: e[C],
						id: this.htmlIdLocal,
						alwaysTranslate: this.alwaysTranslate,
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataItem: e,
						disabled: this.disabled,
						isButtonGroup: this.isButtonGroup,
						isErrors: this.isErrors,
						isWidthAuto: this.isWidthAuto,
						itemIndex: t,
						keyDisabled: this.keyDisabled,
						keyTitle: this.keyTitle,
						keyTitleCallback: this.keyTitleCallback,
						modelSearch: this.modelSearchLowerCase,
						modelValue: this.modelValue,
						searching: this.searching,
						searchingElements: this.searchingElements,
						searchTextInHtml: this.searchTextInHtml,
						slotName: this.slotName,
						slotAppendName: this.slotAppendName,
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots))])]),
					f(),
					!this.dataSort.length || this.hasNotElementsWithSearch ? D(l, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_form__not_elements",
						text: this.texts?.notElementsWithSearch || "_A_RADIO_HAS_NOT_ELEMENTS_WITH_SEARCH_"
					}) : ""
				])
			])]),
			D(i, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && D(r, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
export { A as default };
