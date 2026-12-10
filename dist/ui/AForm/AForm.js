import e from "../AErrors/AErrors.js";
import t from "../ARequired/ARequired.js";
import n from "./compositionAPI/HideAPI.js";
import r from "./compositionAPI/ModelAPI.js";
import i from "./compositionAPI/RequiredAPI.js";
import a from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import o from "../compositionApi/UiModelDependenciesProvideAPI.js";
import { getHtmlId as s } from "../compositionApi/UiAPI.js";
import c from "../AUiComponents.js";
import l from "../AUiContainerComponents.js";
import { AFormPluginOptions as u } from "../../plugins/AFormPlugin.js";
import { typesContainer as d } from "../const/AUiTypes.js";
import { h as f } from "vue";
import { get as p, isNil as m, isUndefined as h } from "lodash-es";
// src/ui/AForm/AForm.js
var g = {
	name: "AForm",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		classColumns: {
			type: [String, Object],
			required: !1,
			default: "a_columns a_columns_count_12 a_columns_gap_2"
		},
		classColumnDefault: {
			type: [String, Object],
			required: !1,
			default: "a_column a_column_12"
		},
		data: {
			type: Array,
			required: !0
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		errors: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		isHide: {
			type: Boolean,
			required: !1
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isRequired: {
			type: Boolean,
			required: !1
		},
		modelValue: {
			type: Object,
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
		showErrors: {
			type: Boolean,
			required: !1,
			default: !0
		},
		showRequiredText: {
			type: Boolean,
			required: !1,
			default: !0
		},
		tag: {
			type: String,
			required: !1,
			default: "form"
		},
		textRequired: {
			type: String,
			required: !1,
			default: void 0
		},
		textErrorHeader: {
			type: String,
			required: !1,
			default: void 0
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
		"update:modelValue",
		"change",
		"submit"
	],
	setup(e, t) {
		let { attributesToExcludeFromRender: s } = a(e), { modelValueLocal: d, onUpdateModelLocal: f } = r(e, t);
		o(d);
		let { styleFormHide: p } = n(e), { isRequiredLocal: m } = i(e);
		return {
			onSubmit: (e) => {
				e.preventDefault(), t.emit("submit", e);
			},
			attributesToExcludeFromRender: s,
			componentTypesMapping: () => ({
				...c,
				...l,
				...u.components,
				...u.containerComponents
			}),
			isRequiredLocal: m,
			modelValueLocal: d,
			onUpdateModelLocal: f,
			styleFormHide: p
		};
	},
	render() {
		return this.isRender ? f(this.tag, {
			class: "a_form",
			style: this.styleFormHide,
			onSubmit: this.tag === "form" ? this.onSubmit : void 0
		}, [
			this.$slots.formPrepend ? this.$slots.formPrepend() : "",
			this.showRequiredText && this.isRequiredLocal ? f(t, { text: this.textRequired }) : "",
			this.$slots.formPrependAfterRequired ? this.$slots.formPrependAfterRequired() : "",
			this.showErrors ? f(e, {
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				closable: !1,
				optionsList: this.data,
				idPrefix: this.idPrefix,
				textErrorHeader: this.textErrorHeader,
				useFlatErrors: this.useFlatErrors
			}) : "",
			f("div", { class: this.classColumns }, [
				this.$slots.formDataPrepend ? this.$slots.formDataPrepend() : "",
				...this.data.map((e, t) => {
					let n = d.value[e.type], r;
					m(e.classColumn) ? r = this.classColumnDefault : e.classColumn && (r = e.classColumn);
					let i = this.componentTypesMapping()[e.type], a = n && !this.useFlatModel || !n ? p(this.modelValueLocal, e.id) : this.modelValueLocal, o = t;
					return this.useHtmlIdAsKey && (o = s({
						id: e.id,
						idPrefix: e.idPrefix || this.idPrefix,
						htmlId: e.htmlId
					})), f(i, {
						key: o,
						alwaysTranslate: this.alwaysTranslate,
						modelValue: a,
						modelAll: n ? this.modelValueLocal : void 0,
						modelDependencies: this.modelValueLocal,
						class: r,
						errors: this.errors[e.id],
						errorsAll: n ? this.errors : void 0,
						useFlatErrors: n ? this.useFlatErrors : void 0,
						useFlatModel: n ? this.useFlatModel : void 0,
						idPrefix: this.idPrefix,
						excludeRenderAttributes: this.excludeRenderAttributes,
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
						readonlyDefault: "readonlyDefault" in e && !h(e.readonlyDefault) ? e.readonlyDefault : this.readonlyDefault,
						classColumn: void 0,
						...this.attributesToExcludeFromRender
					}, this.$slots);
				}),
				this.$slots.formDataAppend ? this.$slots.formDataAppend() : ""
			]),
			this.$slots.formAppend ? this.$slots.formAppend() : ""
		]) : null;
	}
};
export { g as default };
