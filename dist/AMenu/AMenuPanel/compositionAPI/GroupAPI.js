import { computed as e, toRef as t } from "vue";
import { forEach as n, get as r, isNil as i } from "lodash-es";
//#region src/AMenu/AMenuPanel/compositionAPI/GroupAPI.js
function a(a) {
	let o = t(a, "panelItems"), s = t(a, "keyGroup"), c = e(() => {
		let e = [], t = {};
		return n(o.value, (n) => {
			let a = r(n, s.value);
			i(a) ? e.push(n) : (t[a] = t[a] || [], t[a].push(n));
		}), {
			withoutGroup: e,
			withGroup: t
		};
	});
	return {
		isItemsWithoutGroup: e(() => c.value.withoutGroup.length > 0),
		itemsGroup: c
	};
}
//#endregion
export { a as default };
