import { AKeyId as e } from "../../const/AKeys.js";
import t from "./compositionAPI/AttributesAPI.js";
import { computed as n, h as r } from "vue";
//#region src/ACarousel/ACarouselItem/ACarouselItem.js
var i = {
	name: "ACarouselItem",
	props: {
		activeId: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		cardOffset: {
			type: Number,
			required: !1,
			default: void 0
		},
		cardScale: {
			type: Number,
			required: !1,
			default: .83
		},
		dataCount: {
			type: Number,
			required: !0
		},
		direction: {
			type: String,
			required: !1,
			default: "horizontal"
		},
		hasTab: {
			type: Boolean,
			required: !1
		},
		isEntering: {
			type: Boolean,
			required: !1
		},
		isLeaving: {
			type: Boolean,
			required: !1
		},
		item: {
			type: Object,
			required: !0
		},
		itemIndex: {
			type: Number,
			required: !0
		},
		parentId: {
			type: String,
			required: !0
		},
		texts: {
			type: Object,
			required: !0
		}
	},
	emits: ["animationEnd", "clickCard"],
	setup(r, { emit: i }) {
		let { ariaLabelAttributes: a, idLocal: o, roleAttributes: s } = t(r), c = n(() => r.item[e] === r.activeId), l = n(() => r.cardOffset !== void 0), u = n(() => l.value && Math.abs(r.cardOffset) === 1);
		return {
			ariaLabelAttributes: a,
			cardStyle: n(() => {
				if (!l.value) return;
				let e = Math.max(-2, Math.min(2, r.cardOffset)), t = e === 0 ? 1 : r.cardScale;
				return { transform: `${r.direction === "vertical" ? `translateY(${e * 55}%)` : `translateX(calc(${e * 55}% * var(--_a_carousel_dir, 1)))`} scale(${t})` };
			}),
			idLocal: o,
			isActive: c,
			isCard: l,
			isCardSide: u,
			onAnimationend: (e) => {
				e.target === e.currentTarget && r.isLeaving && i("animationEnd");
			},
			roleAttributes: s
		};
	},
	render() {
		return r("div", {
			id: this.idLocal,
			...this.roleAttributes,
			"aria-roledescription": "slide",
			...this.ariaLabelAttributes,
			"aria-hidden": this.isActive ? void 0 : "true",
			class: ["a_carousel__item", {
				a_carousel__item_active: this.isActive,
				a_carousel__item_enter: this.isEntering,
				a_carousel__item_leaving: this.isLeaving,
				a_carousel__item_card_side: this.isCardSide,
				a_carousel__item_card_far: this.isCard && Math.abs(this.cardOffset) > 1
			}],
			style: this.cardStyle,
			onAnimationend: this.onAnimationend
		}, [r("div", {
			class: "a_carousel__item__content",
			inert: this.isActive ? void 0 : ""
		}, [this.$slots.item ? this.$slots.item({
			activeId: this.activeId,
			dataCount: this.dataCount,
			item: this.item,
			itemIndex: this.itemIndex,
			isActive: this.isActive,
			parentId: this.parentId
		}) : void 0]), this.isCardSide ? r("div", {
			class: "a_carousel__item__mask",
			"aria-hidden": "true",
			onClick: () => this.$emit("clickCard", { index: this.itemIndex })
		}) : void 0]);
	}
};
//#endregion
export { i as default };
