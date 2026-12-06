import { computed as e, toRef as t } from "vue";
import { isFunction as n } from "lodash-es";
//#region src/APagination/APaginationPages/compositionAPI/TextsAPI.js
function r(r, { currentItem: i = e(() => 1), maxItems: a = e(() => 1) }) {
	let o = t(r, "texts"), s = e(() => o.value.pagesFirstPage || "_A_PAGINATION_FIRST_PAGE_"), c = e(() => o.value.pagesLastPage || "_A_PAGINATION_LAST_PAGE_"), l = e(() => o.value.pagesNavigation || "_A_PAGINATION_NAVIGATION_"), u = e(() => o.value.pagesNextPage || "_A_PAGINATION_NEXT_PAGE_"), d = e(() => o.value.pagesPreviousPage || "_A_PAGINATION_PREVIOUS_PAGE_"), f = e(() => n(o.value.pagesMobile) ? o.value.pagesMobile({
		currentPage: i.value,
		allPages: a.value
	}) : o.value.pagesMobile || "_A_PAGINATION_MOBILE_{{currentPage}}_{{allPages}}_"), p = e(() => o.value.pagesLoadMore || "_A_PAGINATION_LOAD_MORE_"), m = e(() => o.value.countFromTo || "_A_COUNT_PER_PAGE_{{start}}_{{current}}_{{count}}_"), h = e(() => o.value.pagesJumperLabel || "_A_PAGINATION_JUMPER_LABEL_"), g = e(() => o.value.pagesJumperOf || "_A_PAGINATION_JUMPER_OF_{{allPages}}_"), _ = e(() => o.value.pagesJumperButton || "_A_PAGINATION_JUMPER_BUTTON_"), v = e(() => o.value.pagesJumperError || "_A_PAGINATION_JUMPER_ERROR_{{allPages}}_"), y = e(() => n(o.value.pagesToPage));
	return {
		getTextToPage: ({ page: e }) => {
			if (y.value) return o.value.pagesToPage({ page: e });
		},
		isTextToPageFunction: y,
		textCountFromTo: m,
		textFirstPage: s,
		textJumperButton: _,
		textJumperError: v,
		textJumperLabel: h,
		textJumperOf: g,
		textLastPage: c,
		textLoadMore: p,
		textMobile: f,
		textNavigation: l,
		textNextPage: u,
		textPreviousPage: d,
		textToPage: e(() => o.value.pagesToPage || "_A_PAGINATION_TO_PAGE_{{page}}_")
	};
}
//#endregion
export { r as default };
