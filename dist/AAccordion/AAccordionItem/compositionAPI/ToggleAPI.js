import { AKeyId as e } from "../../../const/AKeys.js";
import { computed as t, inject as n, toRef as r } from "vue";
import { cloneDeep as i, filter as a } from "lodash-es";
//#region src/AAccordion/AAccordionItem/compositionAPI/ToggleAPI.js
function o(o) {
	let s = r(o, "isParentOpen"), c = r(o, "item"), l = r(o, "itemIndex"), u = r(o, "keyId"), d = r(o, "parentsIds"), f = r(o, "parentIndexes"), p = n("idsForOpen"), m = n("toggle"), h = t(() => c.value[e]), g = t(() => s.value ? p.value.indexOf(h.value) !== -1 : !1), _ = t(() => {
		let e = i(d.value);
		return e.push(`${h.value}`), e;
	}), v = t(() => f.value.join(".")), y = t(() => v.value ? `${v.value}.${l.value}` : `${l.value}`);
	return {
		closeItemIfOpen: () => {
			g.value && u.value && (p.value = a(p.value, (e) => e !== h.value));
		},
		currentId: h,
		isOpen: g,
		parentIndexesForChild: t(() => {
			let e = i(f.value);
			return e.push(`${y.value}`), e;
		}),
		parentsIdsForChild: _,
		toggleLocal: (e) => {
			m({
				$event: e,
				parentsIds: d.value,
				isOpen: g.value,
				item: c.value,
				itemIndex: l.value
			});
		}
	};
}
//#endregion
export { o as default };
