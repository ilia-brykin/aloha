import { getTabId as e } from "./ATabAPI.js";
import { isTabDisabled as t } from "../ATabsTab/compositionAPI/DisabledAPI.js";
import { computed as n, ref as r, toRef as i } from "vue";
import { find as a, get as o, isNil as s, some as c } from "lodash-es";
//#region src/ATabs/compositionAPI/ActiveAPI.js
function l(l, { emit: u }) {
	let d = i(l, "activeTabId"), f = i(l, "data"), p = i(l, "disabled"), m = i(l, "isChangeOutside"), h = i(l, "keyActive"), g = i(l, "keyDisabled"), _ = i(l, "keyId"), v = r(void 0), y = n(() => f.value.map((n, r) => ({
		tab: n,
		index: r,
		tabId: e({
			tab: n,
			index: r,
			keyId: _.value
		}),
		isDisabled: t({
			tab: n,
			disabled: p.value,
			keyDisabled: g.value
		})
	}))), b = n(() => (a(y.value, (e) => !e.isDisabled) || y.value[0])?.tabId), x = n(() => c(y.value, (e) => e.tabId === v.value) ? v.value : b.value), S = () => {
		s(d.value) || (v.value = d.value);
	};
	return {
		activeTabIdShown: x,
		changeTab: ({ $event: e, tab: t, tabId: n, index: r }) => {
			x.value !== n && (m.value || (v.value = n), u("change", {
				$event: e,
				tab: t,
				tabId: n,
				index: r
			}), u("update:activeTabId", n));
		},
		initActiveTabIdLocal: () => {
			if (S(), s(v.value)) {
				if (h.value) {
					let e = a(y.value, (e) => !e.isDisabled && o(e.tab, h.value));
					if (e) {
						v.value = e.tabId;
						return;
					}
				}
				v.value = b.value;
			}
		},
		setActiveTabIdLocal: S,
		tabs: y
	};
}
//#endregion
export { l as default };
