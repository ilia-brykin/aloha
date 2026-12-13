import { AKeyId as e } from "../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { cloneDeep as r, forEach as i, get as a, isUndefined as o, take as s } from "lodash-es";
//#region src/ui/ASelect/compositionAPI/ModelChangeAPI.js
function c(c, { changeModel: l = () => {}, dataAll: u = t(() => []), dataGrouped: d = t(() => ({})), dataKeyByKeyIdLocal: f = t(() => ({})), disabledLocal: p = t(() => !1), isModeOnePerGroup: m = t(() => !1), isMultiselect: h = t(() => !1), togglePopover: g = () => {} }) {
	let _ = n(c, "countMultiselect"), v = n(c, "deselectable"), y = n(c, "disabled"), b = n(c, "exclusiveOptionValue"), x = n(c, "isCloseByClick"), S = n(c, "isExclusiveOptionEnabled"), C = n(c, "keyGroup"), w = n(c, "maxCountMultiselect"), T = n(c, "modelValue"), E = t(() => !h.value || !w.value ? !1 : a(T.value, "length") >= w.value), D = t(() => o(x.value) ? !h.value : x.value), O = ({ modelValueLocal: t, currentValue: n, dataItem: r }) => {
		let o = a(r, C.value), s = d.value?.[o] || [];
		return i(s, (n) => {
			let r = n[e], i = t.indexOf(r);
			i !== -1 && t.splice(i, 1);
		}), t.push(n), t;
	}, k = ({ currentValue: e, $event: t, isSelected: n, dataItem: i }) => {
		let a;
		if (h.value) {
			if (a = r(T.value) || [], n) {
				let t = a.indexOf(e);
				a.splice(t, 1), S.value && e === b.value && (a = []);
			} else if (S.value && e === b.value) a = [e];
			else if (m.value) {
				if (a = O({
					modelValueLocal: a,
					currentValue: e,
					dataItem: i
				}), w.value && a.length > w.value) return;
			} else {
				if (E.value) return;
				a.push(e);
			}
		} else if (n) {
			if (v.value) a = void 0;
			else return;
		} else a = e;
		l({
			model: a,
			$event: t,
			currentModel: e,
			item: f.value[e]
		}), D.value && g();
	}, A = (e) => {
		l({
			model: s(T.value, _.value),
			$event: e
		});
	}, j = () => {
		p.value || l({ model: u.value.map((t) => t[e]) });
	}, M = (e) => {
		(e.key === "Enter" || e.key === " ") && (j(), e.preventDefault());
	}, N = () => {
		y.value || l({ model: [] });
	};
	return {
		deleteExceededItems: A,
		onChangeModelValue: k,
		onDeselectAll: N,
		onKeydownDeselectAll: (e) => {
			(e.key === "Enter" || e.key === " ") && (N(), e.preventDefault());
		},
		onKeydownSelectAll: M,
		onSelectAll: j
	};
}
//#endregion
export { c as default };
