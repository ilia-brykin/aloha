import e from "../../ATranslation/ATranslation.js";
import t from "../../AElement/AElement.js";
import n from "./compositionAPI/DisabledAPI.js";
import r from "./compositionAPI/JumperAPI.js";
import i from "./compositionAPI/LoadMoreAPI.js";
import a from "./compositionAPI/PaginationItemsAPI.js";
import o from "./compositionAPI/TextsAPI.js";
import s from "./compositionAPI/UpdateOffsetAPI.js";
import { h as c } from "vue";
import { isFunction as l, isInteger as u, uniqueId as d } from "lodash-es";
//#region src/APagination/APaginationPages/APaginationPages.js
var f = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-double-left\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M8.354 1.646a.5.5 0 0 1 0 .708L2.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0\"/>\n  <path fill-rule=\"evenodd\" d=\"M12.354 1.646a.5.5 0 0 1 0 .708L6.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0\"/>\n</svg>", p = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-double-right\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708\"/>\n  <path fill-rule=\"evenodd\" d=\"M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708\"/>\n</svg>", m = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-left\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0\"/>\n</svg>", h = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-right\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708\"/>\n</svg>", g = {
	large: "a_pagination__parent_large",
	small: "a_pagination__parent_small"
}, _ = {
	name: "APaginationPages",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		hideOnSinglePage: {
			type: Boolean,
			required: !1
		},
		iconFirst: {
			type: [String, Object],
			required: !1,
			default: f
		},
		iconLast: {
			type: [String, Object],
			required: !1,
			default: p
		},
		iconNext: {
			type: [String, Object],
			required: !1,
			default: h
		},
		iconPrevious: {
			type: [String, Object],
			required: !1,
			default: m
		},
		id: {
			type: String,
			required: !1,
			default: () => d("a_pagination_pages_")
		},
		limit: {
			type: Number,
			required: !0,
			validator: (e) => u(e) && e > 0
		},
		maxPages: {
			type: Number,
			required: !1,
			default: 5,
			validator: (e) => u(e) && e > 0
		},
		mode: {
			type: String,
			required: !1,
			default: "normal",
			validator: (e) => [
				"normal",
				"short",
				"loadMore",
				"infinite"
			].indexOf(e) !== -1
		},
		offset: {
			type: Number,
			required: !1,
			default: 0,
			validator: (e) => u(e) && e >= 0
		},
		page: {
			type: Number,
			required: !1,
			default: void 0,
			validator: (e) => u(e) && e > 0
		},
		showEdges: {
			type: Boolean,
			required: !1
		},
		showJumper: {
			type: Boolean,
			required: !1
		},
		size: {
			type: String,
			required: !1,
			default: "medium",
			validator: (e) => [
				"small",
				"medium",
				"large"
			].indexOf(e) !== -1
		},
		texts: {
			type: Object,
			required: !1,
			default: () => ({
				pagesFirstPage: "_A_PAGINATION_FIRST_PAGE_",
				pagesJumperButton: "_A_PAGINATION_JUMPER_BUTTON_",
				pagesJumperError: "_A_PAGINATION_JUMPER_ERROR_{{allPages}}_",
				pagesJumperLabel: "_A_PAGINATION_JUMPER_LABEL_",
				pagesJumperOf: "_A_PAGINATION_JUMPER_OF_{{allPages}}_",
				pagesLastPage: "_A_PAGINATION_LAST_PAGE_",
				pagesLoadMore: "_A_PAGINATION_LOAD_MORE_",
				pagesMobile: "_A_PAGINATION_MOBILE_{{currentPage}}_{{allPages}}_",
				pagesNavigation: "_A_PAGINATION_NAVIGATION_",
				pagesNextPage: "_A_PAGINATION_NEXT_PAGE_",
				pagesPreviousPage: "_A_PAGINATION_PREVIOUS_PAGE_",
				pagesToPage: "_A_PAGINATION_TO_PAGE_{{page}}_"
			})
		},
		totalCount: {
			type: Number,
			required: !0,
			validator: (e) => u(e) && e >= 0
		}
	},
	emits: [
		"change",
		"update:limit",
		"update:offset",
		"update:page"
	],
	setup(e, t) {
		let { currentItem: c, maxItems: l, offsetLocal: u, paginationEntries: d } = a(e), { disabledButtonFirstPage: f, disabledButtonLastPage: p } = n(e, {
			currentItem: c,
			maxItems: l
		}), { goToPage: m, navRef: h, updateOffset: g, updateOffsetFirst: _, updateOffsetLast: v, updateOffsetNext: y, updateOffsetPrevious: b } = s(e, t, {
			currentItem: c,
			maxItems: l
		}), { isJumperError: x, jumperValue: S, onJumperInput: C, onJumperSubmit: w } = r({
			goToPage: m,
			maxItems: l
		}), { countShown: T, countShownStart: E, isAllShown: D, loadMore: O, loadMoreButtonRef: k, loadMoreStatusRef: A } = i(e, t, { offsetLocal: u }), { getTextToPage: j, isTextToPageFunction: M, textCountFromTo: N, textFirstPage: P, textJumperButton: F, textJumperError: I, textJumperLabel: L, textJumperOf: R, textLastPage: z, textLoadMore: B, textMobile: V, textNavigation: H, textNextPage: U, textPreviousPage: W, textToPage: G } = o(e, {
			currentItem: c,
			maxItems: l
		});
		return {
			countShown: T,
			countShownStart: E,
			currentItem: c,
			disabledButtonFirstPage: f,
			disabledButtonLastPage: p,
			getTextToPage: j,
			isAllShown: D,
			isJumperError: x,
			isTextToPageFunction: M,
			jumperValue: S,
			loadMore: O,
			loadMoreButtonRef: k,
			loadMoreStatusRef: A,
			maxItems: l,
			navRef: h,
			onJumperInput: C,
			onJumperSubmit: w,
			paginationEntries: d,
			textCountFromTo: N,
			textFirstPage: P,
			textJumperButton: F,
			textJumperError: I,
			textJumperLabel: L,
			textJumperOf: R,
			textLastPage: z,
			textLoadMore: B,
			textMobile: V,
			textNavigation: H,
			textNextPage: U,
			textPreviousPage: W,
			textToPage: G,
			updateOffset: g,
			updateOffsetFirst: _,
			updateOffsetLast: v,
			updateOffsetNext: y,
			updateOffsetPrevious: b
		};
	},
	methods: {
		renderSlot(e, t) {
			return this.$slots[e] ? { default: () => c("span", {
				"aria-hidden": !0,
				class: "a_pagination__item__slot"
			}, this.$slots[e](t)) } : void 0;
		},
		renderArrow({ slot: e, icon: n, text: r, isDisabled: i, onClick: a }) {
			let o = this.renderSlot(e, { disabled: i });
			return c("li", { class: ["a_pagination__item", { disabled: i }] }, [c(t, {
				class: "a_pagination__item__link a_pagination__item__link_arrow",
				disabled: i,
				iconLeft: o ? void 0 : n,
				textScreenReader: r,
				title: r,
				type: "button",
				onClick: a
			}, o)]);
		},
		renderPage(e) {
			let n = e === this.currentItem, r = this.isTextToPageFunction ? this.getTextToPage({ page: e }) : this.textToPage, i = this.renderSlot("page", {
				page: e,
				isActive: n
			});
			return c("li", {
				key: e,
				class: ["a_pagination__item", {
					active: n,
					disabled: this.disabled
				}]
			}, [c(t, {
				"aria-current": n ? "page" : void 0,
				class: ["a_pagination__item__link", { active: n }],
				disabled: this.disabled,
				extra: { page: e },
				text: i ? void 0 : e,
				textAriaHidden: !0,
				textScreenReader: r,
				title: r,
				type: "button",
				onClick: () => this.updateOffset(e)
			}, i)]);
		},
		renderJumper() {
			let n = `${this.id}_jumper`, r = `${n}_error`, i = { allPages: this.maxItems };
			return c("form", {
				class: "a_pagination__jumper",
				novalidate: !0,
				onSubmit: this.onJumperSubmit
			}, [
				c(e, {
					class: "a_pagination__jumper__label",
					for: n,
					tag: "label",
					text: this.textJumperLabel
				}),
				c("input", {
					id: n,
					"aria-describedby": `${n}_of${this.isJumperError ? ` ${r}` : ""}`,
					"aria-invalid": this.isJumperError,
					autocomplete: "off",
					class: "a_form_control a_pagination__jumper__input",
					disabled: this.disabled,
					inputmode: "numeric",
					type: "text",
					value: this.jumperValue,
					onInput: this.onJumperInput
				}),
				c(e, {
					id: `${n}_of`,
					class: "a_pagination__jumper__of",
					extra: i,
					tag: "span",
					text: this.textJumperOf
				}),
				c(t, {
					class: "a_btn a_btn_outline_primary a_pagination__jumper__button",
					disabled: this.disabled,
					text: this.textJumperButton,
					type: "submit"
				}),
				this.isJumperError ? c(e, {
					id: r,
					class: "a_pagination__jumper__error",
					extra: i,
					role: "alert",
					tag: "span",
					text: this.textJumperError
				}) : ""
			]);
		},
		renderLoadMore() {
			let n = {
				count: this.totalCount,
				current: this.countShown,
				start: this.countShownStart
			};
			return c("div", { class: "a_pagination__load_more" }, [c("p", {
				ref: "loadMoreStatusRef",
				class: "a_pagination__load_more__status",
				role: "status",
				tabindex: -1
			}, [c(e, {
				tag: "span",
				html: l(this.textCountFromTo) ? this.textCountFromTo(n) : this.textCountFromTo,
				extra: n
			})]), this.isAllShown ? "" : c(t, {
				ref: "loadMoreButtonRef",
				class: "a_btn a_btn_primary a_pagination__load_more__btn",
				disabled: this.disabled,
				text: this.textLoadMore,
				type: "button",
				onClick: this.loadMore
			})]);
		},
		renderPages() {
			let t = this.mode === "short";
			return c("ul", { class: "a_pagination" }, [
				t ? "" : this.renderArrow({
					slot: "first",
					icon: this.iconFirst,
					text: this.textFirstPage,
					isDisabled: this.disabledButtonFirstPage,
					onClick: this.updateOffsetFirst
				}),
				this.renderArrow({
					slot: "previous",
					icon: this.iconPrevious,
					text: this.textPreviousPage,
					isDisabled: this.disabledButtonFirstPage,
					onClick: this.updateOffsetPrevious
				}),
				t ? c("li", { class: "a_pagination__item" }, [c(e, {
					class: "a_pagination__item__text",
					html: this.textMobile,
					extra: {
						currentPage: this.currentItem,
						allPages: this.maxItems
					}
				})]) : this.paginationEntries.map((e) => e.isEllipsis ? c("li", {
					key: `ellipsis_${e.key}`,
					"aria-hidden": !0,
					class: "a_pagination__item a_pagination__item_ellipsis"
				}, [c("span", { class: "a_pagination__item__text" }, "…")]) : this.renderPage(e.page)),
				this.renderArrow({
					slot: "next",
					icon: this.iconNext,
					text: this.textNextPage,
					isDisabled: this.disabledButtonLastPage,
					onClick: this.updateOffsetNext
				}),
				t ? "" : this.renderArrow({
					slot: "last",
					icon: this.iconLast,
					text: this.textLastPage,
					isDisabled: this.disabledButtonLastPage,
					onClick: this.updateOffsetLast
				})
			]);
		}
	},
	render() {
		if (this.hideOnSinglePage && this.maxItems <= 1) return null;
		let t = this.mode === "loadMore" || this.mode === "infinite";
		return c(e, {
			id: this.id,
			ref: "navRef",
			tag: "nav",
			class: ["a_pagination_vars a_pagination__nav", g[this.size]],
			"aria-label": this.textNavigation
		}, { default: () => t ? this.renderLoadMore() : [this.renderPages(), this.showJumper ? this.renderJumper() : ""] });
	}
};
//#endregion
export { _ as default };
