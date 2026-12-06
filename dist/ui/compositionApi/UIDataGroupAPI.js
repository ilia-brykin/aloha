import { aOrderBy as e, extractTextFromHtml as t } from "../../utils/utils.js";
import { getTranslatedText as n, isPlaceholderTranslate as r } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { AKeyId as i } from "../../const/AKeys.js";
import { computed as a, toRef as o } from "vue";
import { cloneDeep as s, forEach as c, get as l, isArray as u, isFunction as d, isNil as f, isString as p, values as m } from "lodash-es";
//#region src/ui/compositionApi/UIDataGroupAPI.js
function h(h, { data: g = a(() => []) }) {
	let _ = o(h, "alwaysTranslate"), v = o(h, "keyGroup"), y = o(h, "keyGroupLabelCallback"), b = o(h, "searchTextInHtml"), x = o(h, "sortOrderGroup"), S = o(h, "translateGroup"), C = a(() => u(v.value) ? v.value : p(v.value) ? [v.value] : []), w = a(() => C.value.length > 0), T = a(() => {
		if (!w.value) return;
		let a = {};
		return c(C.value, (e, t) => {
			a[t] = {};
		}), c(g.value, (e) => {
			let o, u = [], p = "";
			c(C.value, (c, m) => {
				let h = l(e, c);
				if ((f(h) || h === "") && (h = "_not_grouped"), p += `${p ? "_" : ""}${h}`, !a[m][p]) {
					let i = d(y.value) ? y.value({
						group: h,
						item: e
					}) : h;
					S.value && r(i) && (i = n({
						placeholder: i,
						alwaysTranslate: _.value
					})), a[m][p] = {
						groupKey: h,
						groupLabel: i,
						groupParentKey: o,
						allGroupKeys: p,
						allParentKeys: s(u),
						data: [],
						dataKeyByKeyId: {}
					}, b.value && (a[m][p].groupLabelSearch = t(i));
				}
				a[m][p].data.push(e), a[m][p].dataKeyByKeyId[e[i]] = e, o = h, u.push(h);
			});
		}), c(a, (e, t) => {
			a[t] = m(e);
		}), x.value && c(a, (t, n) => {
			a[n] = e(t, ["groupLabel"], [x.value]);
		}), a;
	});
	return {
		dataGrouped: a(() => {
			if (!w.value) return;
			let e = {};
			return c(g.value, (t) => {
				let n = "";
				c(C.value, (e) => {
					let r = l(t, e);
					if (f(r) || r === "") return r = "_not_grouped", n += `${n ? "_" : ""}${r}`, !1;
					n += `${n ? "_" : ""}${r}`;
				}), e[n] = e[n] || [], e[n].push(t);
			}), e;
		}),
		groupsForLever: T,
		hasKeyGroup: w,
		keyGroupArray: C
	};
}
//#endregion
export { h as default };
