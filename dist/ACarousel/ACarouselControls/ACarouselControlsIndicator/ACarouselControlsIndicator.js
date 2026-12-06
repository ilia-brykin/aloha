import { AKeyChildren as e, AKeyId as t } from "../../../const/AKeys.js";
import n from "../../../AElement/AElement.js";
import r from "./compositionAPI/ActiveAPI.js";
import i from "./compositionAPI/AttributesAPI.js";
import a from "./compositionAPI/IconAPI.js";
import { h as o, resolveComponent as s } from "vue";
//#region src/ACarousel/ACarouselControls/ACarouselControlsIndicator/ACarouselControlsIndicator.js
var c = {
	name: "ACarouselControlsIndicator",
	props: {
		activeId: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		ariaDisabled: {
			type: Boolean,
			required: !1
		},
		data: {
			type: Object,
			required: !0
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
		hide: {
			type: Boolean,
			required: !1
		},
		indicatorsType: {
			type: String,
			required: !1,
			default: "dots"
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
	emits: ["changeActiveId"],
	setup(e) {
		let { indicatorIcon: t } = a(e), { isActive: n, isActiveInChildren: o } = r(e), { ariaControls: s, extraLocal: c, id: l, tabindex: u, tabText: d } = i(e, { isActive: n });
		return {
			ariaControls: s,
			extraLocal: c,
			id: l,
			indicatorIcon: t,
			isActive: n,
			isActiveInChildren: o,
			tabindex: u,
			tabText: d
		};
	},
	render() {
		let r = this.indicatorsType === "labels";
		return o("div", { class: "a_carousel__tabs__btn__wrapper" }, [o(n, {
			id: this.id,
			"aria-selected": this.isActive ? "true" : "false",
			"aria-controls": this.ariaControls,
			"aria-disabled": this.ariaDisabled,
			class: ["a_carousel__tabs__btn", {
				a_carousel__tabs__btn_active: this.isActive,
				a_carousel__tabs__btn_hide: this.hide
			}],
			disabled: this.disabled,
			extra: this.extraLocal,
			iconLeft: r ? void 0 : this.indicatorIcon,
			role: "tab",
			tabindex: this.tabindex,
			text: r ? this.tabText : void 0,
			textScreenReader: r ? void 0 : this.tabText,
			title: r ? void 0 : this.tabText,
			type: "button",
			onClick: () => this.$emit("changeActiveId", { id: this.data[t] })
		}), this.data?._a_children?.length ? o("div", { class: ["a_carousel__tabs__btn__children", { a_carousel__tabs__btn__children_active: this.isActiveInChildren }] }, [this.data[e].map((e) => o(s("ACarouselControlsIndicator"), {
			key: e[t],
			activeId: this.activeId,
			"aria-disabled": this.ariaDisabled,
			data: e,
			disabled: this.disabled,
			extra: this.extra,
			hide: !0,
			indicatorsType: this.indicatorsType,
			parentId: this.parentId,
			texts: this.texts,
			onChangeActiveId: (e) => this.$emit("changeActiveId", e)
		}))]) : void 0]);
	}
};
//#endregion
export { c as default };
