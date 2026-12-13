import { setFocusToElement as e } from "../../../utils/utilsDOM.js";
import { computed as t, nextTick as n, ref as r, toRef as i } from "vue";
import { cloneDeep as a, get as o, isArray as s, set as c } from "lodash-es";
//#region src/ui/AValidatedJson/compositionAPI/ListModeAPI.js
function l(l, { emit: u }, { htmlIdLocal: d = t(() => void 0) }) {
	let f = i(l, "change"), p = i(l, "id"), m = i(l, "errors"), h = i(l, "valueKey"), g = i(l, "modelValue"), _ = r(!1), v = t(() => s(g.value) ? g.value : []), y = t(() => h.value ? v.value.map((e) => c({}, h.value, e)) : v.value), b = (e) => h.value ? o(e, h.value) : e, x = (e) => {
		let t = m.value?.[e];
		return h.value && (typeof t == "string" || s(t)) ? c({}, h.value, t) : t;
	}, S = () => {
		_.value = !0;
	}, C = ({ model: e } = {}) => {
		if (e) {
			let t = a(v.value);
			t.push(b(e)), u("update:modelValue", a(t)), f.value({
				currentModel: t,
				model: t,
				id: p.value
			});
		}
		_.value = !1;
	}, w = ({ index: t }) => {
		if (t === 0) return;
		let r = a(v.value), i = r[t];
		r.splice(t, 1), r.splice(t - 1, 0, i), u("update:modelValue", a(r)), f.value({
			currentModel: r,
			model: r,
			id: p.value
		}), n().then(() => {
			let n = `#${d.value}_btn_move_up_${t - 1}`;
			e({ selector: n });
		});
	}, T = ({ index: t }) => {
		if (t >= v.value.length - 1) return;
		let r = a(v.value), i = r[t];
		r.splice(t, 1), r.splice(t + 1, 0, i), u("update:modelValue", a(r)), f.value({
			currentModel: r,
			model: r,
			id: p.value
		}), n().then(() => {
			let n = `#${d.value}_btn_move_down_${t + 1}`;
			e({ selector: n });
		});
	};
	return {
		closeModalCreateListMode: C,
		deleteListMode: ({ index: t }) => {
			let r = a(v.value);
			r.splice(t, 1), u("update:modelValue", a(r)), f.value({
				currentModel: r,
				model: r,
				id: p.value
			}), n().then(() => {
				e({ selector: `#${d.value}` });
			});
		},
		isModalCreateListModeVisible: _,
		getListModeErrors: x,
		listModeItems: y,
		modelListMode: v,
		moveListMode: ({ action: e, index: t }) => {
			e === "up" ? w({ index: t }) : T({ index: t });
		},
		openModalCreateListMode: S,
		updateListMode: ({ index: e, model: t }) => {
			let n = a(v.value);
			n.splice(e, 1, b(t)), u("update:modelValue", a(n)), f.value({
				currentModel: n,
				model: n,
				id: p.value
			});
		}
	};
}
//#endregion
export { l as default };
