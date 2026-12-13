import { aOrderBy as e } from "../../utils/utils.js";
import { filterActionsDivider as t, filterActionsHiddenAndDivider as n } from "../../utils/actions.js";
import { computed as r, toRef as i } from "vue";
import { filter as a, forEach as o, get as s, isArray as c, isFunction as l, isNil as u, isString as d } from "lodash-es";
//#region src/ADropdown/compositionAPI/ActionsAPI.js
function f(f) {
	let p = i(f, "actions"), m = i(f, "keyGroup"), h = i(f, "keyGroupLabelCallback"), g = i(f, "sortOrderGroup"), _ = r(() => c(m.value) ? m.value : d(m.value) ? [m.value] : []), v = r(() => _.value.length > 0), y = (e) => {
		let n = [], r;
		return o(e, (e, t) => {
			e.type === "header" ? (r = {
				__isDropdownGroup: !0,
				children: [],
				groupKey: `header_${t}`,
				groupLabel: e.text,
				groupExtra: e.extra,
				groupClass: e.class
			}, n.push(r)) : e.type === "divider" ? (r = void 0, n.push(e)) : r ? r.children.push(e) : n.push(e);
		}), t({ actions: n.filter((e) => !e.__isDropdownGroup || e.children.length) });
	}, b = r(() => a(p.value, (e) => !e.isHidden)), x = ({ actionsLocal: n = [], levelIndex: r = 0, parentGroups: i = [] }) => {
		if (r >= _.value.length) return y(t({ actions: n }));
		let a = [], c = {};
		o(n, (e) => {
			let t = s(e, _.value[r]);
			u(t) || t === "" ? a.push(e) : (c[t] || (c[t] = {
				groupKey: t,
				item: e,
				actions: []
			}), c[t].actions.push(e));
		});
		let d = [];
		a.length && d.push(...x({
			actionsLocal: a,
			levelIndex: r + 1,
			parentGroups: i
		}));
		let f = Object.values(c).map((e) => {
			let t = x({
				actionsLocal: e.actions,
				levelIndex: r + 1,
				parentGroups: [...i, e.groupKey]
			});
			if (t.length) return {
				__isDropdownGroup: !0,
				children: t,
				groupKey: e.groupKey,
				groupLabel: l(h.value) ? h.value({
					group: e.groupKey,
					item: e.item,
					inDropdown: !0,
					levelIndex: r,
					parentGroups: i
				}) : e.groupKey
			};
		}).filter(Boolean);
		return g.value && (f = e(f, ["groupLabel"], [g.value])), d.push(...f), d;
	}, S = r(() => v.value ? x({ actionsLocal: b.value }) : y(n({ actions: b.value }))), C = r(() => {
		let e = (t) => t.some((t) => t.__isDropdownGroup ? e(t.children) : t.type === "template");
		return e(S.value);
	});
	return {
		actionsFiltered: S,
		hasActions: r(() => S.value.length > 0),
		hasTemplateActions: C,
		hasKeyGroup: v,
		keyGroupArray: _
	};
}
//#endregion
export { f as default };
