import e from "../AButton/AButton.js";
import t from "../AIcon/AIcon.js";
import n from "../ATranslation/ATranslation.js";
import r from "./compositionAPI/AttributesAPI.js";
import i from "./compositionAPI/ClassAPI.js";
import a from "./compositionAPI/CloseAPI.js";
import o from "./compositionAPI/IconAPI.js";
import s, { getTranslationContent as c } from "../ATranslation/compositionAPI/MissingTranslationAPI.js";
import l from "../AIcon/Icons/Close.js";
import { getPropDefault as u } from "../plugins/AComponentsPlugin.js";
import { h as d } from "vue";
// src/AAlert/AAlert.js
var f = {
	name: "AAlert",
	props: {
		alertClass: {
			type: [String, Object],
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "alertClass"
			})
		},
		alertContentClass: {
			type: [String, Object],
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "alertContentClass"
			})
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		announce: {
			type: String,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "announce",
				defaultValue: "alert"
			}),
			validator: (e) => [
				"alert",
				"alert-changes",
				"status",
				"status-changes",
				"none"
			].includes(e)
		},
		ariaAtomic: {
			type: [Boolean, String],
			required: !1,
			default: void 0
		},
		btnCloseAttributes: {
			type: Object,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "btnCloseAttributes",
				defaultValue: {}
			})
		},
		btnCloseIcon: {
			type: String,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "btnCloseIcon",
				defaultValue: l
			})
		},
		closable: {
			type: Boolean,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "closable",
				defaultValue: !1
			})
		},
		extra: {
			type: Object,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "extra"
			})
		},
		hideWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		html: {
			type: String,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "html"
			})
		},
		icon: {
			type: String,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "icon"
			})
		},
		iconClass: {
			type: String,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "iconClass"
			})
		},
		isVisible: {
			type: Boolean,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "isVisible",
				defaultValue: !1
			})
		},
		removeAlertOnClose: {
			type: Boolean,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "removeAlertOnClose",
				defaultValue: !1
			})
		},
		role: {
			type: String,
			required: !1,
			default: void 0
		},
		safeHtml: {
			type: String,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "safeHtml"
			})
		},
		showIcon: {
			type: Boolean,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "showIcon",
				defaultValue: !1
			})
		},
		text: {
			type: String,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "text"
			})
		},
		textClose: {
			type: String,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "textClose",
				defaultValue: "_A_ALERT_CLOSE_"
			})
		},
		type: {
			type: String,
			required: !1,
			default: () => u({
				componentName: "AAlert",
				propName: "type",
				defaultValue: "danger"
			})
		}
	},
	emits: ["close"],
	setup(e, t) {
		let { expose: n } = t, { alertClassLocal: l, alertParentClassLocal: u } = i(e), { close: d, isHidden: f } = a(e, t), { iconLocal: p } = o(e), { ariaAtomicLocal: m, roleLocal: h } = r(e);
		n({
			close: d,
			isHidden: f
		});
		let { hasMissingTranslation: g } = s(e, { values: () => [c(e)] });
		return {
			hasMissingTranslation: g,
			alertClassLocal: l,
			alertParentClassLocal: u,
			ariaAtomicLocal: m,
			close: d,
			iconLocal: p,
			isHidden: f,
			roleLocal: h
		};
	},
	render() {
		return this.hasMissingTranslation || this.isHidden ? null : d("div", { class: [
			"a_alert__parent",
			this.alertParentClassLocal,
			{ a_alert__parent_closable: this.closable }
		] }, [d("div", {
			role: this.roleLocal,
			"aria-atomic": this.ariaAtomicLocal
		}, [this.isVisible && d("div", { class: [this.alertClass, this.alertClassLocal] }, [this.iconLocal && d(t, {
			icon: this.iconLocal,
			class: ["a_alert__icon", this.iconClass]
		}), d("div", { class: ["a_alert__content", this.alertContentClass] }, [(this.html || this.text || this.safeHtml) && d(n, {
			alwaysTranslate: this.alwaysTranslate,
			extra: this.extra,
			html: this.html,
			safeHtml: this.safeHtml,
			text: this.text
		}), this.$slots.default && this.$slots.default()])])]), this.isVisible && this.closable && d(e, {
			alwaysTranslate: this.alwaysTranslate,
			class: "a_btn_close",
			iconLeft: this.btnCloseIcon,
			textScreenReader: this.textClose,
			title: this.textClose,
			type: "button",
			...this.btnCloseAttributes,
			onClick: this.close
		})]);
	}
};
export { f as default };
