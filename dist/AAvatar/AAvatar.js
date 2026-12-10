import e from "../AIcon/AIcon.js";
import t from "./compositionAPI/AttributesAPI.js";
import n from "./compositionAPI/ColorAPI.js";
import r from "./compositionAPI/ImageAPI.js";
import i from "./compositionAPI/SizeAPI.js";
import a from "../filters/filterInitials.js";
import { AVATAR_COLORS_ALL as o, AVATAR_SHAPES as s, AVATAR_SIZES as c, AVATAR_STATUSES as l } from "./const/index.js";
import "./utils/icons.js";
import { getPropDefault as u } from "../plugins/AComponentsPlugin.js";
import { computed as d, h as f, toRef as p } from "vue";
import { isNumber as m } from "lodash-es";
// src/AAvatar/AAvatar.js
var h = {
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
			default: () => u({
				componentName: "AAvatar",
				propName: "color",
				defaultValue: "auto"
			}),
			validator: (e) => o.indexOf(e) !== -1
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
			default: () => u({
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
			validator: (e) => s.indexOf(e) !== -1
		},
		size: {
			type: [String, Number],
			required: !1,
			default: void 0,
			validator: (e) => m(e) || c.indexOf(e) !== -1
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
			validator: (e) => l.indexOf(e) !== -1
		},
		statusText: {
			type: String,
			required: !1,
			default: void 0
		},
		tag: {
			type: String,
			required: !1,
			default: () => u({
				componentName: "AAvatar",
				propName: "tag",
				defaultValue: "span"
			})
		}
	},
	emits: ["error"],
	setup(e, o) {
		let s = p(e, "initials"), c = p(e, "initialsLimit"), l = p(e, "name"), { shapeLocal: u, sizeClass: f, sizeStyle: m } = i(e), { colorClass: h } = n(e), { isImageVisible: g, onImageError: _ } = r(e, o), { attributes: v } = t(e);
		return {
			attributes: v,
			colorClass: h,
			initialsLocal: d(() => s.value || a(l.value, { limit: c.value })),
			isImageVisible: g,
			onImageError: _,
			shapeLocal: u,
			sizeClass: f,
			sizeStyle: m
		};
	},
	render() {
		let t;
		return t = this.$slots.default ? this.$slots.default() : this.isImageVisible ? f("img", {
			class: "a_avatar__image",
			src: this.src,
			alt: "",
			onError: this.onImageError
		}) : this.initialsLocal ? f("span", { class: "a_avatar__initials" }, this.initialsLocal) : f(e, {
			class: "a_avatar__icon",
			icon: this.icon || "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n  <path d=\"M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5 6s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1z\"/>\n</svg>"
		}), f(this.tag, {
			class: [
				"a_avatar",
				this.sizeClass,
				this.colorClass,
				`a_avatar_${this.shapeLocal}`,
				{ a_avatar_with_image: this.isImageVisible }
			],
			style: this.sizeStyle,
			...this.attributes
		}, [t, this.status && f("span", {
			class: ["a_avatar__status", `a_avatar__status_${this.status}`],
			"aria-hidden": "true"
		})]);
	}
};
export { h as default };
