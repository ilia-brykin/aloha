import { typesModelArray as e, typesModelObject as t } from "../../../ui/const/AUiTypes.js";
import { computed as n, ref as r, toRef as i } from "vue";
import { cloneDeep as a, filter as o, forEach as s, isPlainObject as c } from "lodash-es";
//#region src/AFilters/AFilters/compositionAPI/CloseFilterAPI.js
function l(l, { emit: u }, { filtersHorizontalRef: d = r(void 0), filtersVisibleAll: f = n(() => []), onUpdateModelFilters: p = () => {} }) {
	let m = i(l, "appliedModel"), h = i(l, "unappliedModel"), g = () => {
		d.value?.initModelFiltersSaved();
	}, _ = ({ filter: n, keyId: r, modelArray: i, appliedModelLocal: a, unappliedModelLocal: s }) => {
		let l = n.id;
		return e.value[n.type] ? (a[l] && a[l].length && (a[l] = i ? o(a[l], (e) => i.indexOf(e) === -1) : []), s[l] && s[l].length && (s[l] = i ? o(s[l], (e) => i.indexOf(e) === -1) : [])) : t.value[n.type] && r ? (c(s?.[l]) && (s[l][r] = void 0), c(a?.[l]) && (a[l][r] = void 0)) : (s[l] = void 0, a[l] = void 0), {
			appliedModelLocal: a,
			unappliedModelLocal: s
		};
	};
	return {
		closeAllFilters: () => {
			let e = a(m.value), t = a(h.value);
			s(f.value, (n) => {
				let r = _({
					filter: n,
					appliedModelLocal: e,
					unappliedModelLocal: t
				});
				e = r.appliedModelLocal, t = r.unappliedModelLocal;
			}), g(), u("update:unappliedModel", t), u("update:appliedModel", e), setTimeout(() => {
				p({ fullModel: m.value });
			});
		},
		closeFilterValue: ({ filter: e, keyId: t, modelArray: n }) => {
			let r = a(m.value), i = a(h.value), { appliedModelLocal: o, unappliedModelLocal: s } = _({
				filter: e,
				keyId: t,
				modelArray: n,
				appliedModelLocal: r,
				unappliedModelLocal: i
			});
			u("update:unappliedModel", s), u("update:appliedModel", o), setTimeout(() => {
				p({ fullModel: m.value });
			});
		}
	};
}
//#endregion
export { l as default };
