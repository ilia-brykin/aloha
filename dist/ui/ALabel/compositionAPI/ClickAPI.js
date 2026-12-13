import e from "../../../utils/EventBus.js";
import { getLabelClickEventName as t } from "../../utils/utils.js";
import { computed as n, toRef as r } from "vue";
import { isFunction as i } from "lodash-es";
//#region src/ui/ALabel/compositionAPI/ClickAPI.js
function a(a, { idLabelLocal: o = n(() => ""), preventLocal: s = n(() => !1), stopLocal: c = n(() => !1) }) {
	let l = r(a, "clickLabel"), u = r(a, "id");
	return { onClick: ({ $event: n }) => {
		i(l.value) && l.value({
			id: u.value,
			idLabel: o.value,
			$event: n
		}), s.value && n?.preventDefault(), c.value && n?.stopPropagation(), setTimeout(() => {
			e.$emit(t(u.value), {
				id: u.value,
				idLabel: o.value,
				$event: n
			});
		});
	} };
}
//#endregion
export { a as default };
