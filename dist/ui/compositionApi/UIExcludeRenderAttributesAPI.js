import { computed as e, toRef as t } from "vue";
import { forEach as n } from "lodash-es";
//#region src/ui/compositionApi/UIExcludeRenderAttributesAPI.js
function r(r) {
	let i = t(r, "excludeRenderAttributes");
	return { attributesToExcludeFromRender: e(() => {
		let e = {};
		return n(i.value, (t) => {
			e[t] = void 0;
		}), e;
	}) };
}
//#endregion
export { r as default };
