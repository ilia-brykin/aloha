import e from "../AButton/AButton.js";
import t from "./compositionAPI/VisibleAPI.js";
import { getPropDefault as n } from "../plugins/AComponentsPlugin.js";
import { h as r } from "vue";
// src/ABackToTop/ABackToTop.js
var i = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5\"/></svg>", a = ["bottom-end", "bottom-start"], o = {
	name: "ABackToTop",
	props: {
		behavior: {
			type: String,
			required: !1,
			default: () => n({
				componentName: "ABackToTop",
				propName: "behavior",
				defaultValue: "smooth"
			}),
			validator: (e) => ["smooth", "auto"].includes(e)
		},
		buttonClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: () => n({
				componentName: "ABackToTop",
				propName: "buttonClass",
				defaultValue: "a_btn a_btn_secondary"
			})
		},
		offset: {
			type: Number,
			required: !1,
			default: () => n({
				componentName: "ABackToTop",
				propName: "offset",
				defaultValue: 300
			})
		},
		placement: {
			type: String,
			required: !1,
			default: () => n({
				componentName: "ABackToTop",
				propName: "placement",
				defaultValue: "bottom-end"
			}),
			validator: (e) => a.includes(e)
		},
		scrollContainer: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		title: {
			type: String,
			required: !1,
			default: () => n({
				componentName: "ABackToTop",
				propName: "title",
				defaultValue: "_A_BACK_TO_TOP_TITLE_"
			})
		}
	},
	emits: ["change", "click"],
	setup(e, n) {
		let { getTarget: r, isVisible: i } = t(e, n), a = () => {
			let t = r(), n = {
				top: 0,
				behavior: typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : e.behavior
			};
			!t || t === globalThis.window ? globalThis.scrollTo(n) : typeof t.scrollTo == "function" ? t.scrollTo(n) : t.scrollTop = 0;
		};
		return n.expose({
			isVisible: i,
			scrollToTop: a
		}), {
			isVisible: i,
			onClick: (e) => {
				n.emit("click", e), e?.defaultPrevented || a();
			},
			scrollToTop: a
		};
	},
	render() {
		return this.isVisible ? r("div", { class: ["a_back_to_top", `a_back_to_top_${this.placement}`] }, [r(e, {
			class: this.buttonClass,
			iconLeft: i,
			textScreenReader: this.title,
			title: this.title,
			onClick: this.onClick
		})]) : null;
	}
};
export { o as default };
