import e from "../../ATranslation/ATranslation.js";
import t from "../../AAlert/AAlert.js";
import n from "./AErrorsElement/AErrorsElement.js";
import r from "./compositionAPI/CloseAPI.js";
import i from "./compositionAPI/ErrorsAPI.js";
import a from "./compositionAPI/FocusAPI.js";
import o from "./compositionAPI/LabelsAPI.js";
import { h as s, onMounted as c, watch as l } from "vue";
//#region src/ui/AErrors/AErrors.js
var u = {
	name: "AErrors",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		autoFocus: {
			type: Boolean,
			required: !1,
			default: !0
		},
		closable: {
			type: Boolean,
			required: !1,
			default: !0
		},
		errors: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		goToError: {
			type: Function,
			required: !1,
			default: void 0
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		isErrorLink: {
			type: Boolean,
			required: !1,
			default: !0
		},
		optionsList: {
			type: Array,
			required: !1,
			default: () => []
		},
		textErrorHeader: {
			type: String,
			required: !1,
			default: "_A_ERRORS_TEXT_HEADER_"
		},
		useFlatErrors: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["close"],
	setup(e, t) {
		let { errorsCount: n, hasErrors: s } = i(e), { elRef: u, setFocusToElement: d } = a(e, { hasErrors: s }), { labelsLocal: f } = o(e), { close: p } = r(t);
		return l(() => e.errors, () => {
			d();
		}, { deep: !0 }), c(() => {
			d();
		}), {
			close: p,
			elRef: u,
			errorsCount: n,
			hasErrors: s,
			labelsLocal: f
		};
	},
	render() {
		return s(t, {
			ref: "elRef",
			alwaysTranslate: this.alwaysTranslate,
			tabindex: -1,
			announce: this.autoFocus ? "none" : "alert",
			isVisible: this.hasErrors,
			closable: this.closable,
			onClose: this.close
		}, () => [this.hasErrors && s("div", { class: "a_errors" }, [s("div", { class: "a_errors__header" }, [s(e, {
			alwaysTranslate: this.alwaysTranslate,
			extra: { count: this.errorsCount },
			html: this.textErrorHeader,
			tag: "strong"
		})]), s("ul", { class: "a_errors__list" }, [...Object.keys(this.errors).map((e) => s(n, {
			key: e,
			alwaysTranslate: this.alwaysTranslate,
			error: this.errors[e],
			errorLabels: this.labelsLocal[e] || this.labelsLocal,
			goToError: this.goToError,
			isErrorLink: this.isErrorLink,
			useFlatErrors: this.useFlatErrors
		}))])])]);
	}
};
//#endregion
export { u as default };
