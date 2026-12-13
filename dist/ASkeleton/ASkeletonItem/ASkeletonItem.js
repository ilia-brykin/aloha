import { computed as e, h as t, toRef as n } from "vue";
import { isNumber as r } from "lodash-es";
//#region src/ASkeleton/ASkeletonItem/ASkeletonItem.js
var i = [
	"text",
	"heading",
	"circle",
	"rect",
	"button",
	"input",
	"image"
], a = (e) => r(e) ? `${e}px` : e, o = {
	name: "ASkeletonItem",
	props: {
		height: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		tag: {
			type: String,
			required: !1,
			default: "span"
		},
		variant: {
			type: String,
			required: !1,
			default: "text",
			validator: (e) => i.indexOf(e) !== -1
		},
		width: {
			type: [String, Number],
			required: !1,
			default: void 0
		}
	},
	setup(t) {
		let r = n(t, "height"), i = n(t, "width");
		return { style: e(() => {
			let e = {};
			return i.value !== void 0 && i.value !== "" && (e.width = a(i.value)), r.value !== void 0 && r.value !== "" && (e.height = a(r.value)), e;
		}) };
	},
	render() {
		return t(this.tag, {
			class: ["a_skeleton__item", `a_skeleton__item_${this.variant}`],
			style: this.style,
			"aria-hidden": "true"
		});
	}
};
//#endregion
export { i as SKELETON_ITEM_VARIANTS, o as default };
