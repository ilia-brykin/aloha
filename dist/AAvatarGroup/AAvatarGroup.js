import { getTranslatedText as e } from "../ATranslation/compositionAPI/UtilsAPI.js";
import { AVATAR_GROUP_KEY as t, AVATAR_SHAPES as n, AVATAR_SIZES as r } from "../AAvatar/const/index.js";
import i from "../AAvatar/AAvatar.js";
import { Comment as a, Fragment as o, computed as s, h as c, provide as l, toRef as u } from "vue";
import { isNumber as d } from "lodash-es";
//#region src/AAvatarGroup/AAvatarGroup.js
var f = (e) => {
	let t = [];
	return (e || []).forEach((e) => {
		e.type !== a && (e.type === o ? t.push(...f(e.children)) : t.push(e));
	}), t;
}, p = {
	name: "AAvatarGroup",
	props: {
		label: {
			type: String,
			required: !1,
			default: void 0
		},
		max: {
			type: Number,
			required: !1,
			default: void 0
		},
		moreText: {
			type: String,
			required: !1,
			default: "_A_AVATAR_GROUP_MORE_{{count}}_"
		},
		shape: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => n.indexOf(e) !== -1
		},
		size: {
			type: [String, Number],
			required: !1,
			default: void 0,
			validator: (e) => d(e) || r.indexOf(e) !== -1
		},
		tag: {
			type: String,
			required: !1,
			default: "div"
		}
	},
	setup(n) {
		let r = u(n, "label"), i = u(n, "shape"), a = u(n, "size");
		return l(t, {
			shape: i,
			size: a
		}), { labelTranslated: s(() => r.value ? e({ placeholder: r.value }) : void 0) };
	},
	render() {
		let t = f(this.$slots.default?.()), n = this.max > 0 && t.length > this.max, r = n ? t.slice(0, this.max) : t, a = t.length - r.length;
		return c(this.tag, {
			class: "a_avatar_group",
			role: "group",
			"aria-label": this.labelTranslated
		}, [...r, n && c(i, {
			class: "a_avatar_group__more",
			color: "gray",
			initials: `+${a}`,
			alt: e({
				placeholder: this.moreText,
				extra: { count: a }
			})
		})]);
	}
};
//#endregion
export { p as default };
