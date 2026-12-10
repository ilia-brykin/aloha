import e from "../AAvatar/AAvatar.js";
import { getTranslatedText as t } from "../ATranslation/compositionAPI/UtilsAPI.js";
import { AVATAR_GROUP_KEY as n, AVATAR_SHAPES as r, AVATAR_SIZES as i } from "../AAvatar/const/index.js";
import { Comment as a, Fragment as o, computed as s, h as c, provide as l, toRef as u } from "vue";
import { isNumber as d } from "lodash-es";
// src/AAvatarGroup/AAvatarGroup.js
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
			validator: (e) => r.indexOf(e) !== -1
		},
		size: {
			type: [String, Number],
			required: !1,
			default: void 0,
			validator: (e) => d(e) || i.indexOf(e) !== -1
		},
		tag: {
			type: String,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let r = u(e, "label"), i = u(e, "shape"), a = u(e, "size");
		return l(n, {
			shape: i,
			size: a
		}), { labelTranslated: s(() => r.value ? t({ placeholder: r.value }) : void 0) };
	},
	render() {
		let n = f(this.$slots.default?.()), r = this.max > 0 && n.length > this.max, i = r ? n.slice(0, this.max) : n, a = n.length - i.length;
		return c(this.tag, {
			class: "a_avatar_group",
			role: "group",
			"aria-label": this.labelTranslated
		}, [...i, r && c(e, {
			class: "a_avatar_group__more",
			color: "gray",
			initials: `+${a}`,
			alt: t({
				placeholder: this.moreText,
				extra: { count: a }
			})
		})]);
	}
};
export { p as default };
