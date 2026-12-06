import { getTabDomId as e } from "./ATabAPI.js";
import { toRef as t } from "vue";
//#region src/ATabs/compositionAPI/KeyboardAPI.js
function n(n, { changeTab: r = () => {}, tabs: i }) {
	let a = t(n, "activation"), o = t(n, "id"), s = t(n, "isVertical"), c = (e) => s.value ? {
		next: "ArrowDown",
		prev: "ArrowUp"
	} : getComputedStyle(e.currentTarget).direction === "rtl" ? {
		next: "ArrowLeft",
		prev: "ArrowRight"
	} : {
		next: "ArrowRight",
		prev: "ArrowLeft"
	};
	return { onKeydownTablist: (t) => {
		let n = i.value.filter((e) => !e.isDisabled), s = t.target.closest?.("[role=\"tab\"]")?.id, l = n.findIndex((t) => e({
			parentId: o.value,
			tabId: t.tabId
		}) === s);
		if (l === -1) return;
		let u = c(t), d = n.length, f;
		if (t.key === u.next) f = n[(l + 1) % d];
		else if (t.key === u.prev) f = n[(l - 1 + d) % d];
		else if (t.key === "Home") f = n[0];
		else if (t.key === "End") f = n[d - 1];
		else return;
		t.preventDefault(), document.getElementById(e({
			parentId: o.value,
			tabId: f.tabId
		}))?.focus(), a.value !== "manual" && r({
			$event: t,
			tab: f.tab,
			tabId: f.tabId,
			index: f.index
		});
	} };
}
//#endregion
export { n as default };
