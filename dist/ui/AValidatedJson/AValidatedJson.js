import e from "../../ATranslation/ATranslation.js";
import { AKeyId as t } from "../../const/AKeys.js";
import n from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import r from "../../AElement/AElement.js";
import i from "../AErrorsText/AErrorsText.js";
import a from "../compositionApi/UiAPI.js";
import o from "../compositionApi/UiStyleHideAPI.js";
import s from "../mixins/UiDependenciesMixinProps.js";
import c from "../AOneCheckbox/AOneCheckbox.js";
import l from "./AValidatedJsonModalCreateOrUpdate/AValidatedJsonModalCreateOrUpdate.js";
import u from "./AValidatedJsonItem/AValidatedJsonItem.js";
import d from "./compositionAPI/AttributesAPI.js";
import f from "./compositionAPI/ChildrenAPI.js";
import p from "./compositionAPI/EventsAPI.js";
import m from "./compositionAPI/JsonModeAPI.js";
import h from "./compositionAPI/ListModeAPI.js";
import g from "./compositionAPI/ModelAPI.js";
import _ from "./compositionAPI/SingleModeAPI.js";
import v from "./compositionAPI/TranslateAPI.js";
import y from "../AFieldset/AFieldset.js";
import { h as b } from "vue";
import { uniqueId as x } from "lodash-es";
//#region src/ui/AValidatedJson/AValidatedJson.js
var S = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-plus\" viewBox=\"0 0 16 16\">\n  <path d=\"M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4\"/>\n</svg>", C = {
	name: "AValidatedJson",
	inheritAttrs: !1,
	mixins: [s],
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		children: {
			type: Array,
			required: !1,
			default: () => []
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		deactivateOrdering: {
			type: Boolean,
			required: !1
		},
		deactivatePreview: {
			type: Boolean,
			required: !1
		},
		hidePosition: {
			type: Boolean,
			required: !1
		},
		elementLabel: {
			type: String,
			required: !1,
			default: "_A_VALIDATED_JSON_ELEMENTS_"
		},
		elementTemplate: {
			type: String,
			required: !1,
			default: "{{ elementLabel }}"
		},
		errors: {
			type: [
				String,
				Array,
				Object
			],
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
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		sortId: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => x("a_validated_json_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		isHide: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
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
		mode: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => [
				"list",
				"json",
				"single"
			].includes(e)
		},
		modeOptions: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelAll: {
			type: Object,
			required: !1,
			default: void 0
		},
		modelValue: {
			type: [
				String,
				Number,
				Boolean,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		options: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		readonly: {
			type: Boolean,
			required: !1,
			default: void 0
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
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		showReadonlyChildren: {
			type: Boolean,
			required: !1,
			default: !1
		},
		typedBaseId: {
			type: String,
			required: !1,
			default: void 0
		},
		typedChildren: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		uniqueChildrenIds: {
			type: Array,
			required: !1,
			default: () => []
		},
		valueKey: {
			type: String,
			required: !1,
			default: void 0
		},
		useFlatErrors: {
			type: Boolean,
			required: !1,
			default: !1
		},
		useFlatModel: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, t) {
		let { attributesToExcludeFromRender: r } = n(e), { componentStyleHide: i } = o(e), { ariaDescribedbyLocal: s, errorsId: c, helpTextId: l, htmlIdLocal: u, isErrors: y } = a(e, t), { onChange: b, checkUndefinedValue: x } = g(e, t), { elementLabelTranslated: S } = v(e), { btnIdAdd: C } = d(e, { htmlIdLocal: u }), { blur: w, focus: T, open: E } = p(t), { childrenFiltered: D } = f(e), { initSingleModeModelCheckbox: O, singleModeChildren: k, singleModeDataFormCheckbox: A } = _(e, {
			childrenFiltered: D,
			htmlIdLocal: u,
			onChange: b
		}), { closeModalCreateListMode: j, deleteListMode: M, isModalCreateListModeVisible: N, getListModeErrors: P, listModeItems: F, moveListMode: I, modelListMode: L, openModalCreateListMode: R, updateListMode: z } = h(e, t, { htmlIdLocal: u }), { closeModalCreateJsonMode: B, deleteJsonMode: V, isModelJsonModeEmpty: H, isModalCreateJsonModeVisible: U, modelJsonMode: W, modelJsonModeSorted: G, openModalCreateJsonMode: K, updateJsonMode: q } = m(e, t, { htmlIdLocal: u });
		return O(), {
			childrenFiltered: D,
			blur: w,
			focus: T,
			deleteListMode: M,
			updateListMode: z,
			open: E,
			closeModalCreateListMode: j,
			isModalCreateListModeVisible: N,
			getListModeErrors: P,
			listModeItems: F,
			modelListMode: L,
			modelJsonModeSorted: G,
			btnIdAdd: C,
			elementLabelTranslated: S,
			singleModeChildren: k,
			singleModeDataFormCheckbox: A,
			moveListMode: I,
			openModalCreateListMode: R,
			ariaDescribedbyLocal: s,
			attributesToExcludeFromRender: r,
			checkUndefinedValue: x,
			componentStyleHide: i,
			errorsId: c,
			helpTextId: l,
			htmlIdLocal: u,
			isErrors: y,
			closeModalCreateJsonMode: B,
			deleteJsonMode: V,
			isModelJsonModeEmpty: H,
			isModalCreateJsonModeVisible: U,
			modelJsonMode: W,
			openModalCreateJsonMode: K,
			updateJsonMode: q,
			onChange: b
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.mode === "single") return b(y, {
			...this.$attrs,
			alwaysTranslate: this.alwaysTranslate,
			children: this.singleModeChildren,
			dependencies: this.dependencies,
			disabled: this.disabled,
			errors: this.errors,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			htmlId: this.htmlId,
			id: this.id,
			idPrefix: this.htmlIdLocal,
			isHide: this.isHide,
			isRender: this.isRender,
			label: this.label,
			labelClass: this.labelClass,
			labelDescription: this.labelDescription,
			hideLabelDescriptionWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
			labelScreenReader: this.labelScreenReader,
			modelAll: this.modelAll,
			modelDependencies: this.modelDependencies,
			modelValue: this.modelValue,
			readonly: this.readonly,
			readonlyValueParentClass: this.readonlyValueParentClass,
			required: this.required,
			skipOwnIdInModelPath: !0,
			slotNamePrepend: `singlePrepend_${this.id}`,
			useFlatErrors: this.useFlatErrors,
			useFlatModel: this.useFlatModel,
			change: this.onChange
		}, {
			[`singlePrepend_${this.id}`]: this.required ? void 0 : () => b(c, this.singleModeDataFormCheckbox),
			...this.$slots
		});
		if (this.mode === "list") return b(y, {
			...this.$attrs,
			id: this.htmlIdLocal,
			class: ["a_validated_json a_validated_json_list", this.$attrs.class],
			dependencies: this.dependencies,
			errors: this.errors ? "_A_VALIDATED_JSON_ERROR_FIELDSET_" : void 0,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			isHide: this.isHide,
			isRender: this.isRender,
			label: this.label,
			labelClass: this.labelClass,
			labelDescription: this.labelDescription,
			hideLabelDescriptionWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
			labelScreenReader: this.labelScreenReader,
			modelDependencies: this.modelDependencies,
			required: this.required,
			slotName: `slotAppend_${this.id}`
		}, { [`slotAppend_${this.id}`]: () => b("div", { class: "a_column a_column_12" }, [
			b("ul", { class: ["a_list_group", this.readonly && this.readonlyValueParentClass] }, [this.modelListMode.length > 0 ? this.listModeItems.map((e, t) => b(u, {
				key: t,
				children: this.childrenFiltered,
				deactivateOrdering: this.deactivateOrdering,
				deactivatePreview: this.deactivatePreview,
				elementLabel: this.elementLabelTranslated,
				elementTemplate: this.elementTemplate,
				errors: this.getListModeErrors(t),
				hidePosition: this.hidePosition,
				isLast: t === this.modelListMode.length - 1,
				mode: this.mode,
				modelAll: this.listModeItems,
				modelIndex: t,
				modelItem: e,
				parentHtmlId: this.htmlIdLocal,
				parentId: this.id,
				readonly: this.readonly,
				readonlyValueParentClass: this.readonlyValueParentClass,
				typedBaseId: this.typedBaseId,
				typedChildren: this.typedChildren,
				uniqueChildrenIds: this.uniqueChildrenIds,
				useFlatModel: this.useFlatModel,
				onDelete: this.deleteListMode,
				onMove: this.moveListMode,
				onUpdate: this.updateListMode
			})) : b(e, {
				class: "a_list_group__item",
				tag: "li",
				text: "_A_VALIDATED_JSON_NO_ELEMENTS_"
			}), this.readonly ? "" : b("li", { class: "a_list_group__item" }, [b(r, {
				id: this.btnIdAdd,
				class: "a_btn a_btn_secondary test_add a_width_100",
				disabled: this.disabled,
				extra: { elementLabel: this.elementLabelTranslated },
				iconLeft: S,
				text: "_A_VALIDATED_JSON_NO_ELEMENTS_ADD_ELEMENT_{{elementLabel}}_",
				type: "button",
				onClick: this.openModalCreateListMode
			})])]),
			this.isErrors && b(i, {
				id: this.errorsId,
				errors: this.errors,
				errorsClass: this.errorsClass
			}),
			this.isModalCreateListModeVisible ? b(l, {
				children: this.childrenFiltered,
				close: this.closeModalCreateListMode,
				elementLabelTranslated: this.elementLabelTranslated,
				isCreate: !0,
				mode: "list",
				modelAll: this.listModeItems,
				typedBaseId: this.typedBaseId,
				typedChildren: this.typedChildren,
				uniqueChildrenIds: this.uniqueChildrenIds
			}) : ""
		]) });
		if (this.mode === "json") return b(y, {
			...this.$attrs,
			id: this.htmlIdLocal,
			class: ["a_validated_json a_validated_json_json", this.$attrs.class],
			dependencies: this.dependencies,
			extra: this.extra,
			errors: this.errors ? "_A_VALIDATED_JSON_ERROR_FIELDSET_" : void 0,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			isHide: this.isHide,
			isRender: this.isRender,
			label: this.label,
			labelClass: this.labelClass,
			labelDescription: this.labelDescription,
			hideLabelDescriptionWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
			labelScreenReader: this.labelScreenReader,
			modelDependencies: this.modelDependencies,
			required: this.required,
			slotName: "slotAppend"
		}, { slotAppend: () => b("div", { class: "a_column a_column_12" }, [
			b("ul", { class: ["a_list_group", this.readonly && this.readonlyValueParentClass] }, [this.isModelJsonModeEmpty ? b(e, {
				class: "a_list_group__item",
				tag: "li",
				text: "_A_VALIDATED_JSON_NO_ELEMENTS_"
			}) : this.modelJsonModeSorted.map((e, n) => b(u, {
				key: n,
				children: this.childrenFiltered,
				deactivateOrdering: !0,
				deactivatePreview: this.deactivatePreview,
				elementLabel: this.elementLabelTranslated,
				elementTemplate: this.elementTemplate,
				errors: this.errors?.[e[t]],
				hidePosition: this.hidePosition,
				keyId: this.keyId,
				mode: this.mode,
				modelAll: this.modelJsonModeSorted,
				modelIndex: n,
				modelItem: e,
				parentHtmlId: this.htmlIdLocal,
				parentId: this.id,
				readonly: this.readonly,
				readonlyValueParentClass: this.readonlyValueParentClass,
				typedBaseId: this.typedBaseId,
				typedChildren: this.typedChildren,
				uniqueChildrenIds: this.uniqueChildrenIds,
				useFlatModel: this.useFlatModel,
				onDelete: this.deleteJsonMode,
				onUpdate: this.updateJsonMode
			})), this.readonly ? "" : b("li", { class: "a_list_group__item" }, [b(r, {
				id: this.btnIdAdd,
				class: "a_btn a_btn_secondary test_add a_width_100",
				disabled: this.disabled,
				extra: { elementLabel: this.elementLabelTranslated },
				iconLeft: S,
				text: "_A_VALIDATED_JSON_NO_ELEMENTS_ADD_ELEMENT_{{elementLabel}}_",
				type: "button",
				onClick: this.openModalCreateJsonMode
			})])]),
			this.isErrors && b(i, {
				id: this.errorsId,
				errors: this.errors,
				errorsClass: this.errorsClass
			}),
			this.isModalCreateJsonModeVisible ? b(l, {
				children: this.childrenFiltered,
				close: this.closeModalCreateJsonMode,
				elementLabelTranslated: this.elementLabelTranslated,
				isCreate: !0,
				keyId: this.keyId,
				mode: "json",
				modelAll: this.modelJsonModeSorted,
				typedBaseId: this.typedBaseId,
				typedChildren: this.typedChildren,
				uniqueChildrenIds: this.uniqueChildrenIds
			}) : ""
		]) });
	}
};
//#endregion
export { C as default };
