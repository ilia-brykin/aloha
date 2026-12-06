import e from "./compositionAPI/ComponentsAPI.js";
import t from "./compositionAPI/EmitsAPI.js";
import { h as n } from "vue";
import { isInteger as r } from "lodash-es";
//#region src/APagination/APagination.js
var i = {
	name: "APagination",
	props: {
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
		maxPages: {
			type: Number,
			required: !1,
			default: 5,
			validator: (e) => r(e) && e > 0
		},
		modes: {
			type: Object,
			required: !1,
			default: () => ({
				perPage: {
					mode: "group",
					position: 0,
					showTextCountFromTo: !0
				},
				pagination: {
					mode: "normal",
					position: 1
				}
			})
		},
		offset: {
			type: Number,
			required: !0
		},
		rowsLength: {
			type: Number,
			required: !0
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
				pagesToPage: "_A_PAGINATION_TO_PAGE_{{page}}_",
				countFromTo: "_A_COUNT_PER_PAGE_{{start}}_{{current}}_{{count}}_",
				countPerPage: "_A_COUNT_PER_PAGE_",
				countPerPageItem: "_A_COUNT_PER_PAGE_ITEM_{{count}}_"
			})
		},
		totalCount: {
			type: Number,
			required: !0
		}
	},
	emits: ["update:limit", "update:offset"],
	setup(n, r) {
		let { updateLimit: i, updateOffset: a } = t(n, r), { components: o } = e(n, {
			slots: r.slots,
			updateLimit: i,
			updateOffset: a
		});
		return {
			components: o,
			updateLimit: i,
			updateOffset: a
		};
	},
	render() {
		return n("div", { class: "a_pagination__parent" }, this.components);
	}
};
//#endregion
export { i as default };
