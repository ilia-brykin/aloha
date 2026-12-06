import { computed as e, toRef as t } from "vue";
//#region src/ui/AMultiselectOrdered/AMultiselectOrderedItem/compositionAPI/EventsAPI.js
function n(n, { emit: r }, { getIdBtnDown: i = () => {}, getIdBtnUp: a = () => {} }) {
	let o = t(n, "id"), s = t(n, "index"), c = t(n, "isLastItem"), l = t(n, "modelValue"), u = e(() => s.value === 0);
	return {
		deleteItem: () => {
			r("deleteItem", { modelValue: l.value });
		},
		isFirstItem: u,
		onDownItem: () => {
			c.value || r("downItem", {
				index: s.value,
				idForFocus: i({
					id: o.value,
					index: s.value + 1
				})
			});
		},
		onUpItem: () => {
			u.value || r("upItem", {
				index: s.value,
				idForFocus: a({
					id: o.value,
					index: s.value - 1
				})
			});
		}
	};
}
//#endregion
export { n as default };
