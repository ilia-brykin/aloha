import e from "../AErrorsText/AErrorsText.js";
import t from "../AFormHelpText/AFormHelpText.js";
import n from "../ALabel/ALabel.js";
import r from "./compositionAPI/SpecificTypeAPI.js";
import i from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import a, { getHtmlId as o } from "../compositionApi/UiAPI.js";
import s from "../compositionApi/UiModelDependenciesProvideAPI.js";
import c from "../compositionApi/UiStyleHideAPI.js";
import l from "../AUiComponents.js";
import { AFormPluginOptions as u } from "../../plugins/AFormPlugin.js";
import { typesContainer as d } from "../const/AUiTypes.js";
import { computed as f, h as p, toRef as m } from "vue";
import { cloneDeep as h, get as g, isFunction as _, isNil as v, set as y, uniqueId as b } from "lodash-es";
// src/ui/AGroup/AGroup.js
var x = {
	name: "AGroup",
	inheritAttrs: !1,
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
		classColumnDefault: {
			type: [String, Object],
			required: !1,
			default: "a_column a_column_6 a_column_12_touch"
		},
		classColumns: {
			type: [String, Object],
			required: !1,
			default: "a_columns a_columns_count_12 a_columns_gap_2"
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
			default: () => b("a_group_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		inputClass: {
			type: [String, Object],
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
		labelScreenReader: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		modelAll: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelValue: {
			type: [
				String,
				Number,
				Array,
				Object,
				Boolean
			],
			required: !1,
			default: void 0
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
		"blur",
		"focus",
		"update:modelValue",
		"updateData"
	],
	setup(e, t) {
		s(m(e, "modelValue"));
		let { attributesToExcludeFromRender: n } = i(e), d = () => ({
			...l,
			...u.components,
			...u.containerComponents
		}), { componentStyleHide: p } = c(e), { ariaDescribedbyLocal: g, changeModel: v, clearModel: b, errorsId: x, helpTextId: S, htmlIdLocal: C, isErrors: w } = a(e, t), T = m(e, "change"), E = m(e, "id"), D = m(e, "modelAll"), O = m(e, "modelValue"), k = m(e, "parentId"), A = m(e, "useFlatModel"), j = ({ currentModel: e, id: n, item: r, model: i, props: a, component: o, fullModel: s }) => {
			if (s) {
				let c = h(s);
				t.emit("update:modelValue", c), T.value({
					currentModel: e,
					id: n,
					item: r,
					fullModel: c,
					model: i,
					props: a
				}), _(o.change) && o.change({
					currentModel: e,
					id: n,
					item: r,
					fullModel: c,
					model: i,
					props: a
				});
				return;
			}
			let c = A.value ? h(O.value || {}) : h(D.value || {});
			if (A.value) y(c, n, h(i));
			else {
				let e = [
					...k.value,
					E.value,
					n
				].join(".");
				y(c, e, h(i));
			}
			t.emit("update:modelValue", c), T.value({
				currentModel: e,
				id: n,
				item: r,
				fullModel: c,
				model: i,
				props: a
			}), _(o.change) && o.change({
				currentModel: e,
				id: n,
				item: r,
				fullModel: c,
				model: i,
				props: a
			});
		}, M = ({ item: e, dataKeyByKeyId: n }) => {
			t.emit("updateData", {
				item: e,
				dataKeyByKeyId: n
			});
		}, N = m(e, "children"), P = m(e, "idPrefix"), F = f(() => N.value[0] || {}), I = f(() => o({
			id: F.value.id,
			idPrefix: F.value.idPrefix || P.value,
			htmlId: F.value.htmlId
		})), { specificAttributes: L } = r(e);
		return {
			ariaDescribedbyLocal: g,
			attributesToExcludeFromRender: n,
			changeModel: v,
			clearModel: b,
			componentStyleHide: p,
			componentTypesMapping: d,
			errorsId: x,
			firstChild: F,
			helpTextId: S,
			htmlIdFirstChild: I,
			htmlIdLocal: C,
			isErrors: w,
			onUpdateDataLocal: M,
			onUpdateModelLocal: j,
			specificAttributes: L
		};
	},
	render() {
		return this.isRender ? p("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			...this.attributesToExcludeFromRender
		}, [
			p("div", {
				id: this.htmlIdLocal,
				role: "group",
				tabindex: -1,
				class: [this.inputClass, { a_group_invalid: this.isErrors }],
				"aria-describedby": this.ariaDescribedbyLocal
			}, [p("div", { class: [this.classColumns, this.readonly && this.readonlyValueParentClass] }, [this.firstChild.label && p(n, {
				id: this.htmlIdFirstChild,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isError: !!this.errorsAll[this.firstChild.id],
				isLabelFloat: !1,
				label: this.label || this.firstChild.label,
				labelClass: this.labelClass || this.firstChild.labelClass || this.classColumnDefault,
				labelScreenReader: this.labelScreenReader || this.firstChild.labelScreenReader,
				required: this.required || this.firstChild.required,
				type: this.firstChild.type
			}), this.children.map((e, t) => {
				let n = d.value[e.type], r;
				v(e.classColumn) ? r = this.classColumnDefault : e.classColumn && (r = e.classColumn);
				let i;
				e.isHide && (i = "display: none;");
				let a = this.componentTypesMapping()[e.type], s = this.useFlatErrors ? g(this.errorsAll, e.id) : g(this.errors, e.id), c;
				n && (c = h(this.parentId), c.push(this.id));
				let l = n && !this.useFlatModel || !n ? g(this.modelValue, e.id) : this.modelValue, u = t;
				return this.useHtmlIdAsKey && (u = o({
					id: e.id,
					idPrefix: e.idPrefix || this.idPrefix,
					htmlId: e.htmlId
				})), p("div", {
					key: u,
					class: r,
					style: i
				}, [p(a, {
					alwaysTranslate: this.alwaysTranslate,
					modelAll: n ? this.modelAll : void 0,
					modelValue: l,
					modelDependencies: this.modelValue,
					errors: s,
					errorsAll: n ? this.errorsAll : void 0,
					parentId: c,
					idPrefix: this.idPrefix,
					onUpdateData: ({ dataKeyByKeyId: t }) => this.onUpdateDataLocal({
						item: e,
						dataKeyByKeyId: t
					}),
					readonlyValueParentClass: this.readonlyValueParentClass,
					...e,
					change: ({ currentModel: t, id: n, item: r, model: i, props: a }) => this.onUpdateModelLocal({
						currentModel: t,
						id: n,
						item: r,
						model: i,
						props: a,
						component: e
					}),
					readonly: this.readonly || e.readonly,
					disabled: this.disabled || e.disabled,
					...this.specificAttributes[e.id],
					label: t === 0 ? void 0 : e.label,
					slotAppend: void 0,
					classColumn: void 0,
					...this.attributesToExcludeFromRender
				}, this.$slots), e.slotAppend && this.$slots[e.slotAppend] ? this.$slots[e.slotAppend]({
					item: e,
					itemIndex: t
				}) : ""]);
			})])]),
			p(t, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && p(e, {
				class: "a_px_3",
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		]) : null;
	}
};
export { x as default };
