import e from "./compositionAPI/AriaLabelAPI.js";
import t from "./compositionAPI/AttributesAPI.js";
import n from "./compositionAPI/HtmlAPI.js";
import r from "./compositionAPI/MissingTranslationAPI.js";
import i from "./compositionAPI/PlaceholderAPI.js";
import a from "./compositionAPI/RestAttributesAPI.js";
import o from "./compositionAPI/TextAPI.js";
import s from "./compositionAPI/TextAfterBeforeAPI.js";
import c from "./compositionAPI/TitleAPI.js";
import { h as l } from "vue";
//#region src/ATranslation/ATranslation.js
var u = {
	name: "ATranslation",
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
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		hideWithoutTranslation: {
			type: Boolean,
			required: !1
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
		placeholder: {
			type: [
				String,
				Number,
				Object
			],
			required: !1,
			default: void 0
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
		tag: {
			type: String,
			required: !1,
			default: "div"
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
			default: ""
		},
		textBefore: {
			type: [
				String,
				Number,
				Object
			],
			required: !1,
			default: ""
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
		}
	},
	setup(l) {
		let { hasTextAfter: u, hasTextBefore: d, textAfterForCurrentDevice: f, textBeforeForCurrentDevice: p } = s(l), { hasText: m, textLocalOptions: h } = o(l), { hasHtml: g, hasSafeHtml: _, htmlLocalOptions: v, htmlLocalWithBeforeAndAfter: y } = n(l, {
			hasTextAfter: u,
			hasTextBefore: d,
			textAfterForCurrentDevice: f,
			textBeforeForCurrentDevice: p
		}), { titleLocalOptions: b } = c(l), { hasPlaceholder: x, placeholderAttributes: S } = i(l), { ariaLabelAttributes: C, hasAriaLabel: w } = e(l), { attributesLocal: T, hasAttributesLocal: E } = t({
			htmlLocalOptions: v,
			textLocalOptions: h,
			titleLocalOptions: b
		}), { hasRestAttributes: D } = a({
			hasAriaLabel: w,
			hasAttributesLocal: E,
			hasPlaceholder: x,
			hasTextAfter: u,
			hasTextBefore: d
		}), { hasMissingTranslation: O } = r(l, { values: () => [
			m.value ? l.text : _.value ? l.safeHtml : l.html,
			l.textBefore,
			l.textAfter,
			l.title,
			l.placeholder,
			l.ariaLabel
		] });
		return {
			ariaLabelAttributes: C,
			attributesLocal: T,
			hasMissingTranslation: O,
			hasText: m,
			hasTextAfter: u,
			hasTextBefore: d,
			hasHtml: g,
			hasRestAttributes: D,
			hasSafeHtml: _,
			htmlLocalWithBeforeAndAfter: y,
			placeholderAttributes: S,
			textAfterForCurrentDevice: f,
			textBeforeForCurrentDevice: p,
			textLocalOptions: h
		};
	},
	render() {
		return this.hasMissingTranslation ? null : this.hasText ? l(this.tag, {
			...this.attributesLocal,
			...this.ariaLabelAttributes,
			...this.placeholderAttributes
		}, [
			this.textBeforeForCurrentDevice,
			this.textLocalOptions.text,
			this.$slots.default && this.$slots.default(),
			this.textAfterForCurrentDevice
		]) : this.hasSafeHtml || this.hasHtml ? l(this.tag, {
			...this.attributesLocal,
			...this.ariaLabelAttributes,
			...this.placeholderAttributes,
			innerHTML: this.htmlLocalWithBeforeAndAfter
		}) : (this.hasRestAttributes || this.$slots.default) && l(this.tag, {
			...this.attributesLocal,
			...this.ariaLabelAttributes,
			...this.placeholderAttributes
		}, [
			this.textBeforeForCurrentDevice,
			this.$slots.default && this.$slots.default(),
			this.textAfterForCurrentDevice
		]);
	}
};
//#endregion
export { u as default };
