import e from "../../../AModalForm/AModalForm.js";
import t from "./composiitionAPI/DataFormAPI.js";
import n from "./composiitionAPI/DisabledAPI.js";
import r from "./composiitionAPI/ErrorsAPI.js";
import i from "./composiitionAPI/ModelAPI.js";
import a from "./composiitionAPI/SaveAPI.js";
import o from "./composiitionAPI/TextAPI.js";
import { h as s } from "vue";
//#region src/ui/AValidatedJson/AValidatedJsonModalCreateOrUpdate/AValidatedJsonModalCreateOrUpdate.js
var c = {
	name: "AValidatedJsonModalCreateOrUpdate",
	props: {
		close: {
			type: Function,
			required: !0
		},
		children: {
			type: Array,
			required: !0
		},
		currentIndex: {
			type: Number,
			required: !1,
			default: void 0
		},
		currentModel: {
			type: Object,
			required: !1,
			default: void 0
		},
		elementLabelTranslated: {
			type: String,
			required: !1,
			default: void 0
		},
		errors: {
			type: [Array, Object],
			required: !1,
			default: void 0
		},
		isCreate: {
			type: Boolean,
			required: !0
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		mode: {
			type: String,
			required: !0,
			validator: (e) => ["list", "json"].includes(e)
		},
		modelAll: {
			type: Array,
			required: !0
		},
		selectorCloseIds: {
			type: String,
			required: !1,
			default: void 0
		},
		typedBaseId: {
			type: String,
			required: !1,
			default: void 0
		},
		typedChildren: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		uniqueChildrenIds: {
			type: Array,
			required: !1,
			default: () => []
		}
	},
	setup(e) {
		let { headerText: s, saveButtonText: c } = o(e), { initModel: l, model: u, updateModel: d } = i(e), { changeDataForm: f, dataForm: p } = t(e, {
			model: u,
			updateModel: d
		}), { isAnyRequiredElementEmpty: m } = n(e, {
			dataForm: p,
			model: u
		}), { deleteErrorsLocal: h, errorsComputed: g, errorsLocal: _ } = r(e), { save: v } = a(e, {
			deleteErrorsLocal: h,
			errorsLocal: _,
			isAnyRequiredElementEmpty: m,
			model: u
		});
		return l(), {
			changeDataForm: f,
			dataForm: p,
			errorsComputed: g,
			headerText: s,
			isAnyRequiredElementEmpty: m,
			model: u,
			save: v,
			saveButtonText: c
		};
	},
	render() {
		return s(e, {
			close: this.close,
			dataForm: this.dataForm,
			disabledSave: this.isAnyRequiredElementEmpty,
			headerText: this.headerText,
			extra: { elementLabel: this.elementLabelTranslated },
			errors: this.errorsComputed,
			modelValue: this.model,
			save: this.save,
			saveButtonText: this.saveButtonText,
			selectorCloseIds: this.selectorCloseIds,
			size: "large",
			onChange: this.changeDataForm
		});
	}
};
//#endregion
export { c as default };
