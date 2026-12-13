import "../../../../const/AKeys.js";
import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ui/AValidatedJson/AValidatedJsonItem/compositionAPI/UpdateAPI.js
function r(r, { emit: i }) {
	let a = n(r, "keyId"), o = n(r, "mode"), s = n(r, "modelIndex"), c = n(r, "modelItem"), l = n(r, "parentHtmlId"), u = t(!1);
	return {
		btnOpenModalUpdateId: e(() => `${l.value}_btn_open_modal_update_${s.value}`),
		closeModalUpdate: ({ model: e } = {}) => {
			if (u.value = !1, e) {
				if (o.value === "list") i("update", {
					index: s.value,
					model: e
				});
				else {
					let t = c.value[a.value || "_a_id"], n = e[a.value || "_a_id"];
					i("update", {
						model: e,
						key: n,
						oldKey: t
					});
				}
			}
		},
		isModalUpdateVisible: u,
		openModalUpdate: () => {
			u.value = !0;
		}
	};
}
//#endregion
export { r as default };
