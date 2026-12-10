import e from "../../../../const/AKeysCode.js";
import { AKeyId as t } from "../../../../const/AKeys.js";
import { computed as n, toRef as r } from "vue";
import { filter as i, forEach as a } from "lodash-es";
// src/ui/ACheckbox/ACheckboxLegend/compositionAPI/EventsAPI.js
function o(o, { emit: s }, { isCheckedAll: c = n(() => !1), isIndeterminate: l = n(() => void 0) }) {
	let u = r(o, "data"), d = r(o, "dataKeyByKeyId"), f = r(o, "modelValue"), p = () => i(f.value || [], (e) => !d.value[e]), m = ({ model: e }) => (a(u.value, (n) => {
		let r = n[t];
		e.push(r);
	}), e), h = (e) => {
		let t = p();
		(l.value || !c.value) && (t = m({ model: t })), s("changeModelValue", {
			$event: e,
			model: t
		});
	}, g = (e) => {
		e.stopPropagation(), e.preventDefault(), h(e);
	};
	return {
		onClick: g,
		onKeydown: (t) => {
			(t.keyCode === e.enter || t.keyCode === e.space) && (g(t), t.stopPropagation(), t.preventDefault());
		}
	};
}
export { o as default };
