import e from "./ASkeletonItem/ASkeletonItem.js";
import t from "../ATranslation/ATranslation.js";
import n from "./compositionAPI/ThrottleAPI.js";
import { getPropDefault as r } from "../plugins/AComponentsPlugin.js";
import { h as i } from "vue";
import { times as a } from "lodash-es";
// src/ASkeleton/ASkeleton.js
var o = {
	name: "ASkeleton",
	props: {
		animated: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASkeleton",
				propName: "animated",
				defaultValue: !0
			})
		},
		avatar: {
			type: Boolean,
			required: !1
		},
		count: {
			type: Number,
			required: !1,
			default: 1
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		loading: {
			type: Boolean,
			required: !1,
			default: !0
		},
		rowHeight: {
			type: [String, Number],
			required: !1,
			default: () => r({
				componentName: "ASkeleton",
				propName: "rowHeight"
			})
		},
		rows: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "ASkeleton",
				propName: "rows",
				defaultValue: 3
			})
		},
		tag: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASkeleton",
				propName: "tag",
				defaultValue: "div"
			})
		},
		text: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASkeleton",
				propName: "text",
				defaultValue: "_A_SKELETON_LOADING_"
			})
		},
		throttle: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "ASkeleton",
				propName: "throttle",
				defaultValue: 0
			})
		},
		title: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	setup(e) {
		let { isSkeletonVisible: t } = n(e);
		return { isSkeletonVisible: t };
	},
	render() {
		if (!this.loading) return this.$slots.default?.();
		if (!this.isSkeletonVisible) return null;
		let n = () => i("div", { class: "a_skeleton__default" }, [this.avatar && i(e, {
			class: "a_skeleton__avatar",
			variant: "circle"
		}), i("div", { class: "a_skeleton__paragraph" }, [this.title && i(e, {
			class: "a_skeleton__title",
			variant: "heading"
		}), ...a(this.rows, (t) => i(e, {
			key: t,
			class: "a_skeleton__row",
			height: this.rowHeight
		}))])]);
		return i(this.tag, {
			class: ["a_skeleton", { a_skeleton_animated: this.animated }],
			"aria-busy": "true"
		}, [i(t, {
			tag: "span",
			class: "a_sr_only",
			role: "status",
			text: this.text,
			extra: this.extra
		}), ...a(Math.max(1, this.count), (e) => i("div", {
			key: e,
			class: "a_skeleton__group",
			"aria-hidden": "true"
		}, this.$slots.template ? this.$slots.template({ index: e }) : n()))]);
	}
};
export { o as default };
