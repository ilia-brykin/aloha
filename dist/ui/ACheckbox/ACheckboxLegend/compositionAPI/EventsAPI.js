import { AKeyId as e } from "../../../../const/AKeys.js";
import t from "../../../../const/AKeysCode.js";
import { computed as n, toRef as r } from "vue";
import { filter as i, forEach as a } from "lodash-es";
//#region src/ui/ACheckbox/ACheckboxLegend/compositionAPI/EventsAPI.js
function o(o, { emit: s }, { isCheckedAll: c = n(() => !1), isIndeterminate: l = n(() => void 0) }) {
	let u = r(o, "data"), d = r(o, "dataKeyByKeyId"), f = r(o, "modelValue"), p = () => i(f.value || [], (e) => !d.value[e]), m = ({ model: t }) => (a(u.value, (n) => {
		let r = n[e];
		t.push(r);
	}), t), h = (e) => {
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
		onKeydown: (e) => {
			(e.keyCode === t.enter || e.keyCode === t.space) && (g(e), e.stopPropagation(), e.preventDefault());
		}
	};
}
//#endregion
export { o as default };
