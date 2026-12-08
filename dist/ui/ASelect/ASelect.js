import e from "../../AIcon/AIcon.js";
import t from "../../ATranslation/ATranslation.js";
import { AKeyId as n } from "../../const/AKeys.js";
import { getPropDefault as r } from "../../plugins/AComponentsPlugin.js";
import { mergeSkeleton as i } from "../../ASkeleton/utils/renderSkeleton.js";
import { getFloatingProps as a } from "../../compositionAPI/AFloatingAPI.js";
import o from "../../ATooltip/compositionAPI/PopperContainerAPI.js";
import s from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import c from "../../AElement/AElement.js";
import l from "../../AIcon/Icons/Close.js";
import u from "./ASelectElement/ASelectElement.js";
import d from "../ACheckboxRadioGroups/ACheckboxRadioGroups.js";
import f from "../../ACloak/ACloak.js";
import p from "../AErrorsText/AErrorsText.js";
import m from "../AFormHelpText/AFormHelpText.js";
import h from "../AFormLabelDescription/AFormLabelDescription.js";
import g from "../ALabel/ALabel.js";
import _ from "../AFormReadonly/AFormReadonly.js";
import ee from "../compositionApi/UiAPI.js";
import te from "../compositionApi/UiStyleHideAPI.js";
import v from "../AInput/AInput.js";
import y from "../compositionApi/UIDataGroupAPI.js";
import ne from "../compositionApi/UiDataFromServerAPI.js";
import re from "../compositionApi/UiDataSortAPI.js";
import ie from "../compositionApi/UiDataWatchEmitAPI.js";
import ae from "../compositionApi/UiDataWithKeyIdAndLabelAPI.js";
import oe from "../compositionApi/UiLoadingAPI.js";
import se from "../compositionApi/UiSearchAPI.js";
import ce from "../compositionApi/UiLabelClickEventBusAPI.js";
import b from "../../AIcon/Icons/ChevronDown.js";
import le from "../../compositionAPI/APopupAPI.js";
import x from "./ASelectLabelElement/ASelectLabelElement.js";
import S from "./ASelectValueCloseable/ASelectValueCloseable.js";
import ue from "./compositionAPI/AttributesAPI.js";
import de from "./compositionAPI/DisabledAPI.js";
import fe from "./compositionAPI/DividerAPI.js";
import pe from "./compositionAPI/ExclusiveOptionsAPI.js";
import me from "./compositionAPI/ModeAPI.js";
import he from "./compositionAPI/ModelAPI.js";
import ge from "./compositionAPI/ModelChangeAPI.js";
import _e from "./compositionAPI/SearchStatusAPI.js";
import ve from "./compositionAPI/SelectedFirstAPI.js";
import ye from "./compositionAPI/SelectedTitleAPI.js";
import C from "./compositionAPI/SelectedVisibleAPI.js";
import be from "./compositionAPI/ToggleAPI.js";
import { Teleport as w, computed as T, h as E, onBeforeUnmount as xe, onMounted as Se, ref as Ce, toRef as we, watch as Te } from "vue";
import { take as D, uniqueId as O } from "lodash-es";
//#region src/ui/ASelect/ASelect.js
var k = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-check-lg\" viewBox=\"0 0 16 16\">\n  <path d=\"M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z\"/>\n</svg>", A = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-search\" viewBox=\"0 0 16 16\">\n  <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>\n</svg>", j = {
	name: "ASelect",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		apiSaveId: {
			type: String,
			required: !1,
			default: void 0
		},
		autocomplete: {
			type: String,
			required: !1,
			default: void 0
		},
		buttonClass: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "buttonClass"
			})
		},
		buttonClassDefault: {
			type: [String, Object],
			required: !1,
			default: "a_form_control a_select_toggle"
		},
		caretIcon: {
			type: [String, Object],
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "caretIcon",
				defaultValue: b
			})
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		class: {
			type: [String, Object],
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "class"
			})
		},
		classMenuSearch: {
			type: [String, Object],
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "classMenuSearch",
				defaultValue: "a_select_menu_with_search"
			})
		},
		countMultiselect: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "countMultiselect",
				defaultValue: 4
			})
		},
		data: {
			type: Array,
			required: !1,
			default: void 0
		},
		dataExtra: {
			type: Array,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "dataExtra",
				defaultValue: []
			})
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
		deselectable: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "deselectable",
				defaultValue: !0
			})
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		errors: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		errorsAll: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		errorsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		errorIcon: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		exceededItemsDeletable: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "exceededItemsDeletable",
				defaultValue: !0
			})
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		exclusiveOptionLabel: {
			type: String,
			required: !1,
			default: "_A_SELECT_EXCLUSIVE_"
		},
		exclusiveOptionValue: {
			type: [
				String,
				Number,
				Boolean
			],
			required: !1,
			default: "_exclusive_"
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		hasCaret: {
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
			required: !1
		},
		htmlId: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => O("a_ui_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		inBody: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "inBody",
				defaultValue: !0
			})
		},
		...a({
			componentName: "ASelect",
			placement: "bottom-end"
		}),
		isCloseByClick: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "isCloseByClick"
			})
		},
		isDataSimpleArray: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "isDataSimpleArray",
				defaultValue: !1
			})
		},
		isDeselectAll: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "isDeselectAll",
				defaultValue: !1
			})
		},
		isExclusiveOptionEnabled: {
			type: Boolean,
			required: !1,
			default: !1,
			validator: (e, t) => t?.type === "multiselect" || e === !1
		},
		isHide: {
			type: Boolean,
			required: !1
		},
		isLabelFloat: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		labelPosition: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => [
				"float",
				"inset",
				"top"
			].indexOf(e) !== -1
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isSelectAll: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "isSelectAll",
				defaultValue: !1
			})
		},
		isSelectionCloseable: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "isSelectionCloseable",
				defaultValue: !0
			})
		},
		keyDisabled: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "keyDisabled"
			})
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
			default: () => r({
				componentName: "ASelect",
				propName: "keyGroup"
			})
		},
		keyGroupLabelCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		keyId: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "keyId",
				defaultValue: "value"
			})
		},
		keyLabel: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "keyLabel",
				defaultValue: "label"
			})
		},
		keyLabelCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		keyTitle: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "keyTitle"
			})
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
			type: String,
			required: !1,
			default: void 0
		},
		labelNotFound: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "labelNotFound",
				defaultValue: "_A_SELECT_LABEL_NOT_FOUND_"
			})
		},
		loading: {
			type: Boolean,
			required: !1,
			default: !1
		},
		maxCountMultiselect: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "maxCountMultiselect"
			}),
			validator: (e) => e > 0
		},
		menuWidthType: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "menuWidthType",
				defaultValue: "as_button"
			}),
			validator: (e) => ["as_button", "by_content"].indexOf(e) !== -1
		},
		mode: {
			type: String,
			default: "default",
			validator: (e) => ["default", "one_per_group"].includes(e)
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelUndefined: {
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
			default: () => r({
				componentName: "ASelect",
				propName: "modelValue"
			})
		},
		options: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		placeholder: {
			type: String,
			required: !1,
			default: void 0
		},
		popperContainerId: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "popperContainerId",
				defaultValue: "a_select_container"
			})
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
			default: () => r({
				componentName: "ASelect",
				propName: "readonlyDefault",
				defaultValue: ""
			})
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		search: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "search",
				defaultValue: !1
			})
		},
		searchApi: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "searchApi",
				defaultValue: !1
			})
		},
		searchApiKey: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "searchApiKey"
			})
		},
		searchInGroup: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		searchOutside: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "searchOutside",
				defaultValue: !1
			})
		},
		searchTextInHtml: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "searchTextInHtml",
				defaultValue: !1
			})
		},
		searchTimeout: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "searchTimeout",
				defaultValue: 0
			})
		},
		selectMenuClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		showNotFound: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "showNotFound",
				defaultValue: !0
			})
		},
		showSelectedFirst: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "showSelectedFirst",
				defaultValue: !1
			})
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		slotName: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "slotName"
			})
		},
		sortOrder: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "sortOrder"
			}),
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		sortOrderGroup: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "sortOrderGroup"
			}),
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		textDeselectAll: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "textDeselectAll",
				defaultValue: "_A_SELECT_DESELECT_ALL_"
			})
		},
		textSelectAll: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "textSelectAll",
				defaultValue: "_A_SELECT_SELECT_ALL_"
			})
		},
		translateData: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "translateData",
				defaultValue: !1
			})
		},
		translateGroup: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "translateGroup",
				defaultValue: !1
			})
		},
		type: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "type",
				defaultValue: "select"
			}),
			validator: (e) => ["select", "multiselect"].indexOf(e) !== -1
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
		"blur",
		"focus",
		"onSearchOutside",
		"open",
		"update:modelValue",
		"updateData"
	],
	setup(e, t) {
		let n = Ce(!1), r = we(e, "errorIcon"), { attributesToExcludeFromRender: i } = s(e), { componentStyleHide: a } = te(e), { ariaDescribedbyLocal: c, changeModel: l, clearModel: u, errorsId: d, helpTextId: f, htmlIdLocal: p, isErrors: m, labelDescriptionId: h, onBlur: g, onFocus: _, isLabelFloatLocal: v, isLabelInset: b } = ee(e, t), x = T(() => !!(m.value && r.value)), { isModeOnePerGroup: S } = me(e), { closePopup: w, openPopup: E } = le(), { dataAll: D, dataFromRetrieve: O, dataFromServer: k, dataExtraLocal: A, dataKeyByKeyIdLocal: j, dataLocal: M, hasDataExtra: Ee } = ae(e), { loadDataFromServer: De, loadDataFromServerForRetrieve: Oe, loadDataFromServerForSearchAPI: ke, loadingDataFromServer: Ae, loadingSearchApi: N, onSearchInApi: je, searchApiLocal: Me, updateUrlPropsComputed: Ne, urlPropsComputed: Pe } = ne(e, {
			changeModel: l,
			dataExtraLocal: A,
			dataFromRetrieve: O,
			dataFromServer: k
		}), { loadingLocal: Fe } = oe(e, { loadingDataFromServer: Ae }), { addPopperContainerInBody: Ie, popperContainerIdSelector: Le } = o(e);
		ie(t, {
			dataKeyByKeyIdLocal: j,
			dataLocal: M
		});
		let { disabledAttribut: Re, disabledLocal: P, disabledLocalAttribut: ze, isExclusiveOptionSelected: Be } = de(e), { exclusiveOption: F, exclusiveDataKeyByKeyIdLocal: Ve } = pe(e), { isModelLengthLimitExceeded: I, isModelValue: L, isMultiselect: R, limitExceededModelData: He, modelValueLength: z, modelValueMultiselectFiltered: B } = he(e, { dataKeyByKeyIdLocal: j }), { ariaLabelledby: Ue, containerId: We, idForList: Ge, idForListbox: Ke, tabindex: qe } = ue(e, { htmlIdLocal: p }), { dataSort: V } = re(e, { data: M }), { dataExtraWithoutSelected: H, dataSelected: U, dataWithoutSelected: W, exclusiveOptionWithoutSelected: G } = ve(e, {
			data: V,
			dataExtra: A,
			exclusiveOption: F
		}), { dataGrouped: Je, groupsForLever: Ye, hasKeyGroup: Xe, keyGroupArray: K } = y(e, { data: W }), { dataGrouped: Ze, groupsForLever: Qe } = y(e, { data: H }), { groupsForLever: $e } = y(e, { data: V }), { groupsForLever: et } = y(e, { data: A }), { dataGrouped: tt } = y(e, { data: D }), q = T(() => W.value.filter((e) => !e.__invalidEntry__)), nt = T(() => W.value.filter((e) => e.__invalidEntry__)), { dataGrouped: rt, groupsForLever: it } = y(e, { data: q }), { hasNotElementsExclusiveWithSearch: at, hasNotElementsExtraWithSearch: ot, hasNotElementsWithSearch: st, idForButtonSearchOutside: ct, modelSearch: lt, modelSearchLowerCase: ut, modelSearchOutside: dt, onSearchOutside: ft, searching: J, searchingElements: Y, searchingElementsExclusive: X, searchingElementsExtra: Z, searchingGroupsWithSearchInGroup: Q, searchOutsideOrApi: pt, searchOutsideRef: mt, updateModelSearch: ht, updateModelSearchOutside: gt } = se(e, t, {
			data: V,
			dataExtra: A,
			exclusiveOption: F,
			groupsForLever: $e,
			groupsForLeverExtra: et,
			hasKeyGroup: Xe,
			htmlIdLocal: p,
			keyGroupArray: K,
			onSearchInApi: je,
			searchApiLocal: Me
		}), { dataSelectedVisible: _t, searchingElementsSelected: vt, searchingGroupsVisible: yt } = C({
			dataSelected: U,
			keyGroupArray: K,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), bt = T(() => [
			...H.value,
			...W.value,
			G.value
		].filter(Boolean)), { dataSelectedVisible: xt } = C({
			dataSelected: bt,
			keyGroupArray: K,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { dataSelectedVisible: St } = C({
			dataSelected: W,
			keyGroupArray: K,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { searchingGroupsVisible: Ct } = C({
			dataSelected: H,
			keyGroupArray: K,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { searchingGroupsVisible: wt } = C({
			dataSelected: q,
			keyGroupArray: K,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { dataGrouped: Tt, groupsForLever: Et } = y(e, { data: _t }), { buttonRef: Dt, handleKeydown: Ot, isOpen: kt, menuParentRef: At, menuRef: jt, togglePopover: $, toggleRef: Mt } = be(e, t, {
			closePopup: w,
			htmlIdLocal: p,
			openPopup: E
		}), { deleteExceededItems: Nt, onChangeModelValue: Pt, onDeselectAll: Ft, onKeydownDeselectAll: It, onKeydownSelectAll: Lt, onSelectAll: Rt } = ge(e, {
			changeModel: l,
			dataAll: D,
			dataGrouped: tt,
			dataKeyByKeyIdLocal: j,
			disabledLocal: P,
			isMultiselect: R,
			isModeOnePerGroup: S,
			togglePopover: $
		}), { hasSelectedTitle: zt, selectedTitle: Bt } = ye(e, {
			dataKeyByKeyIdLocal: j,
			isModelLengthLimitExceeded: I,
			isModelValue: L,
			isModeOnePerGroup: S,
			isMultiselect: R,
			modelValueLength: z,
			modelValueMultiselectFiltered: B
		}), { isDividerSelectDeselectVisible: Vt } = fe(e, { isMultiselect: R }), { destroyEventBusClickLabel: Ht, initEventBusClickLabel: Ut } = ce({
			htmlIdLocal: p,
			clickLabel: $
		});
		Te(Pe, Ne), Ut(), De(), ke(), (!e.url || e.searchApi) && Oe(), Se(() => {
			n.value = !0, Ie({ className: "a_select_container" });
		}), xe(() => {
			Ht(), w({ id: p.value });
		});
		let Wt = T(() => !!(R.value && e.isSelectionCloseable)), Gt = (e) => {
			e.target.closest?.(".a_select__ul_closeable__item__btn") || $();
		}, Kt = (e) => {
			e.key === "Enter" && e.preventDefault();
		}, { searchStatusText: qt } = _e({
			loading: T(() => !!(N.value || e.loading)),
			menuRef: jt,
			modelSearch: T(() => ut.value || dt.value)
		});
		return {
			isLabelFloatLocal: v,
			isLabelInset: b,
			ariaDescribedbyLocal: c,
			ariaLabelledby: Ue,
			attributesToExcludeFromRender: i,
			buttonRef: Dt,
			clearModel: u,
			componentStyleHide: a,
			containerId: We,
			dataExtraLocal: A,
			dataExtraGrouped: Ze,
			dataGrouped: Je,
			dataSelected: U,
			dataSelectedGrouped: Tt,
			dataSelectedVisible: _t,
			dataWithoutSelected: W,
			dataWithoutSelectedVisible: St,
			dataOptionsWithoutSelectedVisible: xt,
			dataGroupedValid: rt,
			dataKeyByKeyIdLocal: j,
			dataLocal: M,
			dataSort: V,
			deleteExceededItems: Nt,
			disabledAttribut: Re,
			disabledLocal: P,
			disabledLocalAttribut: ze,
			errorsId: d,
			hasErrorIcon: x,
			exclusiveDataKeyByKeyIdLocal: Ve,
			exclusiveOption: F,
			exclusiveOptionWithoutSelected: G,
			groupsForLever: Ye,
			groupsForLeverExtra: Qe,
			groupsForLeverSelected: Et,
			groupsForLeverValid: it,
			handleKeydown: Ot,
			hasDataExtra: Ee,
			dataExtraWithoutSelected: H,
			hasKeyGroup: Xe,
			invalidDataSort: nt,
			hasNotElementsExclusiveWithSearch: at,
			hasNotElementsExtraWithSearch: ot,
			hasNotElementsWithSearch: st,
			hasSelectedTitle: zt,
			helpTextId: f,
			htmlIdLocal: p,
			idForButtonSearchOutside: ct,
			idForList: Ge,
			isDividerSelectDeselectVisible: Vt,
			isErrors: m,
			isExclusiveOptionSelected: Be,
			isModelLengthLimitExceeded: I,
			isModelValue: L,
			isModeOnePerGroup: S,
			isMounted: n,
			isMultiselect: R,
			isOpen: kt,
			labelDescriptionId: h,
			limitExceededModelData: He,
			loadingLocal: Fe,
			loadingSearchApi: N,
			menuParentRef: At,
			menuRef: jt,
			modelSearch: lt,
			modelSearchLowerCase: ut,
			modelSearchOutside: dt,
			modelValueLength: z,
			modelValueMultiselectFiltered: B,
			onBlur: g,
			onChangeModelValue: Pt,
			onDeselectAll: Ft,
			onFocus: _,
			onKeydownDeselectAll: It,
			onKeydownSelectAll: Lt,
			onSearchOutside: ft,
			onSelectAll: Rt,
			popperContainerIdSelector: Le,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingElementsSelected: vt,
			searchingGroupsExtraWithoutSelected: Ct,
			searchingGroupsSelected: yt,
			searchingGroupsValidWithoutSelected: wt,
			searchingGroupsWithSearchInGroup: Q,
			searchOutsideOrApi: pt,
			searchOutsideRef: mt,
			selectedTitle: Bt,
			isCloseableValues: Wt,
			onClickToggle: Gt,
			onKeydownSearch: Kt,
			tabindex: qe,
			togglePopover: $,
			toggleRef: Mt,
			idForListbox: Ke,
			searchStatusText: qt,
			updateModelSearch: ht,
			updateModelSearchOutside: gt,
			validDataSort: q
		};
	},
	render() {
		if (!this.isRender || !this.isMounted) return null;
		if (this.readonly) return E(_, {
			...this.$attrs,
			valueParentClass: this.readonlyValueParentClass,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			class: this.class,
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
			type: this.type
		}, this.isModelValue ? () => [this.isMultiselect ? this.modelValueMultiselectFiltered.length ? E("ul", {}, [this.modelValueMultiselectFiltered.map((e) => E(x, {
			key: e,
			alwaysTranslate: this.alwaysTranslate,
			data: this.dataKeyByKeyIdLocal[e] || {},
			labelNotFound: this.labelNotFound,
			showNotFound: this.showNotFound,
			slotName: this.slotName,
			tag: "li"
		}, this.$slots))]) : "" : E(x, {
			alwaysTranslate: this.alwaysTranslate,
			data: this.dataKeyByKeyIdLocal[this.modelValue] || {},
			labelNotFound: this.labelNotFound,
			showNotFound: this.showNotFound,
			slotName: this.slotName
		}, this.$slots)] : "");
		let r = this.invalidDataSort.length > 0, a = {
			id: this.htmlIdLocal,
			autocomplete: this.autocomplete,
			"aria-labelledby": this.ariaLabelledby,
			role: "combobox",
			tabindex: this.tabindex,
			"aria-haspopup": "listbox",
			"aria-expanded": this.isOpen,
			"aria-controls": this.idForListbox,
			"aria-required": this.required,
			"aria-disabled": this.disabledLocal,
			"aria-invalid": this.isErrors,
			"aria-describedby": this.ariaDescribedbyLocal,
			title: this.hasSelectedTitle ? this.selectedTitle : void 0,
			onKeydown: this.handleKeydown,
			onFocus: this.onFocus,
			onBlur: this.onBlur
		}, o = !!(this.validDataSort.length || this.exclusiveOptionWithoutSelected && !this.dataExtraWithoutSelected.length), s = () => r ? E("div", { class: "a_select__invalid_entries" }, [
			o && E("div", {
				class: "a_select__divider",
				"aria-hidden": !0
			}),
			E(t, {
				id: `${this.htmlIdLocal}_invalid_label`,
				alwaysTranslate: this.alwaysTranslate,
				class: "text-muted",
				tag: "strong",
				text: "_A_SELECT_GROUP_INVALID_ENTRIES_"
			}),
			E("div", {
				class: "text-muted",
				role: "group",
				"aria-labelledby": `${this.htmlIdLocal}_invalid_label`
			}, [...this.invalidDataSort.map((e, t) => E(u, {
				key: e[n],
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				dataItem: e,
				disabled: this.disabledLocal,
				itemIndex: this.validDataSort.length + t,
				keyDisabled: this.keyDisabled,
				keyDisabledCallback: this.keyDisabledCallback,
				modelSearch: this.modelSearchLowerCase,
				modelValue: this.modelValue,
				searching: this.searching,
				searchingElements: this.searchingElements,
				searchTextInHtml: this.searchTextInHtml,
				slotName: this.slotName,
				type: this.type,
				onChangeModelValue: this.onChangeModelValue
			}, this.$slots))])
		]) : null;
		return E("div", {
			...this.$attrs,
			class: this.class,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [E("div", { class: ["a_form_element__parent", {
			a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
			a_select__parent_has_error_icon: this.hasErrorIcon,
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_not_empty: this.isModelValue || this.isOpen
		}] }, [
			this.label && E(g, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				loading: this.loadingLocal,
				required: this.required,
				type: this.type,
				isError: this.isErrors
			}),
			E(h, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			E("div", { class: "a_form_element" }, [E("div", {
				id: this.containerId,
				ref: "ui_select",
				class: "a_select"
			}, [
				this.isCloseableValues ? E("div", {
					ref: "toggleRef",
					class: [
						this.buttonClassDefault,
						this.buttonClass,
						{
							disabled: this.disabled,
							a_select_toggle_closeable: !0,
							a_select_toggle_has_error_icon: this.hasErrorIcon,
							a_form_control_invalid: this.isErrors
						}
					],
					onClick: this.onClickToggle
				}, [
					this.hasErrorIcon ? E(e, {
						icon: this.errorIcon,
						class: "a_input__icon_error a_select__error_icon"
					}) : "",
					this.isModelValue && E("ul", { class: "a_select__ul_closeable" }, [D(this.modelValueMultiselectFiltered, this.countMultiselect).map((e, t) => E(S, {
						key: t,
						alwaysTranslate: this.alwaysTranslate,
						data: this.dataKeyByKeyIdLocal[e] || this.exclusiveDataKeyByKeyIdLocal[e] || {},
						disabled: this.disabled,
						keyGroup: this.keyGroup,
						keyGroupLabelCallback: this.keyGroupLabelCallback,
						labelNotFound: this.labelNotFound,
						showNotFound: this.showNotFound,
						mode: this.mode,
						slotName: this.slotName,
						translateGroup: this.translateGroup,
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)), this.isModelLengthLimitExceeded && E(S, {
						key: this.countMultiselect,
						alwaysTranslate: this.alwaysTranslate,
						data: this.limitExceededModelData,
						disabled: this.disabledLocal,
						keyGroup: this.keyGroup,
						keyGroupLabelCallback: this.keyGroupLabelCallback,
						mode: this.mode,
						hideDeleteButton: !this.exceededItemsDeletable,
						translateGroup: this.translateGroup,
						onChangeModelValue: this.deleteExceededItems
					})]),
					E("div", {
						...a,
						ref: "buttonRef",
						class: "a_select__combobox"
					}, [this.$slots.fixedPlaceholder ? this.$slots.fixedPlaceholder({
						dataKeyByKeyId: this.dataKeyByKeyIdLocal,
						modelValue: this.modelValue
					}) : this.isModelValue ? E(t, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_sr_only",
						tag: "span",
						text: "_A_SELECT_SELECTED_{{count}}_",
						extra: { count: this.modelValueLength }
					}) : E(t, {
						tag: "span",
						text: this.placeholder
					})]),
					this.hasCaret ? E("span", { class: "a_caret" }, [E(e, { icon: this.caretIcon })]) : ""
				]) : E("div", {
					...a,
					ref: "buttonRef",
					class: [
						this.buttonClassDefault,
						this.buttonClass,
						{
							disabled: this.disabled,
							a_select_toggle_has_error_icon: this.hasErrorIcon,
							a_form_control_invalid: this.isErrors
						}
					],
					onClick: this.togglePopover
				}, [
					this.hasErrorIcon ? E(e, {
						icon: this.errorIcon,
						class: "a_input__icon_error a_select__error_icon"
					}) : "",
					this.$slots.fixedPlaceholder ? this.$slots.fixedPlaceholder({
						dataKeyByKeyId: this.dataKeyByKeyIdLocal,
						modelValue: this.modelValue
					}) : this.isModelValue ? this.isMultiselect ? this.isSelectionCloseable ? E("ul", { class: "a_select__ul_closeable" }, [D(this.modelValueMultiselectFiltered, this.countMultiselect).map((e, t) => E(S, {
						key: t,
						alwaysTranslate: this.alwaysTranslate,
						data: this.dataKeyByKeyIdLocal[e] || this.exclusiveDataKeyByKeyIdLocal[e] || {},
						disabled: this.disabled,
						keyGroup: this.keyGroup,
						keyGroupLabelCallback: this.keyGroupLabelCallback,
						labelNotFound: this.labelNotFound,
						showNotFound: this.showNotFound,
						mode: this.mode,
						slotName: this.slotName,
						translateGroup: this.translateGroup,
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)), this.isModelLengthLimitExceeded && E(S, {
						key: this.countMultiselect,
						alwaysTranslate: this.alwaysTranslate,
						data: this.limitExceededModelData,
						disabled: this.disabledLocal,
						keyGroup: this.keyGroup,
						keyGroupLabelCallback: this.keyGroupLabelCallback,
						mode: this.mode,
						hideDeleteButton: !this.exceededItemsDeletable,
						translateGroup: this.translateGroup,
						onChangeModelValue: this.deleteExceededItems
					})]) : E("span", { class: "a_select__value__label" }, [this.isModelLengthLimitExceeded ? E(t, {
						alwaysTranslate: this.alwaysTranslate,
						text: "_A_SELECT_SELECTED_{{count}}_",
						extra: { count: this.modelValueLength }
					}) : this.modelValueMultiselectFiltered.map((e, t) => E("span", { key: t }, [E("span", null, t === 0 ? "" : ", "), E(x, {
						alwaysTranslate: this.alwaysTranslate,
						data: this.dataKeyByKeyIdLocal[e] || {},
						labelNotFound: this.labelNotFound,
						showNotFound: this.showNotFound,
						slotName: this.slotName
					}, this.$slots)]))]) : E(x, {
						alwaysTranslate: this.alwaysTranslate,
						data: this.dataKeyByKeyIdLocal[this.modelValue] || {},
						class: "a_select__value__label",
						labelNotFound: this.labelNotFound,
						showNotFound: this.showNotFound,
						slotName: this.slotName
					}, this.$slots) : E(t, {
						tag: "span",
						text: this.placeholder
					}),
					this.hasCaret ? E("span", { class: "a_caret" }, [E(e, { icon: this.caretIcon })]) : ""
				]),
				E(w, {
					to: this.popperContainerIdSelector,
					disabled: !this.inBody
				}, [E("div", {
					ref: "menuParentRef",
					id: this.idForList,
					style: this.isOpen ? "" : "display: none;",
					"aria-hidden": !this.isOpen
				}, [E("div", {
					ref: "menuRef",
					class: [
						"a_select_menu",
						{ a_select_menu_by_content: this.menuWidthType === "by_content" },
						this.selectMenuClass,
						this.search || this.searchOutsideOrApi ? this.classMenuSearch : void 0
					],
					onClick: (e) => e.stopPropagation()
				}, [
					this.searchOutsideOrApi && E("div", { class: "a_select__search" }, [E("form", { onSubmit: this.onSearchOutside }, [E("div", { class: "a_select__search__group" }, [E(v, {
						alwaysTranslate: this.alwaysTranslate,
						label: "_A_SELECT_SEARCH_",
						inputClass: "a_select__element_clickable",
						modelValue: this.modelSearchOutside,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearchOutside
					}), E(c, {
						alwaysTranslate: this.alwaysTranslate,
						"aria-disabled": this.loadingSearchApi,
						disabled: this.disabledLocal,
						class: "a_btn a_btn_primary a_select__element_clickable",
						type: "submit",
						iconLeft: A,
						loadingAlign: "left"
					})])])]),
					this.search && E("div", {
						class: "a_select__search",
						onKeydown: this.onKeydownSearch
					}, [E(v, {
						alwaysTranslate: this.alwaysTranslate,
						label: "_A_SELECT_SEARCH_",
						inputClass: "a_select__element_clickable",
						modelValue: this.modelSearch,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearch
					})]),
					(this.searchOutsideOrApi || this.search) && E("div", {
						class: "a_select__divider",
						"aria-hidden": !0
					}),
					E("div", { class: "a_select_menu__child" }, [
						this.isMultiselect && this.isSelectAll && E("div", {
							class: ["a_select__menu__link a_select__menu__link_selected a_select__element_clickable", { a_select__menu__link_disabled: this.disabledLocal }],
							disabled: this.disabledLocalAttribut,
							"aria-disabled": this.disabledLocal ? "true" : void 0,
							role: "button",
							tabindex: "-1",
							onClick: this.onSelectAll,
							onKeydown: this.onKeydownSelectAll
						}, [E("span", { class: "a_select__menu__link__icon_box" }, [E(e, { icon: k })]), E(t, {
							html: this.textSelectAll,
							tag: "span"
						})]),
						this.isMultiselect && this.isDeselectAll && E("div", {
							class: ["a_select__menu__link a_select__menu__link_selected a_select__element_clickable", { a_select__menu__link_disabled: this.disabled }],
							disabled: this.disabledAttribut,
							"aria-disabled": this.disabled ? "true" : void 0,
							role: "button",
							tabindex: "-1",
							onClick: this.onDeselectAll,
							onKeydown: this.onKeydownDeselectAll
						}, [E("span", { class: "a_select__menu__link__icon_box" }, [E(e, { icon: l })]), E(t, {
							html: this.textDeselectAll,
							tag: "span"
						})]),
						this.isDividerSelectDeselectVisible && E("div", {
							class: "a_select__divider",
							"aria-hidden": !0
						}),
						this.loadingLocal || this.loadingSearchApi ? E(f, { skeleton: i(this.skeleton, {
							title: !1,
							rows: 1
						}) }) : "",
						E("div", {
							id: this.idForListbox,
							class: "a_select__listbox",
							role: "listbox",
							"aria-labelledby": this.ariaLabelledby,
							"aria-multiselectable": this.isMultiselect ? "true" : void 0
						}, [
							!!this.dataSelectedVisible.length && E("div", { class: "a_select__selected_first" }, [...this.hasKeyGroup ? [E(d, {
								id: `${this.htmlIdLocal}_selected_lev_0`,
								alwaysTranslate: this.alwaysTranslate,
								dataGrouped: this.dataSelectedGrouped,
								disabled: this.disabled,
								groupsForLever: this.groupsForLeverSelected,
								isErrors: this.isErrors,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								levelIndex: 0,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElementsSelected,
								searchingGroups: this.searchingGroupsSelected,
								searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
								searchTextInHtml: this.searchTextInHtml,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots)] : this.dataSelectedVisible.map((e, t) => E(u, {
								key: e._a_id,
								id: this.htmlIdLocal,
								alwaysTranslate: this.alwaysTranslate,
								dataItem: e,
								disabled: this.disabled,
								itemIndex: t,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElementsSelected,
								searchTextInHtml: this.searchTextInHtml,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots))]),
							!!this.dataSelectedVisible.length && !!this.dataOptionsWithoutSelectedVisible.length && E("div", {
								class: "a_select__divider",
								"aria-hidden": !0
							}),
							this.isMultiselect && this.exclusiveOptionWithoutSelected && E("div", {}, [E(u, {
								key: this.exclusiveOptionValue,
								id: this.htmlIdLocal,
								alwaysTranslate: !0,
								dataItem: this.exclusiveOptionWithoutSelected,
								disabled: !1,
								itemIndex: 0,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElementsExclusive,
								searchTextInHtml: this.searchTextInHtml,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots)]),
							!!this.dataExtraWithoutSelected.length && E("div", {}, [...this.hasKeyGroup ? [E(d, {
								id: `${this.htmlIdLocal}_extra_lev_0`,
								alwaysTranslate: this.alwaysTranslate,
								dataGrouped: this.dataExtraGrouped,
								disabled: this.disabledLocal,
								groupsForLever: this.groupsForLeverExtra,
								isErrors: this.isErrors,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								levelIndex: 0,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElementsExtra,
								searchingGroups: this.searchingGroupsExtraWithoutSelected,
								searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
								searchTextInHtml: this.searchTextInHtml,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots)] : this.dataExtraWithoutSelected.map((e, t) => E(u, {
								key: e._a_id,
								id: this.htmlIdLocal,
								alwaysTranslate: this.alwaysTranslate,
								dataItem: e,
								disabled: this.disabledLocal,
								searching: this.searching,
								searchingElements: this.searchingElementsExtra,
								searchTextInHtml: this.searchTextInHtml,
								itemIndex: this.isExclusiveOptionEnabled ? t + 1 : t,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots)), !!this.dataWithoutSelectedVisible.length && !this.hasNotElementsExtraWithSearch && !this.hasNotElementsExclusiveWithSearch && E("div", {
								class: "a_select__divider",
								"aria-hidden": !0
							})]),
							E("div", {}, this.hasKeyGroup ? [E(d, {
								id: `${this.htmlIdLocal}_lev_0`,
								alwaysTranslate: this.alwaysTranslate,
								dataGrouped: this.dataGroupedValid,
								disabled: this.disabledLocal,
								groupsForLever: this.groupsForLeverValid,
								isErrors: this.isErrors,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								levelIndex: 0,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElements,
								searchingGroups: this.searchingGroupsValidWithoutSelected,
								searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
								searchTextInHtml: this.searchTextInHtml,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots)] : [E("div", {}, [...this.validDataSort.map((e, t) => E(u, {
								key: e[n],
								id: this.htmlIdLocal,
								alwaysTranslate: this.alwaysTranslate,
								dataItem: e,
								disabled: this.disabledLocal,
								itemIndex: t,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElements,
								searchTextInHtml: this.searchTextInHtml,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots))])]),
							s()
						]),
						!this.dataWithoutSelected.length && !this.dataExtraWithoutSelected.length && !this.exclusiveOptionWithoutSelected && !this.dataSelected.length || this.hasNotElementsWithSearch ? E(t, {
							alwaysTranslate: this.alwaysTranslate,
							class: "a_form__not_elements",
							text: "_A_SELECT_HAS_NOT_ELEMENTS_WITH_SEARCH_"
						}) : ""
					])
				])])]),
				E("span", {
					class: "a_sr_only",
					"aria-live": "polite"
				}, this.searchStatusText)
			])]),
			E(m, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && E(p, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { j as default };
