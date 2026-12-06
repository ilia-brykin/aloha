import e from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import t from "../../AElement/AElement.js";
import n from "../AErrorsText/AErrorsText.js";
import r from "../AFormHelpText/AFormHelpText.js";
import i from "../AFormLabelDescription/AFormLabelDescription.js";
import { typesContainer as a } from "../const/AUiTypes.js";
import o from "../AFormReadonly/AFormReadonly.js";
import { AFormPluginOptions as s } from "../../plugins/AFormPlugin.js";
import c, { getHtmlId as l } from "../compositionApi/UiAPI.js";
import u from "../compositionApi/UiStyleHideAPI.js";
import d from "../ACheckbox/compositionAPI/AttributesAPI.js";
import f from "../compositionApi/UiCollapseAPI.js";
import p from "../compositionApi/UiTextAfterLabelAPI.js";
import m from "../compositionApi/UiModelDependenciesProvideAPI.js";
import h from "../AUiComponents.js";
import g from "../AGroup/AGroup.js";
import _ from "./compositionAPI/ModelAPI.js";
import v from "./compositionAPI/ReadonlyAPI.js";
import { Fragment as y, h as b, resolveComponent as x, toRef as S } from "vue";
import { cloneDeep as C, get as w, isNil as T, isUndefined as E, uniqueId as D } from "lodash-es";
//#region src/ui/AFieldset/AFieldset.js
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
	setup(t, n) {
		m(S(t, "modelValue"));
		let { attributesToExcludeFromRender: r } = e(t), i = () => ({
			...h,
			group: g,
			fieldset: x("AFieldset"),
			...s.components,
			...s.containerComponents
		}), { componentStyleHide: a } = u(t), { textAfterLabel: o } = p(t), { ariaDescribedbyLocal: l, errorsId: y, helpTextId: b, htmlIdLocal: C, isErrors: w, labelDescriptionId: T } = c(t, n), { onUpdateModelLocal: E } = _(t, n), D = ({ item: e, dataKeyByKeyId: t }) => {
			n.emit("updateData", {
				item: e,
				dataKeyByKeyId: t
			});
		}, { groupId: O } = d(t, { htmlIdLocal: C }), { iconCollapse: k, initIsCollapsedLocal: A, isCollapsedLocal: j, titleCollapse: M, toggleCollapse: N } = f(t, n), { classColumnsReadonly: P } = v(t);
		return A(), {
			ariaDescribedbyLocal: l,
			attributesToExcludeFromRender: r,
			classColumnsReadonly: P,
			componentStyleHide: a,
			componentTypesMapping: i,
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
			textAfterLabel: o,
			titleCollapse: M,
			toggleCollapse: N
		};
	},
	render() {
		if (!this.isRender) return null;
		let e = [
			b(i, {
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
					let n = a.value[e.type], r;
					T(e.classColumn) ? r = this.classColumnDefault : e.classColumn && (r = e.classColumn);
					let i = this.componentTypesMapping()[e.type], o = this.useFlatErrors ? w(this.errorsAll, e.id) : w(this.errors, e.id), s;
					n && (s = C(this.parentId), this.skipOwnIdInModelPath || s.push(this.id));
					let c = n && !this.useFlatModel || !n ? w(this.modelValue, e.id) : this.modelValue, u = t;
					return this.useHtmlIdAsKey && (u = l({
						id: e.id,
						idPrefix: e.idPrefix || this.idPrefix,
						htmlId: e.htmlId
					})), b(y, { key: u }, [b(i, {
						alwaysTranslate: this.alwaysTranslate,
						modelValue: c,
						modelAll: n ? this.modelAll : void 0,
						modelDependencies: this.modelValue,
						errors: o,
						errorsAll: n ? this.errorsAll : void 0,
						parentId: s,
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
		return this.readonly ? b(o, {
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
		}, () => e) : b("div", {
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
				this.label || this.labelScreenReader ? b(t, {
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
				this.collapsible ? b(t, {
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
				}, e)
			]),
			b(r, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && b(n, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { O as default };
