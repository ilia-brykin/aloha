import e from "../../../compositionAPI/ANotificationAPI.js";
import { computed as t, ref as n, toRef as r } from "vue";
//#region src/AFilters/AFiltersSaveModal/compositionAPI/SaveAPI.js
function i(i, { emit: a }, { isUpdate: o = t(() => !1), model: s = n({}) }) {
	let c = r(i, "changeModelFiltersSaved"), l = r(i, "updateFiltersSaved"), u = n(void 0), { addNotification: d } = e(), f = t(() => !s.value.name), p = () => {
		a("close");
	};
	return {
		close: p,
		disabledBtnSave: f,
		loading: u,
		save: async () => {
			u.value = !0;
			let e = o.value;
			try {
				await l.value({
					action: e ? "update" : "create",
					label: s.value.name
				});
			} catch {
				d({
					text: "_A_FILTERS_SAVE_MSG_ERROR_",
					type: "danger"
				}), u.value = !1;
				return;
			}
			d({
				text: e ? "_A_FILTERS_SAVE_MSG_SUCCESS_UPDATE_{{name}}_" : "_A_FILTERS_SAVE_MSG_SUCCESS_CREATE_{{name}}_",
				extra: { name: s.value.name }
			}), c.value({
				model: s.value.name,
				isCreateOrEdit: !0
			}), p(), u.value = !1;
		}
	};
}
//#endregion
export { i as default };
