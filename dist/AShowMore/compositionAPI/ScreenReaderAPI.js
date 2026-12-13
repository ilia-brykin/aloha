import { computed as e, ref as t } from "vue";
//#region src/AShowMore/compositionAPI/ScreenReaderAPI.js
function n({ hasTextAndLength: n = e(() => !1), isOpen: r = t(!1) }) {
	return { textScreenReaderLocal: e(() => {
		if (!n.value) return r.value ? "_A_SHOW_MORE_LESS_SCREEN_READER_" : "_A_SHOW_MORE_MORE_SCREEN_READER_";
	}) };
}
//#endregion
export { n as default };
