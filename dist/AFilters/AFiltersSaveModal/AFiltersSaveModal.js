import e from "../../AAlert/AAlert.js";
import t from "../../AModalForm/AModalForm.js";
import n from "./compositionAPI/DataFormAPI.js";
import r from "./compositionAPI/ModelAPI.js";
import i from "./compositionAPI/SaveAPI.js";
import { h as a } from "vue";
//#region src/AFilters/AFiltersSaveModal/AFiltersSaveModal.js
var o = {
	name: "AFiltersSaveModal",
	props: {
		changeModelFiltersSaved: {
			type: Function,
			required: !0
		},
		filtersSaved: {
			type: Array,
			required: !0
		},
		isModelFilterSavedNew: {
			type: Boolean,
			required: !0
		},
		modelFiltersSaved: {
			type: String,
			required: !1,
			default: void 0
		},
		selectorCloseIds: {
			type: String,
			required: !0
		},
		updateFiltersSaved: {
			type: Function,
			required: !0
		}
	},
	emits: ["close"],
	setup(e, t) {
		let { initModel: a, model: o, updateModel: s } = r(e), { dataForm: c, isUpdate: l } = n(e, { model: o }), { close: u, disabledBtnSave: d, loading: f, save: p } = i(e, t, {
			isUpdate: l,
			model: o
		});
		return a(), {
			close: u,
			dataForm: c,
			disabledBtnSave: d,
			initModel: a,
			loading: f,
			model: o,
			save: p,
			updateModel: s
		};
	},
	render() {
		return a(t, {
			close: this.close,
			dataForm: this.dataForm,
			disabledSave: this.disabledBtnSave,
			headerText: "_A_FILTERS_SAVE_MODAL_HEADER_",
			modelValue: this.model,
			idPrefix: "modal_filter_top_",
			loading: this.loading,
			selectorCloseIds: this.selectorCloseIds,
			size: "large",
			save: this.save,
			stop: !0,
			zIndex: 1901,
			backdropZIndex: 1900,
			"onUpdate:modelValue": this.updateModel
		}, { modalBodyPrepend: () => [a(e, {
			type: "info",
			isVisible: !0,
			safeHtml: "_A_FILTERS_SAVE_MODAL_BODY_PREPEND_"
		})] });
	}
};
//#endregion
export { o as default };
