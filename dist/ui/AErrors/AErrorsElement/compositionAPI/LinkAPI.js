import "../../../../const/AKeys.js";
import { AFormPluginOptions as e } from "../../../../plugins/AFormPlugin.js";
import { setFocusToElement as t } from "../../../../utils/utilsDOM.js";
import { computed as n, toRef as r } from "vue";
import { get as i, isFunction as a, isNil as o, isPlainObject as s, size as c } from "lodash-es";
//#region src/ui/AErrors/AErrorsElement/compositionAPI/LinkAPI.js
function l(l) {
	let u = r(l, "errorKey"), d = r(l, "errorLabels"), f = r(l, "goToError"), p = r(l, "id"), m = r(l, "isErrorLink"), h = n(() => i(d.value, "_a_id") || p.value), g = n(() => s(d.value) && d.value._a_link && m.value), _ = n(() => {
		let e = h.value;
		return o(u.value) || (e = `${e}_${u.value}`), c(e) > 0 ? `${e}` : void 0;
	});
	return {
		goToErrorLocal: (n) => {
			if (n?.preventDefault?.(), a(f.value)) return f.value({
				id: h.value,
				key: u.value
			});
			let r = _.value;
			if (r) {
				if (a(e.goToErrorCallback)) {
					e.goToErrorCallback({ idStr: r });
					return;
				}
				let n = document.getElementById(r);
				n && t({ element: n });
			}
		},
		isErrorLinkLocal: g,
		targetId: _
	};
}
//#endregion
export { l as default };
