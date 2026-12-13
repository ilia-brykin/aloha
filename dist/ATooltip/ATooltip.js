import e from "./compositionAPI/AttributesAPI.js";
import t from "./compositionAPI/DescribedbyAPI.js";
import { getFloatingProps as n } from "../compositionAPI/AFloatingAPI.js";
import r from "./compositionAPI/PopperAPI.js";
import i from "./compositionAPI/PopperContainerAPI.js";
import a from "./compositionAPI/TagAPI.js";
import o from "./compositionAPI/ToggleAPI.js";
import s from "../directives/AOnHooks.js";
import { Teleport as c, h as l, onBeforeUnmount as u, onMounted as d, ref as f, toRef as p, watch as m, withDirectives as h } from "vue";
import { uniqueId as g } from "lodash-es";
//#region src/ATooltip/ATooltip.js
var _ = {
	name: "ATooltip",
	props: {
		arrowPadding: {
			type: [Number, Function],
			required: !1,
			default: 5
		},
		...n({
			componentName: "ATooltip",
			floatingOffset: 6,
			placement: "top"
		}),
		id: {
			type: String,
			required: !1,
			default: () => g("a_tooltip_")
		},
		isHide: {
			type: Boolean,
			required: !1
		},
		maxWidth: {
			type: [Number, String],
			required: !1,
			default: void 0
		},
		minWidth: {
			type: [Number, String],
			required: !1,
			default: void 0
		},
		popperContainerId: {
			type: String,
			required: !1,
			default: "a_tooltip_container"
		},
		renderDescription: {
			type: String,
			required: !1,
			default: "always",
			validator: (e) => ["always", "visible"].indexOf(e) !== -1
		},
		showArrow: {
			type: Boolean,
			required: !1,
			default: !0
		},
		tag: {
			type: String,
			required: !1,
			default: "span"
		},
		timeOpen: {
			type: Number,
			required: !1,
			default: 0,
			validator: (e) => e >= 0
		},
		timeClose: {
			type: Number,
			required: !1,
			default: 100,
			validator: (e) => e >= 0
		},
		width: {
			type: [Number, String],
			required: !1,
			default: void 0
		},
		withoutAriaDescribedby: {
			type: Boolean,
			required: !1
		}
	},
	setup(n) {
		let s = f(!1), { closeTitle: c, closeTitleWithTimer: l, componentRef: h, isTitleVisible: g, mouseEnterTooltip: _, mouseLeaveTooltip: v, showTitle: y, startPopper: b, titleArrowRef: x, titleRef: S } = r(n), { clearTimerOpen: C, focusedElement: w, onFocusin: T, onFocusout: E, onMouseenter: D, onMouseleave: O } = o(n, {
			showTitle: y,
			closeTitle: c,
			closeTitleWithTimer: l
		}), { tagLocal: k } = a(n), { descriptionId: A, titleId: j, tooltipStyles: M } = e(n), { isDescriptionRendered: N } = t(n, {
			componentRef: h,
			descriptionId: A,
			focusedElement: w,
			isTitleVisible: g,
			titleId: j
		}), P = p(n, "isHide");
		m(P, (e) => {
			e && (C(), c());
		});
		let { addPopperContainerInBody: F, popperContainerIdSelector: I } = i(n);
		return d(() => {
			s.value = !0, F();
		}), u(() => {
			C(), c();
		}), {
			closeTitle: c,
			componentRef: h,
			descriptionId: A,
			isDescriptionRendered: N,
			isMounted: s,
			isTitleVisible: g,
			mouseEnterTooltip: _,
			mouseLeaveTooltip: v,
			onFocusin: T,
			onFocusout: E,
			onMouseenter: D,
			onMouseleave: O,
			showTitle: y,
			popperContainerIdSelector: I,
			startPopper: b,
			tagLocal: k,
			titleArrowRef: x,
			titleId: j,
			titleRef: S,
			tooltipStyles: M
		};
	},
	render() {
		return this.isMounted ? l(this.tagLocal, {
			ref: "componentRef",
			id: this.id,
			onFocusin: this.onFocusin,
			onFocusout: this.onFocusout,
			onMouseenter: this.onMouseenter,
			onMouseleave: this.onMouseleave
		}, { default: () => [
			this.$slots.default && this.$slots.default(),
			!!(this.isDescriptionRendered && this.$slots.title) && l("span", {
				id: this.descriptionId,
				hidden: !0
			}, this.$slots.title()),
			!this.isHide && l(c, { to: this.popperContainerIdSelector }, [!!(this.$slots.title && this.isTitleVisible) && h(l("div", {
				ref: "titleRef",
				class: "a_tooltip__container",
				style: this.tooltipStyles,
				onMouseenter: this.mouseEnterTooltip,
				onMouseleave: this.mouseLeaveTooltip
			}, [this.showArrow && l("div", {
				ref: "titleArrowRef",
				"data-popper-arrow": !0,
				class: "a_tooltip__arrow"
			}), l("div", {
				id: this.titleId,
				class: "a_tooltip__wrapper",
				role: "tooltip"
			}, this.$slots.title && this.$slots.title())]), [[s, { mounted: this.startPopper }]])])
		] }) : null;
	}
};
//#endregion
export { _ as default };
