import { computed as e, toRef as t } from "vue";
import { filter as n, isNil as r } from "lodash-es";
//#region src/ui/ACheckboxRadioGroups/compostionAPI/DataAPI.js
function i(i) {
	let a = t(i, "levelIndex"), o = t(i, "groupsForLever"), s = t(i, "groupParentKey"), c = e(() => !!o.value[a.value]);
	return {
		currentGroups: e(() => {
			let e = o.value[a.value];
			return r(s.value) ? e : n(o.value[a.value], ["groupParentKey", s.value]);
		}),
		isComponentVisible: c
	};
}
//#endregion
export { i as default };
