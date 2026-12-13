import e from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import t from "../AErrorsText/AErrorsText.js";
import n from "../AFormHelpText/AFormHelpText.js";
import { typesContainer as r } from "../const/AUiTypes.js";
import i from "../ALabel/ALabel.js";
import { AFormPluginOptions as a } from "../../plugins/AFormPlugin.js";
import o, { getHtmlId as s } from "../compositionApi/UiAPI.js";
import c from "../compositionApi/UiStyleHideAPI.js";
import l from "./compositionAPI/SpecificTypeAPI.js";
import u from "../compositionApi/UiModelDependenciesProvideAPI.js";
import d from "../AUiComponents.js";
import { computed as f, h as p, toRef as m } from "vue";
import { cloneDeep as h, get as g, isFunction as _, isNil as v, set as y, uniqueId as b } from "lodash-es";
//#region src/ui/AGroup/AGroup.js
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
	setup(t, n) {
		u(m(t, "modelValue"));
		let { attributesToExcludeFromRender: r } = e(t), i = () => ({
			...d,
			...a.components,
			...a.containerComponents
		}), { componentStyleHide: p } = c(t), { ariaDescribedbyLocal: g, changeModel: v, clearModel: b, errorsId: x, helpTextId: S, htmlIdLocal: C, isErrors: w } = o(t, n), T = m(t, "change"), E = m(t, "id"), D = m(t, "modelAll"), O = m(t, "modelValue"), k = m(t, "parentId"), A = m(t, "useFlatModel"), j = ({ currentModel: e, id: t, item: r, model: i, props: a, component: o, fullModel: s }) => {
			if (s) {
				let c = h(s);
				n.emit("update:modelValue", c), T.value({
					currentModel: e,
					id: t,
					item: r,
					fullModel: c,
					model: i,
					props: a
				}), _(o.change) && o.change({
					currentModel: e,
					id: t,
					item: r,
					fullModel: c,
					model: i,
					props: a
				});
				return;
			}
			let c = A.value ? h(O.value || {}) : h(D.value || {});
			if (A.value) y(c, t, h(i));
			else {
				let e = [
					...k.value,
					E.value,
					t
				].join(".");
				y(c, e, h(i));
			}
			n.emit("update:modelValue", c), T.value({
				currentModel: e,
				id: t,
				item: r,
				fullModel: c,
				model: i,
				props: a
			}), _(o.change) && o.change({
				currentModel: e,
				id: t,
				item: r,
				fullModel: c,
				model: i,
				props: a
			});
		}, M = ({ item: e, dataKeyByKeyId: t }) => {
			n.emit("updateData", {
				item: e,
				dataKeyByKeyId: t
			});
		}, N = m(t, "children"), P = m(t, "idPrefix"), F = f(() => N.value[0] || {}), I = f(() => s({
			id: F.value.id,
			idPrefix: F.value.idPrefix || P.value,
			htmlId: F.value.htmlId
		})), { specificAttributes: L } = l(t);
		return {
			ariaDescribedbyLocal: g,
			attributesToExcludeFromRender: r,
			changeModel: v,
			clearModel: b,
			componentStyleHide: p,
			componentTypesMapping: i,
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
			}, [p("div", { class: [this.classColumns, this.readonly && this.readonlyValueParentClass] }, [this.firstChild.label && p(i, {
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
				let n = r.value[e.type], i;
				v(e.classColumn) ? i = this.classColumnDefault : e.classColumn && (i = e.classColumn);
				let a;
				e.isHide && (a = "display: none;");
				let o = this.componentTypesMapping()[e.type], c = this.useFlatErrors ? g(this.errorsAll, e.id) : g(this.errors, e.id), l;
				n && (l = h(this.parentId), l.push(this.id));
				let u = n && !this.useFlatModel || !n ? g(this.modelValue, e.id) : this.modelValue, d = t;
				return this.useHtmlIdAsKey && (d = s({
					id: e.id,
					idPrefix: e.idPrefix || this.idPrefix,
					htmlId: e.htmlId
				})), p("div", {
					key: d,
					class: i,
					style: a
				}, [p(o, {
					alwaysTranslate: this.alwaysTranslate,
					modelAll: n ? this.modelAll : void 0,
					modelValue: u,
					modelDependencies: this.modelValue,
					errors: c,
					errorsAll: n ? this.errorsAll : void 0,
					parentId: l,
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
			p(n, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && p(t, {
				class: "a_px_3",
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		]) : null;
	}
};
//#endregion
export { x as default };
