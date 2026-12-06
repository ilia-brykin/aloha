import { AKeyId as e } from "../const/AKeys.js";
import t from "./ACarouselBtn/ACarouselBtn.js";
import n from "./ACarouselControls/ACarouselControls.js";
import r from "./ACarouselItem/ACarouselItem.js";
import i from "./compositionAPI/ActiveAPI.js";
import a from "./compositionAPI/AriaLabelAPI.js";
import o from "./compositionAPI/ArrowsAPI.js";
import s from "./compositionAPI/AutoplayAPI.js";
import c from "./compositionAPI/ClassAPI.js";
import l from "./compositionAPI/DataAPI.js";
import u from "./compositionAPI/IndicatorsAPI.js";
import d from "./compositionAPI/KeyboardAPI.js";
import f, { CAROUSEL_TEXTS_DEFAULT as p } from "./compositionAPI/TextsAPI.js";
import { computed as m, h, onBeforeUnmount as g, onMounted as _, watch as ee } from "vue";
import { castArray as v, every as y, isArray as b, uniqueId as x } from "lodash-es";
//#region src/ACarousel/ACarousel.js
var S = {
	name: "ACarousel",
	props: {
		ariaDisabled: {
			type: Boolean,
			required: !1
		},
		ariaLabel: {
			type: String,
			required: !0
		},
		arrowNextAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		arrowNextIcon: {
			type: String,
			required: !1,
			default: void 0
		},
		arrowPreviousAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		arrowPreviousIcon: {
			type: String,
			required: !1,
			default: void 0
		},
		arrowsPlacement: {
			type: String,
			default: "sides-center",
			validator: (e) => [
				"sides-center",
				"sides-top",
				"sides-bottom"
			].includes(e)
		},
		arrowsShow: {
			type: Boolean,
			required: !1,
			default: !0
		},
		arrowsTrigger: {
			type: [String, Array],
			default: "always",
			validator: (e) => {
				let t = v(e);
				return b(t) && y(t, (e) => [
					"always",
					"hover",
					"focus"
				].includes(e));
			}
		},
		autoplayInterval: {
			type: Number,
			required: !1,
			default: 5e3
		},
		autoplayPauseOnHover: {
			type: Boolean,
			required: !1,
			default: !0
		},
		autoplayShow: {
			type: Boolean,
			required: !1,
			default: !1
		},
		autoplayStart: {
			type: Boolean,
			required: !1,
			default: !1
		},
		cardScale: {
			type: Number,
			required: !1,
			default: .83,
			validator: (e) => e > 0 && e <= 1
		},
		data: {
			type: Array,
			required: !1,
			default: () => []
		},
		direction: {
			type: String,
			required: !1,
			default: "horizontal",
			validator: (e) => ["horizontal", "vertical"].includes(e)
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		height: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !1,
			default: () => x("a_carousel_")
		},
		indicatorsAutoLimit: {
			type: Boolean,
			required: !1,
			default: !1
		},
		indicatorsLimit: {
			type: Number,
			required: !1,
			default: void 0
		},
		indicatorsMargin: {
			type: Number,
			required: !1,
			default: 6,
			validator: (e) => e >= 0
		},
		indicatorsPlacement: {
			type: String,
			required: !1,
			default: "bottom",
			validator: (e) => [
				"top",
				"top-start",
				"top-end",
				"bottom",
				"bottom-start",
				"bottom-end",
				"outside"
			].includes(e)
		},
		indicatorsShow: {
			type: Boolean,
			required: !1,
			default: !0
		},
		indicatorsType: {
			type: String,
			required: !1,
			default: "dots",
			validator: (e) => [
				"dots",
				"squares",
				"labels"
			].includes(e)
		},
		indicatorWidth: {
			type: Number,
			required: !1,
			default: 2.125,
			validator: (e) => e >= 0
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		keyLabel: {
			type: String,
			required: !1,
			default: void 0
		},
		loop: {
			type: Boolean,
			required: !1,
			default: !0
		},
		modelValue: {
			type: [Number, String],
			required: !1,
			default: void 0
		},
		motionBlur: {
			type: Boolean,
			required: !1,
			default: !1
		},
		texts: {
			type: Object,
			required: !1,
			default: () => ({ ...p })
		},
		transition: {
			type: String,
			required: !1,
			default: "slide",
			validator: (e) => [
				"slide",
				"fade",
				"none"
			].includes(e)
		},
		type: {
			type: String,
			required: !1,
			default: "default",
			validator: (e) => ["default", "card"].includes(e)
		}
	},
	emits: [
		"change",
		"init",
		"play",
		"stop",
		"update:modelValue"
	],
	setup(e, t) {
		let n = m(() => e.disabled || e.ariaDisabled), { textsLocal: r } = f(e), { ariaLabelAttributes: p } = a(e), { count: h, dataLocal: v } = l(e), { carouselRef: y, indicatorsData: b, initObserver: x, removeObserver: S, useObserver: C } = u(e, { dataLocal: v }), { arrowNextIconLocal: w, arrowPreviousIconLocal: T, arrowsShowLocal: E } = o(e, { count: h }), { activeId: D, activeIndex: O, canGoNext: k, canGoPrevious: A, changeActiveId: j, clearLeaving: M, initActiveId: N, leavingId: P, setActiveItem: F, slideDirection: I, toFirstSlide: te, toLastSlide: L, toNextSlide: R, toPreviousSlide: z } = i(e, t, {
			count: h,
			dataLocal: v,
			isDisabledLocal: n
		}), { carouselClass: B, itemsStyle: V } = c(e, { slideDirection: I }), { ariaLive: H, isAutoplayAvailable: U, isPlaying: W, onFocusin: G, onMouseenter: K, onMouseleave: q, play: J, stop: Y, toggleAutoplay: X } = s(e, t, {
			activeIndex: O,
			count: h,
			isDisabledLocal: n,
			toNextSlide: R
		}), { onKeydownTablist: Z } = d(e, {
			isDisabledLocal: n,
			toFirstSlide: te,
			toLastSlide: L,
			toNextSlide: R,
			toPreviousSlide: z
		}), Q = m(() => e.indicatorsShow && h.value > 1), $ = (t) => {
			let n = t - O.value;
			return e.loop && h.value > 2 && (n > h.value / 2 ? n -= h.value : n < -h.value / 2 && (n += h.value)), n;
		};
		return N(), ee(C, (e) => {
			e ? x() : S();
		}), _(() => {
			x();
		}), g(() => {
			S(), M();
		}), t.expose({
			activeId: D,
			activeIndex: O,
			isPlaying: W,
			next: R,
			play: J,
			previous: z,
			setActiveItem: F,
			stop: Y
		}), {
			activeId: D,
			ariaLabelAttributes: p,
			ariaLive: H,
			arrowNextIconLocal: w,
			arrowPreviousIconLocal: T,
			arrowsShowLocal: E,
			canGoNext: k,
			canGoPrevious: A,
			carouselClass: B,
			carouselRef: y,
			changeActiveId: j,
			clearLeaving: M,
			count: h,
			dataLocal: v,
			getCardOffset: $,
			hasTabs: Q,
			indicatorsData: b,
			isAutoplayAvailable: U,
			isDisabledLocal: n,
			isPlaying: W,
			itemsStyle: V,
			leavingId: P,
			onClickCard: ({ index: e }) => {
				let t = $(e);
				t === 1 ? R() : t === -1 && z();
			},
			onFocusin: G,
			onKeydownTablist: Z,
			onMouseenter: K,
			onMouseleave: q,
			textsLocal: r,
			toggleAutoplay: X,
			toNextSlide: R,
			toPreviousSlide: z
		};
	},
	render() {
		let i = this.type === "card";
		return h("section", {
			id: this.id,
			"aria-roledescription": "carousel",
			class: this.carouselClass,
			...this.ariaLabelAttributes,
			onFocusin: this.onFocusin,
			onMouseenter: this.onMouseenter,
			onMouseleave: this.onMouseleave
		}, [h("div", {
			ref: "carouselRef",
			class: "a_carousel__inner"
		}, [
			h(n, {
				activeId: this.activeId,
				"aria-disabled": this.ariaDisabled,
				data: this.indicatorsData,
				direction: this.direction,
				disabled: this.disabled,
				extra: this.extra,
				indicatorsShow: this.hasTabs,
				indicatorsType: this.indicatorsType,
				isAutoplayAvailable: this.isAutoplayAvailable,
				isPlaying: this.isPlaying,
				parentId: this.id,
				texts: this.textsLocal,
				onChangeActiveId: this.changeActiveId,
				onKeydownTablist: this.onKeydownTablist,
				onToggleAutoplay: this.toggleAutoplay
			}),
			this.arrowsShowLocal ? h(t, {
				"aria-disabled": this.ariaDisabled || !this.canGoPrevious,
				btnAttributes: this.arrowPreviousAttributes,
				disabled: this.disabled,
				extra: this.extra,
				icon: this.arrowPreviousIconLocal,
				texts: this.textsLocal,
				type: "previous",
				onToSlide: () => this.toPreviousSlide()
			}) : void 0,
			h("div", {
				"aria-live": this.ariaLive,
				class: "a_carousel__items",
				style: this.itemsStyle
			}, [...this.dataLocal.map((t, n) => {
				let a = t[e];
				return h(r, {
					key: a,
					activeId: this.activeId,
					cardOffset: i ? this.getCardOffset(n) : void 0,
					cardScale: this.cardScale,
					dataCount: this.count,
					direction: this.direction,
					hasTab: this.hasTabs,
					isLeaving: this.leavingId !== void 0 && a === this.leavingId,
					isEntering: this.leavingId !== void 0 && a === this.activeId,
					item: t,
					itemIndex: n,
					parentId: this.id,
					texts: this.textsLocal,
					onAnimationEnd: this.clearLeaving,
					onClickCard: this.onClickCard
				}, this.$slots);
			})]),
			this.arrowsShowLocal ? h(t, {
				"aria-disabled": this.ariaDisabled || !this.canGoNext,
				btnAttributes: this.arrowNextAttributes,
				disabled: this.disabled,
				extra: this.extra,
				icon: this.arrowNextIconLocal,
				texts: this.textsLocal,
				type: "next",
				onToSlide: () => this.toNextSlide()
			}) : void 0
		])]);
	}
};
//#endregion
export { S as default };
