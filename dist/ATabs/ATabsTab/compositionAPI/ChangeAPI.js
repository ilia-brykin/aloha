import { computed as e, toRef as t } from "vue";
// src/ATabs/ATabsTab/compositionAPI/ChangeAPI.js
function n(n, { emit: r }, { isDisabled: i = e(() => !1), tabIdLocal: a = e(() => "") }) {
	let o = t(n, "index"), s = t(n, "tab");
	return { changeTabLocal: (e) => {
		i.value || r("changeTab", {
			$event: e,
			tab: s.value,
			tabId: a.value,
			index: o.value
		});
	} };
}
export { n as default };
