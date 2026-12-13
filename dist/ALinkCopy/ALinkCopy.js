import e from "../AButton/AButton.js";
import t from "../ALink/ALink.js";
import n from "./compositionAPI/CopyAPI.js";
import { h as r } from "vue";
//#region src/ALinkCopy/ALinkCopy.js
var i = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-copy\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z\"/>\n</svg>", a = {
	name: "ALinkCopy",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		buttonOptions: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		buttonPosition: {
			type: String,
			required: !1,
			default: "right",
			validator: (e) => ["right", "left"].indexOf(e) !== -1
		},
		class: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		classDefault: {
			type: String,
			required: !1,
			default: "a_btn_group"
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		linkOptions: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		textCopy: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	setup() {
		let { copyText: e, linkRef: t } = n();
		return {
			copyText: e,
			linkRef: t
		};
	},
	render() {
		let n = r(e, {
			alwaysTranslate: this.alwaysTranslate,
			class: "a_btn a_btn_secondary",
			disabled: this.disabled,
			iconLeft: i,
			textScreenReader: "_A_LINK_COPY_BTN_TITLE_",
			title: "_A_LINK_COPY_BTN_TITLE_",
			onClick: this.copyText,
			...this.buttonOptions
		}, this.$slots?.button);
		return r("div", {
			class: [this.classDefault, this.class],
			role: "group"
		}, [
			this.buttonPosition === "left" && n,
			r(t, {
				ref: "linkRef",
				alwaysTranslate: this.alwaysTranslate,
				disabled: this.disabled,
				...this.linkOptions
			}, this.$slots?.link),
			this.buttonPosition === "right" && n
		]);
	}
};
//#endregion
export { a as default };
