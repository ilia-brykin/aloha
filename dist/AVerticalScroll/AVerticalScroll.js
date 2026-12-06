import e from "../AButton/AButton.js";
import t from "./compositionAPI/ListenerAPI.js";
import n from "./compositionAPI/ObserverAPI.js";
import r from "./compositionAPI/ScrollAPI.js";
import { h as i, onBeforeUnmount as a, onMounted as o, toRef as s, watch as c } from "vue";
//#region src/AVerticalScroll/AVerticalScroll.js
var l = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-down\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>\n</svg>", u = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-up\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z\"/>\n</svg>", d = {
	name: "AVerticalScroll",
	props: {
		btnDownProps: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		btnUpProps: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		scrollContentAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		scrollDistance: {
			type: Number,
			required: !1,
			default: 100
		},
		tag: {
			type: String,
			required: !1,
			default: "div"
		},
		tagScrollContent: {
			type: String,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let i = s(e, "disabled"), { canScrollDown: l, canScrollUp: u, checkScroll: d, containerRef: f, hasScroll: p, onScroll: m, scrollContentChildRef: h, scrollContentRef: g, scrollDown: _, scrollUp: v } = r(e), { connectObservers: y, destroyObservers: b, disconnectObservers: x, initObservers: S } = n({
			checkScroll: d,
			containerRef: f,
			scrollContentChildRef: h
		}), { addScrollListener: C, destroyScrollListener: w } = t({
			onScroll: m,
			scrollContentRef: g
		});
		return o(() => {
			S(), i.value || (y(), C());
		}), a(() => {
			b(), w();
		}), c(i, (e) => {
			e ? (x(), w()) : (y(), C());
		}), {
			canScrollDown: l,
			canScrollUp: u,
			containerRef: f,
			hasScroll: p,
			scrollContentChildRef: h,
			scrollContentRef: g,
			scrollDown: _,
			scrollUp: v
		};
	},
	render() {
		return i(this.tag, {
			ref: "containerRef",
			class: ["a_vertical_scroll", { a_vertical_scroll_scrollable: this.hasScroll && !this.disabled }]
		}, [
			i("div", { class: "a_vertical_scroll__btn__wrapper a_vertical_scroll__btn__wrapper_up" }, [i(e, {
				class: "a_btn a_btn_transparent_secondary a_btn_small a_vertical_scroll__btn a_vertical_scroll__btn_up",
				iconLeft: u,
				disabled: !this.canScrollUp,
				tabindex: -1,
				title: "_A_VERTICAL_SCROLL_BTN_UP_TITLE_",
				textScreenReader: "_A_VERTICAL_SCROLL_BTN_UP_TITLE_",
				onClick: this.scrollUp,
				...this.btnUpProps
			})]),
			i(this.tagScrollContent, {
				ref: "scrollContentRef",
				class: "a_scroll_content",
				...this.scrollContentAttributes
			}, [i("div", { ref: "scrollContentChildRef" }, [this.$slots.default && this.$slots.default()])]),
			i("div", { class: "a_vertical_scroll__btn__wrapper a_vertical_scroll__btn__wrapper_down" }, [i(e, {
				class: "a_btn a_btn_transparent_secondary a_btn_small a_vertical_scroll__btn a_vertical_scroll__btn_down",
				iconLeft: l,
				disabled: !this.canScrollDown,
				title: "_A_VERTICAL_SCROLL_BTN_DOWN_TITLE_",
				textScreenReader: "_A_VERTICAL_SCROLL_BTN_DOWN_TITLE_",
				tabindex: -1,
				onClick: this.scrollDown,
				...this.btnDownProps
			})])
		]);
	}
};
//#endregion
export { d as default };
