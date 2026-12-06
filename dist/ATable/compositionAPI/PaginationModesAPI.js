import { computed as e, toRef as t } from "vue";
//#region src/ATable/compositionAPI/PaginationModesAPI.js
function n(n, { isMobile: r = e(() => !1) }) {
	let i = t(n, "pagination");
	return { paginationModes: e(() => r.value ? i.value?.modes?.mobile || {
		perPage: {
			mode: "select",
			position: 0,
			showTextCountFromTo: !1
		},
		pagination: {
			mode: "short",
			position: 1
		}
	} : i.value?.modes?.desktop || {
		perPage: {
			mode: "group",
			position: 0,
			showTextCountFromTo: !0
		},
		pagination: {
			mode: "normal",
			position: 1
		}
	}) };
}
//#endregion
export { n as PaginationModesAPI };
