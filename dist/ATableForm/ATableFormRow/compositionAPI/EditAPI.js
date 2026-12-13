import { ref as e, toRef as t } from "vue";
import { cloneDeep as n, set as r, unset as i } from "lodash-es";
//#region src/ATableForm/ATableFormRow/compositionAPI/EditAPI.js
function a(a, { errorsLocal: o = e(void 0) }) {
	let s = t(a, "changeModel"), c = t(a, "onCancelEditRow"), l = t(a, "row"), u = t(a, "rows"), d = t(a, "rowIndex"), f = t(a, "saveRow"), p = e(!1), m = e(void 0), h = ({ column: e, columnId: t, fullModel: a, id: c, item: u, model: d }) => {
		m.value ||= n(l.value) || {};
		let f;
		s.value && (f = s.value({
			modelAll: m.value,
			row: l.value,
			column: e,
			fullModel: a,
			model: d,
			id: c,
			item: u
		})), f?.model ? m.value = n(f.model) : a === void 0 ? r(m.value, t, d) : m.value = n(a), i(o.value, t);
	}, g = ({ trigger: e, id: t } = {}) => {
		c.value({
			row: l.value,
			rowIndex: d.value,
			trigger: e,
			id: t
		});
	};
	return {
		cancelEditRow: g,
		isSaving: p,
		modelLocal: m,
		saveEditRow: async ({ id: e } = {}) => {
			if (!p.value) {
				o.value = {}, p.value = !0;
				try {
					let t = await f.value({
						model: n(m.value),
						row: l.value,
						rowIndex: d.value,
						rows: u.value
					});
					if (t?.errors) {
						o.value = n(t.errors);
						return;
					}
					g({
						trigger: "save",
						id: e
					});
				} catch (e) {
					o.value = e;
				} finally {
					p.value = !1;
				}
			}
		},
		updateModelLocal: h
	};
}
//#endregion
export { a as default };
