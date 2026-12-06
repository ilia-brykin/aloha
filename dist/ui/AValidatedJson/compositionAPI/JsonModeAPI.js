import { aSortBy as e } from "../../../utils/utils.js";
import { AKeyId as t } from "../../../const/AKeys.js";
import { setFocusToElement as n } from "../../../utils/utilsDOM.js";
import { computed as r, nextTick as i, ref as a, toRef as o } from "vue";
import { cloneDeep as s, forEach as c, isEmpty as l, isPlainObject as u } from "lodash-es";
//#region src/ui/AValidatedJson/compositionAPI/JsonModeAPI.js
function d(d, { emit: f }, { htmlIdLocal: p = r(() => void 0) }) {
	let m = o(d, "change"), h = o(d, "id"), g = o(d, "keyId"), _ = o(d, "modelValue"), v = o(d, "sortId"), y = a(!1), b = r(() => u(_.value) ? _.value : {}), x = r(() => {
		let n = [];
		return c(s(b.value), (e, r) => {
			e[t] = r, n.push(e);
		}), v.value ? e(n, [v.value]) : n;
	});
	return {
		closeModalCreateJsonMode: ({ model: e } = {}) => {
			if (e) {
				let t = s(b.value), n = e[g.value || "_a_id"];
				t[n] = e, f("update:modelValue", s(t)), m.value({
					currentModel: t,
					model: t,
					id: h.value
				});
			}
			y.value = !1;
		},
		deleteJsonMode: ({ key: e }) => {
			let t = s(b.value);
			delete t[e], f("update:modelValue", s(t)), m.value({
				currentModel: t,
				model: t,
				id: h.value
			}), i().then(() => {
				n({ selector: `#${p.value}` });
			});
		},
		isModelJsonModeEmpty: r(() => l(b.value)),
		isModalCreateJsonModeVisible: y,
		modelJsonMode: b,
		modelJsonModeSorted: x,
		openModalCreateJsonMode: () => {
			y.value = !0;
		},
		updateJsonMode: ({ model: e, key: t, oldKey: n }) => {
			let r = s(b.value);
			delete r[n], r[t] = e, f("update:modelValue", s(r)), m.value({
				currentModel: r,
				model: r,
				id: h.value
			});
		}
	};
}
//#endregion
export { d as default };
