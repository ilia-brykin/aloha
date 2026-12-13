import e from "../../../ATranslation/ATranslation.js";
import "../../../const/AKeys.js";
import t from "./compositionAPI/ErrorTypeAPI.js";
import n from "./compositionAPI/LabelAPI.js";
import r from "./compositionAPI/LinkAPI.js";
import { h as i, resolveComponent as a } from "vue";
import { uniqueId as o } from "lodash-es";
//#region src/ui/AErrors/AErrorsElement/AErrorsElement.js
var s = {
	name: "AErrorsElement",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		error: {
			type: [
				Object,
				Array,
				String
			],
			required: !1,
			default: void 0
		},
		errorKey: {
			type: String,
			required: !1,
			default: void 0
		},
		errorLabels: {
			type: [String, Object],
			required: !0
		},
		goToError: {
			type: Function,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => o("a_errors_")
		},
		isErrorLink: {
			type: Boolean,
			required: !0
		},
		useFlatErrors: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	setup(e) {
		let { currentLabel: i, isErrorLabelsArray: a } = n(e), { isErrorArray: o, isErrorObject: s, isErrorString: c } = t(e), { goToErrorLocal: l, isErrorLinkLocal: u, targetId: d } = r(e);
		return {
			currentLabel: i,
			goToErrorLocal: l,
			isErrorArray: o,
			isErrorLabelsArray: a,
			isErrorLinkLocal: u,
			isErrorObject: s,
			isErrorString: c,
			targetId: d
		};
	},
	render() {
		let t = "";
		this.currentLabel && (this.isErrorString || this.isErrorObject && !this.useFlatErrors) && (t = this.isErrorLinkLocal ? i("a", {
			href: this.targetId ? `#${this.targetId}` : void 0,
			class: "a_errors__label a_errors__link",
			"aria-describedby": this.id,
			onClick: this.goToErrorLocal
		}, [i(e, {
			tag: "strong",
			safeHtml: this.currentLabel
		}), ":"]) : i("div", {
			class: "a_errors__label",
			"aria-describedby": this.id
		}, [i(e, {
			tag: "strong",
			safeHtml: this.currentLabel
		})]));
		let n = this.isErrorArray || this.isErrorObject;
		return i("li", { class: "a_error__list__li" }, [t, i(n ? "ul" : "div", {
			id: this.id,
			class: ["a_errors__errors", {
				a_errors__list: n,
				a_pl_2: this.isErrorObject
			}]
		}, this.isErrorString ? [i(e, {
			alwaysTranslate: this.alwaysTranslate,
			tag: "span",
			html: this.error
		})] : this.isErrorArray ? [...this.error.map((e, t) => i(a("AErrorsElement"), {
			key: t,
			error: e,
			alwaysTranslate: this.alwaysTranslate,
			errorLabels: this.isErrorLabelsArray && this.errorLabels[t] || this.errorLabels,
			goToError: this.goToError,
			isErrorLink: this.isErrorLink,
			useFlatErrors: this.useFlatErrors
		}))] : this.isErrorObject ? Object.keys(this.error).map((e) => i(a("AErrorsElement"), {
			key: e,
			alwaysTranslate: this.alwaysTranslate,
			error: this.error[e],
			errorLabels: this.useFlatErrors ? this.errorLabels[e] || this.errorLabels : this.errorLabels?._a_children?.[e] || this.errorLabels[e] || this.errorLabels,
			goToError: this.goToError,
			isErrorLink: this.isErrorLink,
			useFlatErrors: this.useFlatErrors
		})) : [])]);
	}
};
//#endregion
export { s as default };
