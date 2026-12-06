import e from "../ATranslation/ATranslation.js";
import { h as t } from "vue";
//#region src/ASkipLink/ASkipLink.js
var n = {
	name: "ASkipLink",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		targetId: {
			type: String,
			required: !1,
			default: "main"
		},
		text: {
			type: String,
			required: !1,
			default: "_A_SKIP_LINK_TEXT_"
		}
	},
	methods: { skip(e) {
		let t = document.getElementById(this.targetId);
		t && (e.preventDefault(), t.hasAttribute("tabindex") || (t.setAttribute("tabindex", "-1"), t.addEventListener("blur", () => t.removeAttribute("tabindex"), { once: !0 })), t.focus(), t.scrollIntoView?.());
	} },
	render() {
		return t("a", {
			class: "a_skip_link",
			href: `#${this.targetId}`,
			onClick: this.skip
		}, [t(e, {
			alwaysTranslate: this.alwaysTranslate,
			extra: this.extra,
			tag: "span",
			text: this.text
		})]);
	}
};
//#endregion
export { n as default };
