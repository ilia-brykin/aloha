import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyId as t } from "../../../const/AKeys.js";
import n from "../../../compositionAPI/VirtualListAPI.js";
import { computed as r, nextTick as i, onUpdated as a, ref as o, toRef as s, watch as c } from "vue";
import { get as l, isFunction as u } from "lodash-es";
//#region src/ui/ASelect/compositionAPI/VirtualAPI.js
var d = 28;
function f(f, { dataGrouped: p = r(() => void 0), disabledLocal: m = r(() => !1), groupsForLever: h = r(() => void 0), hasKeyGroup: g = r(() => !1), modelSearch: _ = r(() => ""), searching: v = o(!1), searchingElements: y = o({}), searchingGroups: b = o({}), searchingGroupsWithSearchInGroup: x = o({}), validDataSort: S = r(() => []) }) {
	let C = s(f, "isVirtual"), w = s(f, "virtualItemSize"), T = s(f, "virtualMinItems"), E = s(f, "virtualOverscan"), D = o(void 0), O = o(void 0), k = o(0), A = o(void 0), j = r(() => !!C.value && S.value.length >= T.value), M = () => {
		let e = [], t = h.value || {}, n = p.value || {}, r = ({ levelIndex: i, parent: a, groupLabels: o }) => {
			let s = t[i];
			s && (a ? s.filter((e) => e.allGroupKeys === `${a.allGroupKeys}_${e.groupKey}`) : s).forEach((t) => {
				let s = !1;
				if (v.value) {
					let e = `${a ? `${a.groupKey}_` : ""}${t.groupKey}`;
					if (s = !!x.value[e], !b.value[e] && !s) return;
				}
				let c = (n[t.allGroupKeys] || []).filter((e) => !v.value || s || y.value[e._a_id]);
				if (t.groupKey === "_not_grouped") {
					c.forEach((t) => e.push({
						item: t,
						groupLabels: o
					}));
					return;
				}
				e.push({
					isGroup: !0,
					groupKey: t.allGroupKeys,
					groupLabel: t.groupLabel,
					level: i,
					showSearchHighlight: s
				});
				let l = [...o, t.groupLabel];
				c.forEach((t) => e.push({
					item: t,
					groupLabels: l
				})), r({
					levelIndex: i + 1,
					parent: t,
					groupLabels: l
				});
			});
		};
		return r({
			levelIndex: 0,
			parent: void 0,
			groupLabels: []
		}), e;
	}, N = r(() => {
		if (!j.value) return [];
		let e;
		e = g.value ? M() : v.value ? S.value.filter((e) => y.value[e[t]]).map((e) => ({ item: e })) : S.value.map((e) => ({ item: e }));
		let n = 0;
		return e.forEach((e) => {
			e.isGroup || (e.posinset = n++);
		}), e;
	}), P = r(() => N.value), F = r(() => N.value.filter((e) => !e.isGroup).length), I = r(() => N.value.length), L = r(() => w.value || k.value || d), { blockTop: R, itemSizeLocal: z, pageSize: B, pinnedExtra: V, range: H, refresh: U, scrollToIndex: W, totalHeight: G } = n({
		count: I,
		enabled: j,
		itemSize: L,
		listRef: O,
		overscan: E,
		pinnedIndexes: r(() => A.value === void 0 ? [] : [A.value]),
		scrollRef: D
	}), K = r(() => P.value.slice(H.value.start, H.value.end + 1).map((e, t) => ({
		...e,
		index: H.value.start + t
	}))), q = r(() => V.value.map(({ index: e, top: t }) => ({
		...P.value[e],
		index: e,
		top: t
	}))), J = () => {
		if (w.value || !j.value) return;
		let e = D.value?.querySelector("[data-virtual-index]");
		if (!e) return;
		let t = e.style.height;
		e.style.height = "";
		let n = e.getBoundingClientRect().height;
		e.style.height = t, n > 0 && Math.abs(n - k.value) > .5 && (k.value = n);
	};
	a(() => {
		k.value || J();
	}), c(_, () => W(0, { align: "start" }), { flush: "post" });
	let Y = () => {
		j.value && (J(), U());
	}, X = (e) => {
		let t = e.target?.getAttribute?.("data-virtual-index");
		A.value = t == null ? void 0 : Number(t);
	}, Z = (e) => {
		O.value?.contains(e.relatedTarget) || (A.value = void 0);
	}, Q = (e) => {
		if (e.isGroup) return !0;
		let t = e.item;
		return !!(m.value || u(f.keyDisabledCallback) && f.keyDisabledCallback({ item: t }) || f.keyDisabled && l(t, f.keyDisabled));
	}, $ = (e, t) => {
		let n = P.value;
		for (let r = e; r >= 0 && r < n.length; r += t) if (!Q(n[r])) return r;
		return -1;
	}, ee = (e) => {
		W(e), i().then(() => {
			D.value?.querySelector(`[data-virtual-index="${e}"]`)?.focus({ preventScroll: !0 });
		});
	}, te = (t) => `${e({ placeholder: `${t._a_label ?? ""}` })}`.replace(/<[^>]*>/g, "").trim().toLowerCase();
	return {
		getVirtualCount: () => j.value ? F.value : 0,
		isVirtualActive: j,
		menuChildRef: D,
		moveFocusVirtual: ({ key: e, elements: t = [] }) => {
			if (!j.value) return !1;
			let n = document.activeElement?.getAttribute?.("data-virtual-index");
			if (n == null) return !1;
			let r = Number(n), i = P.value, a = i.length, o = t.indexOf(document.activeElement), s = (e) => !!e?.hasAttribute?.("data-virtual-index"), c = -1;
			if (e === "ArrowDown") {
				if (c = $(r + 1, 1), c === -1) {
					if (!s(t[0])) return !1;
					c = $(0, 1);
				}
			} else if (e === "ArrowUp") {
				if (c = $(r - 1, -1), c === -1) {
					if (o > 0 && !s(t[o - 1])) return !1;
					c = $(a - 1, -1);
				}
			} else if (e === "Home") c = $(0, 1);
			else if (e === "End") c = $(a - 1, -1);
			else if (e === "PageDown") c = $(Math.min(a - 1, r + B()), -1);
			else if (e === "PageUp") c = $(Math.max(0, r - B()), 1);
			else if (e.length === 1) {
				let t = e.toLowerCase();
				for (let e = 1; e <= a; e++) {
					let n = (r + e) % a;
					if (!Q(i[n]) && te(i[n].item).startsWith(t)) {
						c = n;
						break;
					}
				}
			}
			return c === -1 || ee(c), !0;
		},
		onFocusinVirtual: X,
		onFocusoutVirtual: Z,
		onShowVirtual: Y,
		virtualBlockTop: R,
		virtualItemSizeLocal: z,
		virtualItemsCount: F,
		virtualListRef: O,
		virtualPinnedItems: q,
		virtualTotalHeight: G,
		virtualWindowItems: K
	};
}
//#endregion
export { f as default };
