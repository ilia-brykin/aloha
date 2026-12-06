import { computed as e, toRef as t } from "vue";
import { isFunction as n } from "lodash-es";
//#region src/APagination/APaginationCountPerPage/compositionAPI/TextsAPI.js
function r(r, { extraForTranslate: i = e(() => ({})) }) {
	let a = t(r, "texts"), o = e(() => n(a.value.countFromTo) ? a.value.countFromTo({
		start: i.value.start,
		current: i.value.current,
		count: i.value.count
	}) : a.value.countFromTo || "_A_COUNT_PER_PAGE_{{start}}_{{current}}_{{count}}_"), s = e(() => a.value.countPerPage || "_A_COUNT_PER_PAGE_"), c = e(() => n(a.value.countPerPageItem));
	return {
		getTextCountPerPageItem: ({ count: e }) => {
			if (c.value) return a.value.countPerPageItem({ count: e });
		},
		isTextCountPerPageItemFunction: c,
		textCountFromTo: o,
		textCountPerPage: s,
		textCountPerPageItem: e(() => a.value.countPerPageItem || "_A_COUNT_PER_PAGE_ITEM_{{count}}_")
	};
}
//#endregion
export { r as default };
