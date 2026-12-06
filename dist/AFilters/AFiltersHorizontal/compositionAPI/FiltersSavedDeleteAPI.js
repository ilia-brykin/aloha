import e from "../../../compositionAPI/AConfirmAPI.js";
import t from "../../../compositionAPI/ANotificationAPI.js";
import { computed as n, ref as r, toRef as i } from "vue";
//#region src/AFilters/AFiltersHorizontal/compositionAPI/FiltersSavedDeleteAPI.js
function a(a, { changeModelFiltersSaved: o = () => {}, idFilterTop: s = n(() => ""), isModelFilterSavedNew: c = n(() => !1), modelFiltersSaved: l = r(void 0) }) {
	let u = i(a, "id"), d = i(a, "updateFiltersSaved"), { changeConfirmOptions: f, closeConfirm: p, isModalHidden: m, openConfirm: h } = e(), { addNotification: g } = t(), _ = n(() => `${u.value}btn_save`), v = n(() => c.value ? "_A_FILTERS_DELETE_FILTER_SAVED_BTN_DISABLED_" : { mobile: "_A_FILTERS_DELETE_FILTER_SAVED_BTN_" }), y = n(() => c.value ? "_A_FILTERS_DELETE_FILTER_SAVED_BTN_DISABLED_" : "_A_FILTERS_DELETE_FILTER_SAVED_BTN_"), b = async () => {
		f({ loading: !0 });
		try {
			await d.value({
				action: "delete",
				label: l.value
			});
		} catch {
			g({
				text: "_A_FILTERS_DELETE_FILTER_MSG_ERROR_{{name}}_",
				type: "danger",
				extra: { name: l.value }
			}), f({ loading: !1 });
			return;
		}
		g({
			text: "_A_FILTERS_DELETE_FILTER_MSG_SUCCESS_{{name}}_",
			extra: { name: l.value }
		}), f({ loading: !1 }), p(), o({
			model: void 0,
			isDelete: !0
		});
	};
	return {
		buttonDeleteId: _,
		isConfirmHidden: m,
		openDeleteConfirm: () => {
			h({
				headerText: "_A_FILTERS_DELETE_FILTER_HEADER_{{name}}_",
				bodyHtml: "_A_FILTERS_DELETE_FILTER_BODY_{{name}}_",
				extra: { name: l.value },
				save: b,
				selectorCloseIds: [_.value, s.value],
				saveButtonText: "_A_FILTERS_DELETE_FILTER_BTN_DELETE_",
				stop: !0,
				zIndex: 1901,
				backdropZIndex: 1900
			});
		},
		textScreenreaderButtonDeleteFiltersSaved: y,
		titleButtonDeleteFiltersSaved: v
	};
}
//#endregion
export { a as default };
