import e from "../../ATranslation/ATranslation.js";
import t from "../../AElement/AElement.js";
import n from "../../ui/ASelect/ASelect.js";
import r from "./compositionAPI/LimitAPI.js";
import i from "./compositionAPI/MainAPI.js";
import a from "./compositionAPI/TextsAPI.js";
import { h as o } from "vue";
//#region src/APagination/APaginationCountPerPage/APaginationCountPerPage.js
var s = {
	name: "APaginationCountPerPage",
	props: {
		totalCount: {
			type: Number,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		limit: {
			type: Number,
			required: !0
		},
		limitsPerPage: {
			type: Array,
			required: !1,
			default: () => [
				"10",
				"25",
				"50",
				"100"
			]
		},
		mode: {
			type: String,
			required: !1,
			default: "group",
			validator: (e) => [
				"inline",
				"group",
				"select"
			].indexOf(e) !== -1
		},
		offset: {
			type: Number,
			required: !0
		},
		rowsLength: {
			type: Number,
			required: !0
		},
		showTextCountFromTo: {
			type: Boolean,
			required: !1,
			default: !0
		},
		texts: {
			type: Object,
			required: !1,
			default: () => ({
				countFromTo: "_A_COUNT_PER_PAGE_{{start}}_{{current}}_{{count}}_",
				countPerPage: "_A_COUNT_PER_PAGE_",
				countPerPageItem: "_A_COUNT_PER_PAGE_ITEM_{{count}}_"
			})
		}
	},
	emits: ["update:limit"],
	setup(e, t) {
		let { changeLimit: n, changeLimitFromSelect: o, keyDownChangeLimit: s, limitString: c } = r(e, t), { extraForTranslate: l } = i(e), { getTextCountPerPageItem: u, isTextCountPerPageItemFunction: d, textCountFromTo: f, textCountPerPage: p, textCountPerPageItem: m } = a(e, { extraForTranslate: l });
		return {
			changeLimit: n,
			changeLimitFromSelect: o,
			extraForTranslate: l,
			getTextCountPerPageItem: u,
			isTextCountPerPageItemFunction: d,
			keyDownChangeLimit: s,
			limitString: c,
			textCountFromTo: f,
			textCountPerPage: p,
			textCountPerPageItem: m
		};
	},
	render() {
		return o("div", { class: "a_pagination__counts a_pagination_vars" }, this.mode === "inline" || this.mode === "group" ? [
			this.showTextCountFromTo ? o(e, {
				class: "a_pagination__count_from_to",
				html: this.textCountFromTo,
				extra: this.extraForTranslate
			}) : "",
			o(e, {
				tag: "span",
				class: "a_pagination__count__text",
				html: this.textCountPerPage
			}),
			this.mode === "inline" ? o("div", { class: "a_pagination__count" }, [this.limitsPerPage.map((e) => {
				let n = +e === this.limit, r = this.isTextCountPerPageItemFunction ? this.getTextCountPerPageItem({ count: e }) : this.textCountPerPageItem;
				return o("div", { class: "a_pagination__count__item" }, [o(t, {
					"aria-current": n ? !0 : void 0,
					class: "a_btn a_btn_link a_pagination__count__button",
					disabled: n || this.disabled,
					extra: { count: e },
					text: e,
					textAriaHidden: !0,
					textScreenReader: r,
					title: r,
					type: "button",
					onClick: () => this.changeLimit(e)
				})]);
			})]) : o("ul", { class: "a_pagination a_pagination_group" }, [this.limitsPerPage.map((e) => {
				let n = +e === this.limit, r = this.isTextCountPerPageItemFunction ? this.getTextCountPerPageItem({ count: e }) : this.textCountPerPageItem;
				return o("li", { class: ["a_pagination__item", {
					active: n,
					disabled: this.disabled
				}] }, [o(t, {
					"aria-current": n ? !0 : void 0,
					class: "a_pagination__item__link",
					disabled: this.disabled,
					extra: { count: e },
					role: "button",
					tabindex: n || this.disabled ? -1 : 0,
					tag: "a",
					text: e,
					textAriaHidden: !0,
					textScreenReader: r,
					title: r,
					type: "button",
					onClick: () => this.changeLimit(e),
					onKeydown: (t) => this.keyDownChangeLimit(t, e)
				})]);
			})])
		] : [this.showTextCountFromTo ? o(e, {
			class: "a_pagination__count_from_to",
			html: this.textCountFromTo,
			extra: this.extraForTranslate
		}) : "", o(n, {
			label: this.textCountPerPage,
			labelClass: "a_sr_only",
			data: this.limitsPerPage,
			isDataSimpleArray: !0,
			labelPosition: "top",
			deselectable: !1,
			menuWidthType: "by_content",
			modelValue: this.limitString,
			disabled: this.disabled,
			change: this.changeLimitFromSelect
		})]);
	}
};
//#endregion
export { s as default };
