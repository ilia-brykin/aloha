import e from "../../AElement/AElement.js";
import t from "../AErrorsText/AErrorsText.js";
import n from "../AFormHelpText/AFormHelpText.js";
import r from "../AFormLabelDescription/AFormLabelDescription.js";
import i from "../AFormReadonly/AFormReadonly.js";
import a from "../AGroup/AGroup.js";
import o from "../ACheckbox/compositionAPI/AttributesAPI.js";
import s from "./compositionAPI/ModelAPI.js";
import c from "./compositionAPI/ReadonlyAPI.js";
import l from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import u, { getHtmlId as d } from "../compositionApi/UiAPI.js";
import f from "../compositionApi/UiCollapseAPI.js";
import p from "../compositionApi/UiModelDependenciesProvideAPI.js";
import m from "../compositionApi/UiStyleHideAPI.js";
import h from "../compositionApi/UiTextAfterLabelAPI.js";
import g from "../AUiComponents.js";
import { AFormPluginOptions as _ } from "../../plugins/AFormPlugin.js";
import { typesContainer as v } from "../const/AUiTypes.js";
import { Fragment as y, h as b, resolveComponent as x, toRef as S } from "vue";
import { cloneDeep as C, get as w, isNil as T, isUndefined as E, uniqueId as D } from "lodash-es";
// src/ui/AFieldset/AFieldset.js
var O = {
	name: "AFieldset",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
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
		children: {
			type: Array,
			required: !1,
			default: () => []
		},
		classColumnDefault: {
			type: [String, Object],
			required: !1,
			default: "a_column a_column_12"
		},
		classColumns: {
			type: [String, Object],
			required: !1,
			default: "a_columns a_columns_count_12"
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
			type: [
				String,
				Array,
				Object
			],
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
			default: () => D("a_fieldset_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		isCollapsed: {
			type: Boolean,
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
		labelTitle: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		modelAll: {
			type: Object,
			required: !1,
			default: void 0
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelValue: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		parentId: {
			type: Array,
			required: !1,
			default: () => []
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
			default: !1
		},
		skipOwnIdInModelPath: {
			type: Boolean,
			required: !1,
			default: !1
		},
		slotName: {
			type: String,
			required: !1,
			default: void 0
		},
		slotNamePrepend: {
			type: String,
			required: !1,
			default: void 0
		},
		texts: {
			type: Object,
			required: !1,
			default: () => ({
				collapseClose: "_A_FIELDSET_COLLAPSE_CLOSE_",
				collapseOpen: "_A_FIELDSET_COLLAPSE_OPEN_"
			})
		},
		useFlatErrors: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useFlatModel: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useHtmlIdAsKey: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: [
		"toggleCollapse",
		"updateData",
		"update:modelValue"
	],
	setup(e, t) {
		p(S(e, "modelValue"));
		let { attributesToExcludeFromRender: n } = l(e), r = () => ({
			...g,
			group: a,
			fieldset: x("AFieldset"),
			..._.components,
			..._.containerComponents
		}), { componentStyleHide: i } = m(e), { textAfterLabel: d } = h(e), { ariaDescribedbyLocal: v, errorsId: y, helpTextId: b, htmlIdLocal: C, isErrors: w, labelDescriptionId: T } = u(e, t), { onUpdateModelLocal: E } = s(e, t), D = ({ item: e, dataKeyByKeyId: n }) => {
			t.emit("updateData", {
				item: e,
				dataKeyByKeyId: n
			});
		}, { groupId: O } = o(e, { htmlIdLocal: C }), { iconCollapse: k, initIsCollapsedLocal: A, isCollapsedLocal: j, titleCollapse: M, toggleCollapse: N } = f(e, t), { classColumnsReadonly: P } = c(e);
		return A(), {
			ariaDescribedbyLocal: v,
			attributesToExcludeFromRender: n,
			classColumnsReadonly: P,
			componentStyleHide: i,
			componentTypesMapping: r,
			errorsId: y,
			groupId: O,
			helpTextId: b,
			htmlIdLocal: C,
			iconCollapse: k,
			isCollapsedLocal: j,
			isErrors: w,
			labelDescriptionId: T,
			onUpdateDataLocal: D,
			onUpdateModelLocal: E,
			textAfterLabel: d,
			titleCollapse: M,
			toggleCollapse: N
		};
	},
	render() {
		if (!this.isRender) return null;
		let a = [
			b(r, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra
			}),
			this.slotNamePrepend && this.$slots[this.slotNamePrepend] ? this.$slots[this.slotNamePrepend]({
				id: this.htmlIdLocal,
				props: this.$props
			}) : "",
			this.children.map((e, t) => {
				if (e.isRender !== !1) {
					let n = v.value[e.type], r;
					T(e.classColumn) ? r = this.classColumnDefault : e.classColumn && (r = e.classColumn);
					let i = this.componentTypesMapping()[e.type], a = this.useFlatErrors ? w(this.errorsAll, e.id) : w(this.errors, e.id), o;
					n && (o = C(this.parentId), this.skipOwnIdInModelPath || o.push(this.id));
					let s = n && !this.useFlatModel || !n ? w(this.modelValue, e.id) : this.modelValue, c = t;
					return this.useHtmlIdAsKey && (c = d({
						id: e.id,
						idPrefix: e.idPrefix || this.idPrefix,
						htmlId: e.htmlId
					})), b(y, { key: c }, [b(i, {
						alwaysTranslate: this.alwaysTranslate,
						modelValue: s,
						modelAll: n ? this.modelAll : void 0,
						modelDependencies: this.modelValue,
						errors: a,
						errorsAll: n ? this.errorsAll : void 0,
						parentId: o,
						idPrefix: this.idPrefix,
						onUpdateData: ({ dataKeyByKeyId: t }) => this.onUpdateDataLocal({
							item: e,
							dataKeyByKeyId: t
						}),
						class: r,
						readonlyValueParentClass: this.readonlyValueParentClass,
						...e,
						change: ({ currentModel: t, id: n, item: r, model: i, props: a, fullModel: o }) => this.onUpdateModelLocal({
							currentModel: t,
							id: n,
							item: r,
							model: i,
							props: a,
							component: e,
							fullModel: o
						}),
						readonly: this.readonly || e.readonly,
						readonlyDefault: "readonlyDefault" in e && !E(e.readonlyDefault) ? e.readonlyDefault : this.readonlyDefault,
						disabled: this.disabled || e.disabled,
						classColumn: void 0,
						slotAppend: void 0,
						...this.attributesToExcludeFromRender
					}, this.$slots), e.slotAppend && this.$slots[e.slotAppend] ? this.$slots[e.slotAppend]({
						item: e,
						itemIndex: t
					}) : ""]);
				}
			}),
			this.slotName && this.$slots[this.slotName] ? this.$slots[this.slotName]({
				id: this.htmlIdLocal,
				props: this.$props
			}) : ""
		];
		return this.readonly ? b(i, {
			...this.$attrs,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			collapsible: this.collapsible,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			isCollapsed: this.isCollapsed,
			label: this.label,
			labelClass: this.labelClass,
			labelScreenReader: this.labelScreenReader,
			required: this.required,
			style: this.componentStyleHide,
			type: "fieldset",
			valueParentClass: [this.classColumnsReadonly, this.readonlyValueParentClass]
		}, () => a) : b("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			...this.attributesToExcludeFromRender
		}, [b("div", { class: "a_form_element__parent" }, [
			b("fieldset", {
				id: this.htmlIdLocal,
				tabindex: -1,
				class: [
					"a_fieldset",
					this.classFieldset,
					{
						a_fieldset_invalid: this.isErrors,
						a_fieldset_no_border: !this.hasBorder,
						a_fieldset_collapsed: this.isCollapsedLocal,
						a_fieldset_collapsible: this.collapsible,
						a_fieldset_with_legend: this.label
					}
				],
				"aria-describedby": this.ariaDescribedbyLocal,
				...this.attributesFieldset
			}, [
				this.label || this.labelScreenReader ? b(e, {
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
					title: this.labelTitle || this.label,
					textScreenReader: this.labelScreenReader,
					textAfter: this.textAfterLabel
				}) : "",
				this.collapsible ? b(e, {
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
				b("div", {
					id: this.groupId,
					class: [this.classColumns, "a_fieldset__content"]
				}, a)
			]),
			b(n, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && b(t, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
export { O as default };
