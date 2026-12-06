import { computed as e, watch as t } from "vue";
//#region src/ui/compositionApi/UiDataWatchEmitAPI.js
function n({ emit: n }, { dataKeyByKeyIdLocal: r = e(() => ({})), dataLocal: i = e(() => ({})) }) {
	t(i, () => {
		n("updateData", { dataKeyByKeyId: r.value });
	}, {
		immediate: !0,
		deep: !0
	});
}
//#endregion
export { n as default };
