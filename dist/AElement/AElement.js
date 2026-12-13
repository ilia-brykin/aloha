import e from "../AIcon/AIcon.js";
import t from "../ATranslation/compositionAPI/AriaLabelAPI.js";
import n, { getTranslationContent as r } from "../ATranslation/compositionAPI/MissingTranslationAPI.js";
import i from "../ATranslation/ATranslation.js";
import a from "../ASpinner/ASpinner.js";
import o from "./compositionAPI/AttributesAPI.js";
import s from "./compositionAPI/ClickAPI.js";
import c from "../const/placements.js";
import l from "./compositionAPI/ComponentLocalAPI.js";
import u from "./compositionAPI/DisabledAPI.js";
import d from "./compositionAPI/HtmlTitleAPI.js";
import f from "./compositionAPI/KeydownAPI.js";
import p from "./compositionAPI/LoadingAPI.js";
import m from "./compositionAPI/RouterLinkAPI.js";
import h from "./compositionAPI/SwitchAPI.js";
import g from "./compositionAPI/TagAPI.js";
import _ from "./compositionAPI/TextAPI.js";
import v from "./compositionAPI/TitleAPI.js";
import y from "../ui/compositionApi/UIExcludeRenderAttributesAPI.js";
import { h as b } from "vue";
import { isInteger as x, isString as S, uniqueId as C } from "lodash-es";
//#region src/AElement/AElement.js
var w = {
	name: "AElement",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		ariaDisabled: {
			type: Boolean,
			required: !1,
			default: void 0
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
			default: () => C("a_element_")
		},
		isSwitch: {
			type: Boolean,
			required: !1,
			default: void 0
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
		modelSwitch: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		prevent: {
			type: Boolean,
			required: !1,
			default: void 0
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
		tabindex: {
			type: [Number, String],
			required: !1,
			default: void 0
		},
		tag: {
			type: String,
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
			validator: (e) => c.indexOf(e) !== -1
		},
		titleZIndex: {
			type: [Number, String],
			required: !1,
			default: "auto",
			validator: (e) => S(e) ? e === "auto" : x(e)
		},
		to: {
			type: [Object, String],
			required: !1,
			default: void 0
		},
		type: {
			type: String,
			required: !0,
			default: "text",
			validator: (e) => [
				"button",
				"submit",
				"reset",
				"link",
				"text"
			].indexOf(e) !== -1
		}
	},
	emits: ["click"],
	setup(e, i) {
		let { attributesToExcludeFromRender: a } = y(e), { isRouterLink: c } = m(e), { disabledLocal: b } = u(e), { tagLocal: x } = g(e, { isRouterLink: c }), { toHrefAttributes: S, typeAttribut: C } = o(e, {
			isRouterLink: c,
			tagLocal: x
		}), { isLoadingLeft: w, isLoadingRight: T } = p(e), { isTextOrHtmlVisible: E, isTextOrHtmlScreenReaderVisible: D } = _(e), { isTitleScreenReaderFallback: O, isTitleVisible: k } = v(e, {
			isTextOrHtmlScreenReaderVisible: D,
			isTextOrHtmlVisible: E
		}), { onClick: A } = s(e, i), { componentLocal: j } = l(e, { tagLocal: x }), { elementRef: M, htmlTitleAttributes: N } = d(e, { tagLocal: x }), { ariaLabelAttributes: P } = t(e), { isSwitchActive: F, switchClass: I } = h(e), { onKeydown: L } = f(e, i), { hasMissingTranslation: R } = n(e, { values: () => [
			r(e),
			e.textBefore,
			e.textAfter,
			r({
				text: e.textScreenReader,
				safeHtml: e.safeHtmlScreenReader,
				html: e.htmlScreenReader
			}),
			e.title,
			e.ariaLabel
		] });
		return {
			hasMissingTranslation: R,
			ariaLabelAttributes: P,
			attributesToExcludeFromRender: a,
			componentLocal: j,
			disabledLocal: b,
			elementRef: M,
			htmlTitleAttributes: N,
			isLoadingLeft: w,
			isLoadingRight: T,
			isSwitchActive: F,
			isTextOrHtmlScreenReaderVisible: D,
			isTextOrHtmlVisible: E,
			isTitleScreenReaderFallback: O,
			isTitleVisible: k,
			onClick: A,
			onKeydown: L,
			switchClass: I,
			tagLocal: x,
			toHrefAttributes: S,
			typeAttribut: C
		};
	},
	render() {
		return this.hasMissingTranslation ? null : b(this.componentLocal, {
			...this.$attrs,
			...this.htmlTitleAttributes,
			...this.ariaLabelAttributes,
			...this.toHrefAttributes,
			ref: "elementRef",
			id: this.id,
			class: [
				this.classDefault,
				this.switchClass,
				this.class,
				{ [this.classDisabled]: this.ariaDisabled }
			],
			type: this.typeAttribut,
			tabindex: this.tabindex,
			disabled: this.disabledLocal,
			"aria-disabled": this.ariaDisabled,
			"aria-pressed": this.isSwitchActive,
			isAllRowsSelected: void 0,
			onClick: this.onClick,
			onKeydown: this.onKeydown,
			...this.attributes,
			...this.attributesToExcludeFromRender
		}, {
			default: () => [
				!this.isTitleHtml && this.isTitleVisible ? b(i, {
					tag: "span",
					alwaysTranslate: this.alwaysTranslate,
					"aria-hidden": !0,
					class: ["a_position_absolute_all", this.classDefaultHidden],
					title: this.title,
					extra: this.extra,
					style: { zIndex: this.titleZIndex },
					...this.titleAttributes
				}) : "",
				this.isTextOrHtmlScreenReaderVisible ? b(i, {
					alwaysTranslate: this.alwaysTranslate,
					class: ["a_sr_only", this.classDefaultHidden],
					tag: "span",
					text: this.textScreenReader,
					html: this.htmlScreenReader,
					safeHtml: this.safeHtmlScreenReader,
					extra: this.extra
				}) : this.isTitleScreenReaderFallback && !this.$slots.default ? b(i, {
					alwaysTranslate: this.alwaysTranslate,
					class: ["a_sr_only", this.classDefaultHidden],
					tag: "span",
					text: this.isTitleHtml ? void 0 : this.title,
					safeHtml: this.isTitleHtml ? this.title : void 0,
					extra: this.extra
				}) : "",
				this.$slots.buttonPrepend ? this.$slots.buttonPrepend({ extraData: this.extraData }) : "",
				this.isLoadingLeft ? b(a, { class: ["a_button__spinner_left", this.loadingClass] }) : "",
				b(e, {
					icon: this.iconLeft,
					iconTag: this.iconTag,
					class: ["a_button__icon_left", this.iconClass],
					...this.iconAttributes
				}),
				this.$slots.default ? this.$slots.default({ extraData: this.extraData }) : "",
				this.isTextOrHtmlVisible ? b(i, {
					alwaysTranslate: this.alwaysTranslate,
					"aria-hidden": this.textAriaHidden,
					class: this.textClass,
					extra: this.extra,
					html: this.html,
					safeHtml: this.safeHtml,
					tag: this.textTag,
					text: this.text,
					textAfter: this.textAfter,
					textBefore: this.textBefore
				}) : "",
				b(e, {
					icon: this.iconRight,
					iconTag: this.iconTag,
					class: ["a_button__icon_right", this.iconClass],
					...this.iconAttributes
				}),
				this.isLoadingRight ? b(a, { class: ["a_button__spinner_right", this.loadingClass] }) : "",
				this.$slots.buttonAppend ? this.$slots.buttonAppend({ extraData: this.extraData }) : ""
			],
			title: !this.isTitleHtml || !this.title && !this.$slots.buttonTitle ? () => "" : () => [this.isTitleVisible ? b(i, {
				alwaysTranslate: this.alwaysTranslate,
				html: this.title,
				tag: "span",
				extra: this.extra
			}) : "", this.$slots.buttonTitle ? this.$slots.buttonTitle({ extraData: this.extraData }) : ""]
		});
	}
};
//#endregion
export { w as default };
