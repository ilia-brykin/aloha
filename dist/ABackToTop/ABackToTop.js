import { getPropDefault as e } from "../plugins/AComponentsPlugin.js";
import t from "../AButton/AButton.js";
import n from "./compositionAPI/VisibleAPI.js";
import { h as r } from "vue";
//#region src/ABackToTop/ABackToTop.js
var i = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5\"/></svg>", a = ["bottom-end", "bottom-start"], o = {
	name: "ABackToTop",
	props: {
		behavior: {
			type: String,
			required: !1,
			default: () => e({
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
			default: () => e({
				componentName: "ABackToTop",
				propName: "buttonClass",
				defaultValue: "a_btn a_btn_secondary"
			})
		},
		offset: {
			type: Number,
			required: !1,
			default: () => e({
				componentName: "ABackToTop",
				propName: "offset",
				defaultValue: 300
			})
		},
		placement: {
			type: String,
			required: !1,
			default: () => e({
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
			default: () => e({
				componentName: "ABackToTop",
				propName: "title",
				defaultValue: "_A_BACK_TO_TOP_TITLE_"
			})
		}
	},
	emits: ["change", "click"],
	setup(e, t) {
		let { getTarget: r, isVisible: i } = n(e, t), a = () => {
			let t = r(), n = {
				top: 0,
				behavior: typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : e.behavior
			};
			!t || t === globalThis.window ? globalThis.scrollTo(n) : typeof t.scrollTo == "function" ? t.scrollTo(n) : t.scrollTop = 0;
		};
		return t.expose({
			isVisible: i,
			scrollToTop: a
		}), {
			isVisible: i,
			onClick: (e) => {
				t.emit("click", e), !e?.defaultPrevented && a();
			},
			scrollToTop: a
		};
	},
	render() {
		return this.isVisible ? r("div", { class: ["a_back_to_top", `a_back_to_top_${this.placement}`] }, [r(t, {
			class: this.buttonClass,
			iconLeft: i,
			textScreenReader: this.title,
			title: this.title,
			onClick: this.onClick
		})]) : null;
	}
};
//#endregion
export { o as default };
