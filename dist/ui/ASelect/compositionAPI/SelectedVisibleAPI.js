import "../../../const/AKeys.js";
import { computed as e } from "vue";
import { get as t, isNil as n } from "lodash-es";
//#region src/ui/ASelect/compositionAPI/SelectedVisibleAPI.js
function r({ dataSelected: r = e(() => []), keyGroupArray: i = e(() => []), searching: a = e(() => !1), searchingElements: o = e(() => ({})), searchingElementsExclusive: s = e(() => ({})), searchingElementsExtra: c = e(() => ({})), searchingGroupsWithSearchInGroup: l = e(() => ({})) } = {}) {
	let u = e(() => ({
		...o.value,
		...c.value,
		...s.value
	})), d = e(() => a.value ? r.value.filter((e) => {
		if (u.value[e._a_id]) return !0;
		let r = "";
		return i.value.some((i) => {
			let a = t(e, i);
			return (n(a) || a === "") && (a = "_not_grouped"), r += `${r ? "_" : ""}${a}`, l.value[r];
		});
	}) : r.value);
	return {
		dataSelectedVisible: d,
		searchingElementsSelected: u,
		searchingGroupsVisible: e(() => {
			if (!a.value) return {};
			let e = {};
			return d.value.forEach((r) => {
				let a = "";
				i.value.forEach((i) => {
					let o = t(r, i);
					(n(o) || o === "") && (o = "_not_grouped"), a += `${a ? "_" : ""}${o}`, e[a] = !0;
				});
			}), e;
		})
	};
}
//#endregion
export { r as default };
