import e from "../AIcon/AIcon.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import n from "./compositionAPI/AttributesAPI.js";
import { AVATAR_COLORS_ALL as r, AVATAR_SHAPES as i, AVATAR_SIZES as a, AVATAR_STATUSES as o } from "./const/index.js";
import s from "./compositionAPI/ColorAPI.js";
import c from "./compositionAPI/ImageAPI.js";
import l from "./compositionAPI/SizeAPI.js";
import u from "../filters/filterInitials.js";
import { Person as d } from "./utils/icons.js";
import { computed as f, h as p, toRef as m } from "vue";
import { isNumber as h } from "lodash-es";
//#region src/AAvatar/AAvatar.js
var g = {
	name: "AAvatar",
	props: {
		alt: {
			type: String,
			required: !1,
			default: void 0
		},
		color: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AAvatar",
				propName: "color",
				defaultValue: "auto"
			}),
			validator: (e) => r.indexOf(e) !== -1
		},
		decorative: {
			type: Boolean,
			required: !1
		},
		icon: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		initials: {
			type: String,
			required: !1,
			default: void 0
		},
		initialsLimit: {
			type: Number,
			required: !1,
			default: () => t({
				componentName: "AAvatar",
				propName: "initialsLimit",
				defaultValue: 2
			})
		},
		name: {
			type: String,
			required: !1,
			default: void 0
		},
		shape: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => i.indexOf(e) !== -1
		},
		size: {
			type: [String, Number],
			required: !1,
			default: void 0,
			validator: (e) => h(e) || a.indexOf(e) !== -1
		},
		src: {
			type: String,
			required: !1,
			default: void 0
		},
		status: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => o.indexOf(e) !== -1
		},
		statusText: {
			type: String,
			required: !1,
			default: void 0
		},
		tag: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AAvatar",
				propName: "tag",
				defaultValue: "span"
			})
		}
	},
	emits: ["error"],
	setup(e, t) {
		let r = m(e, "initials"), i = m(e, "initialsLimit"), a = m(e, "name"), { shapeLocal: o, sizeClass: d, sizeStyle: p } = l(e), { colorClass: h } = s(e), { isImageVisible: g, onImageError: _ } = c(e, t), { attributes: v } = n(e);
		return {
			attributes: v,
			colorClass: h,
			initialsLocal: f(() => r.value || u(a.value, { limit: i.value })),
			isImageVisible: g,
			onImageError: _,
			shapeLocal: o,
			sizeClass: d,
			sizeStyle: p
		};
	},
	render() {
		let t;
		return t = this.$slots.default ? this.$slots.default() : this.isImageVisible ? p("img", {
			class: "a_avatar__image",
			src: this.src,
			alt: "",
			onError: this.onImageError
		}) : this.initialsLocal ? p("span", { class: "a_avatar__initials" }, this.initialsLocal) : p(e, {
			class: "a_avatar__icon",
			icon: this.icon || d
		}), p(this.tag, {
			class: [
				"a_avatar",
				this.sizeClass,
				this.colorClass,
				`a_avatar_${this.shapeLocal}`,
				{ a_avatar_with_image: this.isImageVisible }
			],
			style: this.sizeStyle,
			...this.attributes
		}, [t, this.status && p("span", {
			class: ["a_avatar__status", `a_avatar__status_${this.status}`],
			"aria-hidden": "true"
		})]);
	}
};
//#endregion
export { g as default };
