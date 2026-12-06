import e from "../const/placements.js";
import t from "../AElement/AElement.js";
import n from "../AButton/compositionAPI/EmitsAPI.js";
import { h as r } from "vue";
import { isInteger as i, isString as a, uniqueId as o } from "lodash-es";
//#region src/ALink/ALink.js
var s = {
	name: "ALink",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		ariaLabel: {
			type: [
				String,
				Number,
				Object
			],
			required: !1,
			default: void 0
		},
		attributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		class: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		classDefault: {
			type: String,
			required: !1,
			default: "a_element"
		},
		classDefaultHidden: {
			type: String,
			required: !1,
			default: "a_element__hidden"
		},
		classDisabled: {
			type: String,
			required: !1,
			default: "disabled"
		},
		disabled: {
			type: Boolean,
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
		extraData: {
			type: [
				String,
				Number,
				Boolean,
				Array,
				Object,
				Date,
				Function,
				Symbol,
				null,
				void 0
			],
			required: !1,
			default: void 0
		},
		href: {
			type: String,
			required: !1,
			default: void 0
		},
		hideWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		html: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		htmlScreenReader: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		iconAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		iconClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		iconLeft: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		iconRight: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		iconTag: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !1,
			default: () => o("a_link_")
		},
		isTitleHtml: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		loading: {
			type: Boolean,
			required: !1,
			default: !1
		},
		loadingAlign: {
			type: String,
			required: !1,
			default: "right",
			validator: (e) => ["right", "left"].indexOf(e) !== -1
		},
		loadingClass: {
			type: [String, Object],
			required: !1,
			default: "a_spinner_small"
		},
		preventKeyboardRepeat: {
			type: Boolean,
			required: !1,
			default: !1
		},
		safeHtml: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		safeHtmlScreenReader: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		stop: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		target: {
			type: String,
			required: !1,
			default: void 0
		},
		text: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		textAfter: {
			type: [
				String,
				Number,
				Object
			],
			required: !1,
			default: void 0
		},
		textAriaHidden: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		textBefore: {
			type: [
				String,
				Number,
				Object
			],
			required: !1,
			default: void 0
		},
		textClass: {
			type: String,
			required: !1,
			default: void 0
		},
		textScreenReader: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		textTag: {
			type: String,
			required: !1,
			default: "span"
		},
		title: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		titleAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		titlePlacement: {
			type: String,
			required: !1,
			default: "top",
			validator: (t) => e.indexOf(t) !== -1
		},
		titleZIndex: {
			type: [Number, String],
			required: !1,
			default: "auto",
			validator: (e) => a(e) ? e === "auto" : i(e)
		},
		to: {
			type: [Object, String],
			required: !1,
			default: void 0
		}
	},
	emits: ["click"],
	setup(e, t) {
		let { clickEmit: r } = n(e, t);
		return { clickEmit: r };
	},
	render() {
		return r(t, {
			...this.$attrs,
			...this.$props,
			type: "link",
			onClick: this.clickEmit
		}, this.$slots);
	}
};
//#endregion
export { s as default };
