import e from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import { typesContainer as t } from "../const/AUiTypes.js";
import { AFormPluginOptions as n } from "../../plugins/AFormPlugin.js";
import { getHtmlId as r } from "../compositionApi/UiAPI.js";
import i from "../AErrors/AErrors.js";
import a from "../compositionApi/UiModelDependenciesProvideAPI.js";
import o from "../ARequired/ARequired.js";
import s from "./compositionAPI/HideAPI.js";
import c from "./compositionAPI/ModelAPI.js";
import l from "./compositionAPI/RequiredAPI.js";
import u from "../AUiContainerComponents.js";
import d from "../AUiComponents.js";
import { h as f } from "vue";
import { get as p, isNil as m, isUndefined as h } from "lodash-es";
//#region src/ui/AForm/AForm.js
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
	setup(t, r) {
		let { attributesToExcludeFromRender: i } = e(t), { modelValueLocal: o, onUpdateModelLocal: f } = c(t, r);
		a(o);
		let { styleFormHide: p } = s(t), { isRequiredLocal: m } = l(t);
		return {
			onSubmit: (e) => {
				e.preventDefault(), r.emit("submit", e);
			},
			attributesToExcludeFromRender: i,
			componentTypesMapping: () => ({
				...d,
				...u,
				...n.components,
				...n.containerComponents
			}),
			isRequiredLocal: m,
			modelValueLocal: o,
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
			this.showRequiredText && this.isRequiredLocal ? f(o, { text: this.textRequired }) : "",
			this.$slots.formPrependAfterRequired ? this.$slots.formPrependAfterRequired() : "",
			this.showErrors ? f(i, {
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
				...this.data.map((e, n) => {
					let i = t.value[e.type], a;
					m(e.classColumn) ? a = this.classColumnDefault : e.classColumn && (a = e.classColumn);
					let o = this.componentTypesMapping()[e.type], s = i && !this.useFlatModel || !i ? p(this.modelValueLocal, e.id) : this.modelValueLocal, c = n;
					return this.useHtmlIdAsKey && (c = r({
						id: e.id,
						idPrefix: e.idPrefix || this.idPrefix,
						htmlId: e.htmlId
					})), f(o, {
						key: c,
						alwaysTranslate: this.alwaysTranslate,
						modelValue: s,
						modelAll: i ? this.modelValueLocal : void 0,
						modelDependencies: this.modelValueLocal,
						class: a,
						errors: this.errors[e.id],
						errorsAll: i ? this.errors : void 0,
						useFlatErrors: i ? this.useFlatErrors : void 0,
						useFlatModel: i ? this.useFlatModel : void 0,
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
//#endregion
export { g as default };
