import e from "../../directives/ASafeHtml.js";
import t from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import n from "../compositionApi/UiStyleHideAPI.js";
import r from "../mixins/UiDependenciesMixinProps.js";
import { h as i, withDirectives as a } from "vue";
//#region src/ui/ATemplate/ATemplate.js
var o = {
	name: "ATemplate",
	inheritAttrs: !1,
	mixins: [r],
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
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
		helpText: {
			type: String,
			required: !1
		},
		html: {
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
			default: void 0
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
		labelScreenReader: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		modelValue: { required: !1 },
		options: {
			type: [
				String,
				Number,
				Object,
				Array,
				Boolean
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
			default: !1
		},
		slotName: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	setup(e) {
		let { attributesToExcludeFromRender: r } = t(e), { componentStyleHide: i } = n(e);
		return {
			attributesToExcludeFromRender: r,
			componentStyleHide: i
		};
	},
	render() {
		return this.isRender ? i("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			...this.attributesToExcludeFromRender
		}, [this.$slots[this.slotName] ? i("div", { class: ["a_template", this.readonly && this.readonlyValueParentClass] }, this.$slots[this.slotName]({
			options: this.options,
			props: this.$props
		})) : "", this.html ? a(i("div", { class: ["a_template", this.readonly && this.readonlyValueParentClass] }), [[e, this.html]]) : ""]) : null;
	}
};
//#endregion
export { o as default };
