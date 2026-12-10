import e from "../ACheckboxRadioGroups/ACheckboxRadioGroups.js";
import t from "../../ACloak/ACloak.js";
import n from "../../AElement/AElement.js";
import r from "../AErrorsText/AErrorsText.js";
import i from "../AFormHelpText/AFormHelpText.js";
import a from "../AFormLabelDescription/AFormLabelDescription.js";
import o from "../AFormReadonly/AFormReadonly.js";
import s from "../../AIcon/AIcon.js";
import c from "../AInput/AInput.js";
import ee from "../ALabel/ALabel.js";
import l from "./ASelectElement/ASelectElement.js";
import u from "./ASelectLabelElement/ASelectLabelElement.js";
import d from "./ASelectValueCloseable/ASelectValueCloseable.js";
import f from "../../ATranslation/ATranslation.js";
import p from "../../compositionAPI/APopupAPI.js";
import m from "./compositionAPI/AttributesAPI.js";
import h from "./compositionAPI/DisabledAPI.js";
import g from "./compositionAPI/DividerAPI.js";
import _ from "./compositionAPI/ExclusiveOptionsAPI.js";
import v from "./compositionAPI/ModeAPI.js";
import y from "./compositionAPI/ModelAPI.js";
import te from "./compositionAPI/ModelChangeAPI.js";
import ne from "../../ATooltip/compositionAPI/PopperContainerAPI.js";
import re from "./compositionAPI/SearchStatusAPI.js";
import ie from "./compositionAPI/SelectedFirstAPI.js";
import ae from "./compositionAPI/SelectedTitleAPI.js";
import b from "./compositionAPI/SelectedVisibleAPI.js";
import oe from "./compositionAPI/ToggleAPI.js";
import x from "../compositionApi/UIDataGroupAPI.js";
import se from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import ce from "../compositionApi/UiAPI.js";
import le from "../compositionApi/UiDataFromServerAPI.js";
import ue from "../compositionApi/UiDataSortAPI.js";
import de from "../compositionApi/UiDataWatchEmitAPI.js";
import fe from "../compositionApi/UiDataWithKeyIdAndLabelAPI.js";
import pe from "../compositionApi/UiLabelClickEventBusAPI.js";
import me from "../compositionApi/UiLoadingAPI.js";
import he from "../compositionApi/UiSearchAPI.js";
import ge from "../compositionApi/UiStyleHideAPI.js";
import _e from "./compositionAPI/VirtualAPI.js";
import { getFloatingProps as ve } from "../../compositionAPI/AFloatingAPI.js";
import { getVirtualProps as ye } from "../../compositionAPI/VirtualListAPI.js";
import be from "../../AIcon/Icons/ChevronDown.js";
import "../../AIcon/Icons/Close.js";
import xe from "../../filters/filterSearchHighlight.js";
import { AKeyId as S } from "../../const/AKeys.js";
import { getPropDefault as C } from "../../plugins/AComponentsPlugin.js";
import { mergeSkeleton as w } from "../../ASkeleton/utils/renderSkeleton.js";
import { Teleport as T, computed as E, h as D, onBeforeUnmount as Se, onMounted as Ce, ref as we, toRef as Te, watch as Ee } from "vue";
import { take as O, uniqueId as k } from "lodash-es";
// src/ui/ASelect/ASelect.js
var A = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-check-lg\" viewBox=\"0 0 16 16\">\n  <path d=\"M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z\"/>\n</svg>", j = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-search\" viewBox=\"0 0 16 16\">\n  <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>\n</svg>", M = {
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
			default: () => C({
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
			default: () => C({
				componentName: "ASelect",
				propName: "caretIcon",
				defaultValue: be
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
			default: () => C({
				componentName: "ASelect",
				propName: "class"
			})
		},
		classMenuSearch: {
			type: [String, Object],
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "classMenuSearch",
				defaultValue: "a_select_menu_with_search"
			})
		},
		countMultiselect: {
			type: Number,
			required: !1,
			default: () => C({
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
			default: () => C({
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
			default: () => C({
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
			default: () => C({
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
			default: () => k("a_ui_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		inBody: {
			type: Boolean,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "inBody",
				defaultValue: !0
			})
		},
		...ve({
			componentName: "ASelect",
			placement: "bottom-end"
		}),
		...ye({ componentName: "ASelect" }),
		isCloseByClick: {
			type: Boolean,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "isCloseByClick"
			})
		},
		isDataSimpleArray: {
			type: Boolean,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "isDataSimpleArray",
				defaultValue: !1
			})
		},
		isDeselectAll: {
			type: Boolean,
			required: !1,
			default: () => C({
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
			default: () => C({
				componentName: "ASelect",
				propName: "isSelectAll",
				defaultValue: !1
			})
		},
		isSelectionCloseable: {
			type: Boolean,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "isSelectionCloseable",
				defaultValue: !0
			})
		},
		keyDisabled: {
			type: String,
			required: !1,
			default: () => C({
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
			default: () => C({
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
			default: () => C({
				componentName: "ASelect",
				propName: "keyId",
				defaultValue: "value"
			})
		},
		keyLabel: {
			type: String,
			required: !1,
			default: () => C({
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
			default: () => C({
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
			default: () => C({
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
			default: () => C({
				componentName: "ASelect",
				propName: "maxCountMultiselect"
			}),
			validator: (e) => e > 0
		},
		menuWidthType: {
			type: String,
			required: !1,
			default: () => C({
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
			default: () => C({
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
			default: () => C({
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
			default: () => C({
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
			default: () => C({
				componentName: "ASelect",
				propName: "search",
				defaultValue: !1
			})
		},
		searchApi: {
			type: Boolean,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "searchApi",
				defaultValue: !1
			})
		},
		searchApiKey: {
			type: String,
			required: !1,
			default: () => C({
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
			default: () => C({
				componentName: "ASelect",
				propName: "searchOutside",
				defaultValue: !1
			})
		},
		searchTextInHtml: {
			type: Boolean,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "searchTextInHtml",
				defaultValue: !1
			})
		},
		searchTimeout: {
			type: Number,
			required: !1,
			default: () => C({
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
			default: () => C({
				componentName: "ASelect",
				propName: "showNotFound",
				defaultValue: !0
			})
		},
		showSelectedFirst: {
			type: Boolean,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "showSelectedFirst",
				defaultValue: !1
			})
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		slotName: {
			type: String,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "slotName"
			})
		},
		sortOrder: {
			type: String,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "sortOrder"
			}),
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		sortOrderGroup: {
			type: String,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "sortOrderGroup"
			}),
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		textDeselectAll: {
			type: String,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "textDeselectAll",
				defaultValue: "_A_SELECT_DESELECT_ALL_"
			})
		},
		textSelectAll: {
			type: String,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "textSelectAll",
				defaultValue: "_A_SELECT_SELECT_ALL_"
			})
		},
		translateData: {
			type: Boolean,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "translateData",
				defaultValue: !1
			})
		},
		translateGroup: {
			type: Boolean,
			required: !1,
			default: () => C({
				componentName: "ASelect",
				propName: "translateGroup",
				defaultValue: !1
			})
		},
		type: {
			type: String,
			required: !1,
			default: () => C({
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
		let n = we(!1), r = Te(e, "errorIcon"), { attributesToExcludeFromRender: i } = se(e), { componentStyleHide: a } = ge(e), { ariaDescribedbyLocal: o, changeModel: s, clearModel: c, errorsId: ee, helpTextId: l, htmlIdLocal: u, isErrors: d, labelDescriptionId: f, onBlur: ve, onFocus: ye, isLabelFloatLocal: be, isLabelInset: xe } = ce(e, t), S = E(() => !!(d.value && r.value)), { isModeOnePerGroup: C } = v(e), { closePopup: w, openPopup: T } = p(), { dataAll: D, dataFromRetrieve: O, dataFromServer: k, dataExtraLocal: A, dataKeyByKeyIdLocal: j, dataLocal: M, hasDataExtra: De } = fe(e), { loadDataFromServer: Oe, loadDataFromServerForRetrieve: ke, loadDataFromServerForSearchAPI: Ae, loadingDataFromServer: je, loadingSearchApi: N, onSearchInApi: Me, searchApiLocal: Ne, updateUrlPropsComputed: Pe, urlPropsComputed: Fe } = le(e, {
			changeModel: s,
			dataExtraLocal: A,
			dataFromRetrieve: O,
			dataFromServer: k
		}), { loadingLocal: Ie } = me(e, { loadingDataFromServer: je }), { addPopperContainerInBody: Le, popperContainerIdSelector: Re } = ne(e);
		de(t, {
			dataKeyByKeyIdLocal: j,
			dataLocal: M
		});
		let { disabledAttribut: ze, disabledLocal: P, disabledLocalAttribut: Be, isExclusiveOptionSelected: Ve } = h(e), { exclusiveOption: F, exclusiveDataKeyByKeyIdLocal: He } = _(e), { isModelLengthLimitExceeded: I, isModelValue: L, isMultiselect: R, limitExceededModelData: Ue, modelValueLength: We, modelValueMultiselectFiltered: Ge } = y(e, { dataKeyByKeyIdLocal: j }), { ariaLabelledby: Ke, containerId: qe, idForList: Je, idForListbox: Ye, tabindex: Xe } = m(e, { htmlIdLocal: u }), { dataSort: z } = ue(e, { data: M }), { dataExtraWithoutSelected: B, dataSelected: V, dataWithoutSelected: H, exclusiveOptionWithoutSelected: Ze } = ie(e, {
			data: z,
			dataExtra: A,
			exclusiveOption: F
		}), { dataGrouped: Qe, groupsForLever: $e, hasKeyGroup: U, keyGroupArray: W } = x(e, { data: H }), { dataGrouped: et, groupsForLever: tt } = x(e, { data: B }), { groupsForLever: nt } = x(e, { data: z }), { groupsForLever: rt } = x(e, { data: A }), { dataGrouped: it } = x(e, { data: D }), G = E(() => H.value.filter((e) => !e.__invalidEntry__)), at = E(() => H.value.filter((e) => e.__invalidEntry__)), { dataGrouped: ot, groupsForLever: st } = x(e, { data: G }), { hasNotElementsExclusiveWithSearch: ct, hasNotElementsExtraWithSearch: lt, hasNotElementsWithSearch: ut, idForButtonSearchOutside: dt, modelSearch: ft, modelSearchLowerCase: K, modelSearchOutside: q, onSearchOutside: pt, searching: J, searchingElements: Y, searchingElementsExclusive: X, searchingElementsExtra: Z, searchingGroupsWithSearchInGroup: Q, searchOutsideOrApi: mt, searchOutsideRef: ht, updateModelSearch: gt, updateModelSearchOutside: _t } = he(e, t, {
			data: z,
			dataExtra: A,
			exclusiveOption: F,
			groupsForLever: nt,
			groupsForLeverExtra: rt,
			hasKeyGroup: U,
			htmlIdLocal: u,
			keyGroupArray: W,
			onSearchInApi: Me,
			searchApiLocal: Ne
		}), { dataSelectedVisible: vt, searchingElementsSelected: yt, searchingGroupsVisible: bt } = b({
			dataSelected: V,
			keyGroupArray: W,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), xt = E(() => [
			...B.value,
			...H.value,
			Ze.value
		].filter(Boolean)), { dataSelectedVisible: St } = b({
			dataSelected: xt,
			keyGroupArray: W,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { dataSelectedVisible: Ct } = b({
			dataSelected: H,
			keyGroupArray: W,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { searchingGroupsVisible: wt } = b({
			dataSelected: B,
			keyGroupArray: W,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { searchingGroupsVisible: Tt } = b({
			dataSelected: G,
			keyGroupArray: W,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { dataGrouped: Et, groupsForLever: Dt } = x(e, { data: vt }), { getVirtualCount: Ot, isVirtualActive: kt, menuChildRef: At, moveFocusVirtual: jt, onFocusinVirtual: Mt, onFocusoutVirtual: Nt, onShowVirtual: Pt, virtualBlockTop: Ft, virtualItemSizeLocal: It, virtualItemsCount: Lt, virtualListRef: Rt, virtualPinnedItems: zt, virtualTotalHeight: Bt, virtualWindowItems: Vt } = _e(e, {
			dataGrouped: ot,
			disabledLocal: P,
			groupsForLever: st,
			hasKeyGroup: U,
			modelSearch: E(() => K.value || q.value),
			searching: J,
			searchingElements: Y,
			searchingGroups: Tt,
			searchingGroupsWithSearchInGroup: Q,
			validDataSort: G
		}), { buttonRef: Ht, handleKeydown: Ut, isOpen: Wt, menuParentRef: Gt, menuRef: Kt, togglePopover: $, toggleRef: qt } = oe(e, t, {
			closePopup: w,
			htmlIdLocal: u,
			moveFocusVirtual: jt,
			onShowVirtual: Pt,
			openPopup: T
		}), { deleteExceededItems: Jt, onChangeModelValue: Yt, onDeselectAll: Xt, onKeydownDeselectAll: Zt, onKeydownSelectAll: Qt, onSelectAll: $t } = te(e, {
			changeModel: s,
			dataAll: D,
			dataGrouped: it,
			dataKeyByKeyIdLocal: j,
			disabledLocal: P,
			isMultiselect: R,
			isModeOnePerGroup: C,
			togglePopover: $
		}), { hasSelectedTitle: en, selectedTitle: tn } = ae(e, {
			dataKeyByKeyIdLocal: j,
			isModelLengthLimitExceeded: I,
			isModelValue: L,
			isModeOnePerGroup: C,
			isMultiselect: R,
			modelValueLength: We,
			modelValueMultiselectFiltered: Ge
		}), { isDividerSelectDeselectVisible: nn } = g(e, { isMultiselect: R }), { destroyEventBusClickLabel: rn, initEventBusClickLabel: an } = pe({
			htmlIdLocal: u,
			clickLabel: $
		});
		Ee(Fe, Pe), an(), Oe(), Ae(), (!e.url || e.searchApi) && ke(), Ce(() => {
			n.value = !0, Le({ className: "a_select_container" });
		}), Se(() => {
			rn(), w({ id: u.value });
		});
		let on = E(() => !!(R.value && e.isSelectionCloseable)), sn = (e) => {
			e.target.closest?.(".a_select__ul_closeable__item__btn") || $();
		}, cn = (e) => {
			e.key === "Enter" && e.preventDefault();
		}, { searchStatusText: ln } = re({
			getVirtualCount: Ot,
			loading: E(() => !!(N.value || e.loading)),
			menuRef: Kt,
			modelSearch: E(() => K.value || q.value)
		});
		return {
			isLabelFloatLocal: be,
			isVirtualActive: kt,
			menuChildRef: At,
			onFocusinVirtual: Mt,
			onFocusoutVirtual: Nt,
			virtualBlockTop: Ft,
			virtualItemSizeLocal: It,
			virtualItemsCount: Lt,
			virtualListRef: Rt,
			virtualPinnedItems: zt,
			virtualTotalHeight: Bt,
			virtualWindowItems: Vt,
			isLabelInset: xe,
			ariaDescribedbyLocal: o,
			ariaLabelledby: Ke,
			attributesToExcludeFromRender: i,
			buttonRef: Ht,
			clearModel: c,
			componentStyleHide: a,
			containerId: qe,
			dataExtraLocal: A,
			dataExtraGrouped: et,
			dataGrouped: Qe,
			dataSelected: V,
			dataSelectedGrouped: Et,
			dataSelectedVisible: vt,
			dataWithoutSelected: H,
			dataWithoutSelectedVisible: Ct,
			dataOptionsWithoutSelectedVisible: St,
			dataGroupedValid: ot,
			dataKeyByKeyIdLocal: j,
			dataLocal: M,
			dataSort: z,
			deleteExceededItems: Jt,
			disabledAttribut: ze,
			disabledLocal: P,
			disabledLocalAttribut: Be,
			errorsId: ee,
			hasErrorIcon: S,
			exclusiveDataKeyByKeyIdLocal: He,
			exclusiveOption: F,
			exclusiveOptionWithoutSelected: Ze,
			groupsForLever: $e,
			groupsForLeverExtra: tt,
			groupsForLeverSelected: Dt,
			groupsForLeverValid: st,
			handleKeydown: Ut,
			hasDataExtra: De,
			dataExtraWithoutSelected: B,
			hasKeyGroup: U,
			invalidDataSort: at,
			hasNotElementsExclusiveWithSearch: ct,
			hasNotElementsExtraWithSearch: lt,
			hasNotElementsWithSearch: ut,
			hasSelectedTitle: en,
			helpTextId: l,
			htmlIdLocal: u,
			idForButtonSearchOutside: dt,
			idForList: Je,
			isDividerSelectDeselectVisible: nn,
			isErrors: d,
			isExclusiveOptionSelected: Ve,
			isModelLengthLimitExceeded: I,
			isModelValue: L,
			isModeOnePerGroup: C,
			isMounted: n,
			isMultiselect: R,
			isOpen: Wt,
			labelDescriptionId: f,
			limitExceededModelData: Ue,
			loadingLocal: Ie,
			loadingSearchApi: N,
			menuParentRef: Gt,
			menuRef: Kt,
			modelSearch: ft,
			modelSearchLowerCase: K,
			modelSearchOutside: q,
			modelValueLength: We,
			modelValueMultiselectFiltered: Ge,
			onBlur: ve,
			onChangeModelValue: Yt,
			onDeselectAll: Xt,
			onFocus: ye,
			onKeydownDeselectAll: Zt,
			onKeydownSelectAll: Qt,
			onSearchOutside: pt,
			onSelectAll: $t,
			popperContainerIdSelector: Re,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingElementsSelected: yt,
			searchingGroupsExtraWithoutSelected: wt,
			searchingGroupsSelected: bt,
			searchingGroupsValidWithoutSelected: Tt,
			searchingGroupsWithSearchInGroup: Q,
			searchOutsideOrApi: mt,
			searchOutsideRef: ht,
			selectedTitle: tn,
			isCloseableValues: on,
			onClickToggle: sn,
			onKeydownSearch: cn,
			tabindex: Xe,
			togglePopover: $,
			toggleRef: qt,
			idForListbox: Ye,
			searchStatusText: ln,
			updateModelSearch: gt,
			updateModelSearchOutside: _t,
			validDataSort: G
		};
	},
	render() {
		if (!this.isRender || !this.isMounted) return null;
		if (this.readonly) return D(o, {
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
		}, this.isModelValue ? () => [this.isMultiselect ? this.modelValueMultiselectFiltered.length ? D("ul", {}, [this.modelValueMultiselectFiltered.map((e) => D(u, {
			key: e,
			alwaysTranslate: this.alwaysTranslate,
			data: this.dataKeyByKeyIdLocal[e] || {},
			labelNotFound: this.labelNotFound,
			showNotFound: this.showNotFound,
			slotName: this.slotName,
			tag: "li"
		}, this.$slots))]) : "" : D(u, {
			alwaysTranslate: this.alwaysTranslate,
			data: this.dataKeyByKeyIdLocal[this.modelValue] || {},
			labelNotFound: this.labelNotFound,
			showNotFound: this.showNotFound,
			slotName: this.slotName
		}, this.$slots)] : "");
		let p = this.invalidDataSort.length > 0, m = {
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
		}, h = !!(this.validDataSort.length || this.exclusiveOptionWithoutSelected && !this.dataExtraWithoutSelected.length), g = ({ groupKey: e, groupLabel: t, level: r, showSearchHighlight: i }, a) => D(n, {
			key: `group_${e}`,
			"aria-hidden": "true",
			class: ["a_select__virtual_group", `a_select__virtual_group_level_${r}`],
			classDefault: "",
			html: i ? xe(t, {
				searchModel: this.modelSearchLowerCase,
				isHtml: this.searchTextInHtml
			}) : t,
			style: {
				height: `${this.virtualItemSizeLocal}px`,
				paddingInlineStart: r ? `calc(var(--a_select_virtual_group_indent) * ${r})` : void 0,
				...a
			},
			tag: "div",
			type: "text"
		}), _ = ({ item: e, index: t, groupLabels: n, posinset: r, isGroup: i, ...a }, o) => i ? g(a, o) : D(l, {
			key: e[S],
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
			virtualGroupLabels: n,
			virtualIndex: t,
			virtualItemSize: this.virtualItemSizeLocal,
			virtualPosinset: r,
			virtualItemsCount: this.virtualItemsCount,
			virtualStyle: o,
			onChangeModelValue: this.onChangeModelValue
		}, this.$slots), v = () => {
			let e = this.virtualItemSizeLocal, t = [...this.virtualWindowItems.map((t) => ({
				...t,
				top: this.virtualBlockTop + (t.index - this.virtualWindowItems[0].index) * e
			})), ...this.virtualPinnedItems].sort((e, t) => e.index - t.index);
			return D("div", {
				ref: "virtualListRef",
				class: "a_select__virtual",
				style: { height: `${this.virtualTotalHeight}px` },
				onFocusin: this.onFocusinVirtual,
				onFocusout: this.onFocusoutVirtual
			}, t.map((e) => _(e, {
				position: "absolute",
				top: `${e.top}px`,
				insetInline: 0
			})));
		}, y = () => p ? D("div", { class: "a_select__invalid_entries" }, [
			h && D("div", {
				class: "a_select__divider",
				"aria-hidden": !0
			}),
			D(f, {
				id: `${this.htmlIdLocal}_invalid_label`,
				alwaysTranslate: this.alwaysTranslate,
				class: "text-muted",
				tag: "strong",
				text: "_A_SELECT_GROUP_INVALID_ENTRIES_"
			}),
			D("div", {
				class: "text-muted",
				role: "group",
				"aria-labelledby": `${this.htmlIdLocal}_invalid_label`
			}, [...this.invalidDataSort.map((e, t) => D(l, {
				key: e[S],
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
		return D("div", {
			...this.$attrs,
			class: this.class,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [D("div", { class: ["a_form_element__parent", {
			a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
			a_select__parent_has_error_icon: this.hasErrorIcon,
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_not_empty: this.isModelValue || this.isOpen
		}] }, [
			this.label && D(ee, {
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
			D(a, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			D("div", { class: "a_form_element" }, [D("div", {
				id: this.containerId,
				ref: "ui_select",
				class: "a_select"
			}, [
				this.isCloseableValues ? D("div", {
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
					this.hasErrorIcon ? D(s, {
						icon: this.errorIcon,
						class: "a_input__icon_error a_select__error_icon"
					}) : "",
					this.isModelValue && D("ul", { class: "a_select__ul_closeable" }, [O(this.modelValueMultiselectFiltered, this.countMultiselect).map((e, t) => D(d, {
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
					}, this.$slots)), this.isModelLengthLimitExceeded && D(d, {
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
					D("div", {
						...m,
						ref: "buttonRef",
						class: "a_select__combobox"
					}, [this.$slots.fixedPlaceholder ? this.$slots.fixedPlaceholder({
						dataKeyByKeyId: this.dataKeyByKeyIdLocal,
						modelValue: this.modelValue
					}) : this.isModelValue ? D(f, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_sr_only",
						tag: "span",
						text: "_A_SELECT_SELECTED_{{count}}_",
						extra: { count: this.modelValueLength }
					}) : D(f, {
						tag: "span",
						text: this.placeholder
					})]),
					this.hasCaret ? D("span", { class: "a_caret" }, [D(s, { icon: this.caretIcon })]) : ""
				]) : D("div", {
					...m,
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
					this.hasErrorIcon ? D(s, {
						icon: this.errorIcon,
						class: "a_input__icon_error a_select__error_icon"
					}) : "",
					this.$slots.fixedPlaceholder ? this.$slots.fixedPlaceholder({
						dataKeyByKeyId: this.dataKeyByKeyIdLocal,
						modelValue: this.modelValue
					}) : this.isModelValue ? this.isMultiselect ? this.isSelectionCloseable ? D("ul", { class: "a_select__ul_closeable" }, [O(this.modelValueMultiselectFiltered, this.countMultiselect).map((e, t) => D(d, {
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
					}, this.$slots)), this.isModelLengthLimitExceeded && D(d, {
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
					})]) : D("span", { class: "a_select__value__label" }, [this.isModelLengthLimitExceeded ? D(f, {
						alwaysTranslate: this.alwaysTranslate,
						text: "_A_SELECT_SELECTED_{{count}}_",
						extra: { count: this.modelValueLength }
					}) : this.modelValueMultiselectFiltered.map((e, t) => D("span", { key: t }, [D("span", null, t === 0 ? "" : ", "), D(u, {
						alwaysTranslate: this.alwaysTranslate,
						data: this.dataKeyByKeyIdLocal[e] || {},
						labelNotFound: this.labelNotFound,
						showNotFound: this.showNotFound,
						slotName: this.slotName
					}, this.$slots)]))]) : D(u, {
						alwaysTranslate: this.alwaysTranslate,
						data: this.dataKeyByKeyIdLocal[this.modelValue] || {},
						class: "a_select__value__label",
						labelNotFound: this.labelNotFound,
						showNotFound: this.showNotFound,
						slotName: this.slotName
					}, this.$slots) : D(f, {
						tag: "span",
						text: this.placeholder
					}),
					this.hasCaret ? D("span", { class: "a_caret" }, [D(s, { icon: this.caretIcon })]) : ""
				]),
				D(T, {
					to: this.popperContainerIdSelector,
					disabled: !this.inBody
				}, [D("div", {
					ref: "menuParentRef",
					id: this.idForList,
					style: this.isOpen ? "" : "display: none;",
					"aria-hidden": !this.isOpen
				}, [D("div", {
					ref: "menuRef",
					class: [
						"a_select_menu",
						{ a_select_menu_by_content: this.menuWidthType === "by_content" },
						this.selectMenuClass,
						this.search || this.searchOutsideOrApi ? this.classMenuSearch : void 0
					],
					onClick: (e) => e.stopPropagation()
				}, [
					this.searchOutsideOrApi && D("div", { class: "a_select__search" }, [D("form", { onSubmit: this.onSearchOutside }, [D("div", { class: "a_select__search__group" }, [D(c, {
						alwaysTranslate: this.alwaysTranslate,
						label: "_A_SELECT_SEARCH_",
						inputClass: "a_select__element_clickable",
						modelValue: this.modelSearchOutside,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearchOutside
					}), D(n, {
						alwaysTranslate: this.alwaysTranslate,
						"aria-disabled": this.loadingSearchApi,
						disabled: this.disabledLocal,
						class: "a_btn a_btn_primary a_select__element_clickable",
						type: "submit",
						iconLeft: j,
						loadingAlign: "left"
					})])])]),
					this.search && D("div", {
						class: "a_select__search",
						onKeydown: this.onKeydownSearch
					}, [D(c, {
						alwaysTranslate: this.alwaysTranslate,
						label: "_A_SELECT_SEARCH_",
						inputClass: "a_select__element_clickable",
						modelValue: this.modelSearch,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearch
					})]),
					(this.searchOutsideOrApi || this.search) && D("div", {
						class: "a_select__divider",
						"aria-hidden": !0
					}),
					D("div", {
						ref: "menuChildRef",
						class: "a_select_menu__child"
					}, [
						this.isMultiselect && this.isSelectAll && D("div", {
							class: ["a_select__menu__link a_select__menu__link_selected a_select__element_clickable", { a_select__menu__link_disabled: this.disabledLocal }],
							disabled: this.disabledLocalAttribut,
							"aria-disabled": this.disabledLocal ? "true" : void 0,
							role: "button",
							tabindex: "-1",
							onClick: this.onSelectAll,
							onKeydown: this.onKeydownSelectAll
						}, [D("span", { class: "a_select__menu__link__icon_box" }, [D(s, { icon: A })]), D(f, {
							html: this.textSelectAll,
							tag: "span"
						})]),
						this.isMultiselect && this.isDeselectAll && D("div", {
							class: ["a_select__menu__link a_select__menu__link_selected a_select__element_clickable", { a_select__menu__link_disabled: this.disabled }],
							disabled: this.disabledAttribut,
							"aria-disabled": this.disabled ? "true" : void 0,
							role: "button",
							tabindex: "-1",
							onClick: this.onDeselectAll,
							onKeydown: this.onKeydownDeselectAll
						}, [D("span", { class: "a_select__menu__link__icon_box" }, [D(s, { icon: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n  <path d=\"M3.5 3.5l9 9M12.5 3.5l-9 9\"/>\n</svg>" })]), D(f, {
							html: this.textDeselectAll,
							tag: "span"
						})]),
						this.isDividerSelectDeselectVisible && D("div", {
							class: "a_select__divider",
							"aria-hidden": !0
						}),
						this.loadingLocal || this.loadingSearchApi ? D(t, { skeleton: w(this.skeleton, {
							title: !1,
							rows: 1
						}) }) : "",
						D("div", {
							id: this.idForListbox,
							class: "a_select__listbox",
							role: "listbox",
							"aria-labelledby": this.ariaLabelledby,
							"aria-multiselectable": this.isMultiselect ? "true" : void 0
						}, [
							!!this.dataSelectedVisible.length && D("div", { class: "a_select__selected_first" }, [...this.hasKeyGroup ? [D(e, {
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
							}, this.$slots)] : this.dataSelectedVisible.map((e, t) => D(l, {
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
							!!this.dataSelectedVisible.length && !!this.dataOptionsWithoutSelectedVisible.length && D("div", {
								class: "a_select__divider",
								"aria-hidden": !0
							}),
							this.isMultiselect && this.exclusiveOptionWithoutSelected && D("div", {}, [D(l, {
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
							!!this.dataExtraWithoutSelected.length && D("div", {}, [...this.hasKeyGroup ? [D(e, {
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
							}, this.$slots)] : this.dataExtraWithoutSelected.map((e, t) => D(l, {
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
							}, this.$slots)), !!this.dataWithoutSelectedVisible.length && !this.hasNotElementsExtraWithSearch && !this.hasNotElementsExclusiveWithSearch && D("div", {
								class: "a_select__divider",
								"aria-hidden": !0
							})]),
							D("div", {}, this.hasKeyGroup && !this.isVirtualActive ? [D(e, {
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
							}, this.$slots)] : [this.isVirtualActive ? v() : D("div", {}, [...this.validDataSort.map((e, t) => D(l, {
								key: e[S],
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
							y()
						]),
						!this.dataWithoutSelected.length && !this.dataExtraWithoutSelected.length && !this.exclusiveOptionWithoutSelected && !this.dataSelected.length || this.hasNotElementsWithSearch ? D(f, {
							alwaysTranslate: this.alwaysTranslate,
							class: "a_form__not_elements",
							text: "_A_SELECT_HAS_NOT_ELEMENTS_WITH_SEARCH_"
						}) : ""
					])
				])])]),
				D("span", {
					class: "a_sr_only",
					"aria-live": "polite"
				}, this.searchStatusText)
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
export { M as default };
