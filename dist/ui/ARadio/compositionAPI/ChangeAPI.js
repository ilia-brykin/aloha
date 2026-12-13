import { computed as e, toRef as t } from "vue";
import { forEach as n } from "lodash-es";
//#region src/ui/ARadio/compositionAPI/ChangeAPI.js
function r(r, { changeModel: i = () => {}, dataKeyByKeyIdLocal: a = e(() => ({})) }) {
	let o = t(r, "disabled"), s = t(r, "isModelArray"), c = t(r, "modelValue");
	return { onChangeModelValue: ({ model: e, $event: t }) => {
		o.value || (s.value ? !c.value || c.value.length === 0 ? setTimeout(() => {
			i({
				model: [e],
				$event: t
			});
		}) : setTimeout(() => {
			let r = [];
			n(c.value, (e) => {
				a.value[e] || r.push(e);
			}), r.push(e), i({
				model: r,
				$event: t
			});
		}) : setTimeout(() => {
			i({
				model: e,
				$event: t
			});
		}));
	} };
}
//#endregion
export { r as default };
