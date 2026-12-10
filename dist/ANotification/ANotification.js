import e from "../AAlert/AAlert.js";
import t from "../AButton/AButton.js";
import n from "../ATranslation/ATranslation.js";
import r, { getContainerKey as i } from "../compositionAPI/ANotificationAPI.js";
import { getPropDefault as a } from "../plugins/AComponentsPlugin.js";
import { Teleport as o, TransitionGroup as s, computed as c, h as l, nextTick as u, onBeforeUnmount as d, onMounted as f, ref as p, toRef as m, watch as h } from "vue";
import { isNumber as g } from "lodash-es";
// src/ANotification/ANotification.js
var _ = [
	"top-start",
	"top-center",
	"top-end",
	"bottom-start",
	"bottom-center",
	"bottom-end"
], v = [
	"small",
	"large",
	"xl"
], y = {
	name: "ANotification",
	props: {
		hasProgress: {
			type: Boolean,
			required: !1,
			default: () => a({
				componentName: "ANotification",
				propName: "hasProgress",
				defaultValue: !1
			})
		},
		name: {
			type: String,
			required: !1,
			default: void 0
		},
		max: {
			type: Number,
			required: !1,
			default: () => a({
				componentName: "ANotification",
				propName: "max"
			})
		},
		placement: {
			type: String,
			required: !1,
			validator: (e) => _.indexOf(e) !== -1,
			default: () => a({
				componentName: "ANotification",
				propName: "placement",
				defaultValue: "top-center"
			})
		},
		size: {
			type: String,
			required: !1,
			validator: (e) => v.indexOf(e) !== -1,
			default: () => a({
				componentName: "ANotification",
				propName: "size"
			})
		},
		width: {
			type: [Number, String],
			required: !1,
			default: () => a({
				componentName: "ANotification",
				propName: "width"
			})
		}
	},
	setup(e) {
		let t = m(e, "max"), n = m(e, "name"), a = m(e, "placement"), o = m(e, "size"), s = m(e, "width"), l = p(!1), { notifications: _, pauseNotifications: v, removeNotification: y, resumeNotifications: b } = r(), x = p(!1), S = p(!1), C = c(() => x.value || S.value), w = () => {
			C.value ? v(n.value) : b(n.value);
		}, T = c(() => {
			let e = i(n.value);
			return _.value.filter((t) => t.container === e);
		}), E = () => {
			x.value = !0, w();
		}, D = () => {
			x.value = !1, w();
		}, O = () => {
			S.value = !0, w();
		}, k = (e) => {
			e.currentTarget.contains(e.relatedTarget) || (S.value = !1, w());
		}, A = p(void 0), j = () => {
			S.value = !!A.value?.contains(document.activeElement), w();
		}, M = (e) => {
			y(e), u().then(j);
		}, N = ({ action: e, notification: t, $event: n }) => {
			e.onClick && e.onClick({
				notification: t,
				$event: n
			}), M(t.index);
		};
		h(() => T.value.length, (e) => {
			t.value > 0 && e > t.value && T.value.slice(0, e - t.value).forEach((e) => {
				y(e.index);
			});
		});
		let P = c(() => g(s.value) ? `${s.value}px` : s.value || void 0), F = c(() => [
			"a_notification_parent",
			`a_notification_parent_${a.value.replace("-", "_")}`,
			o.value ? `a_notification_parent_${o.value}` : void 0,
			{
				a_notification_parent_fixed_width: !!(o.value || P.value),
				a_notification_parent_paused: C.value
			}
		]), I = c(() => P.value ? { "--a_notification_width": P.value } : void 0);
		return d(() => {
			b(n.value);
		}), f(() => {
			l.value = !0;
		}), {
			checkFocus: j,
			closeNotification: M,
			isMounted: l,
			notificationsLocal: T,
			onActionClick: N,
			onFocusin: O,
			onFocusout: k,
			onMouseenter: E,
			onMouseleave: D,
			parentClass: F,
			parentRef: A,
			parentStyle: I
		};
	},
	render() {
		return l(o, {
			to: "body",
			disabled: !this.isMounted
		}, [l("div", {
			ref: "parentRef",
			class: this.parentClass,
			style: this.parentStyle,
			onMouseenter: this.onMouseenter,
			onMouseleave: this.onMouseleave,
			onFocusin: this.onFocusin,
			onFocusout: this.onFocusout
		}, [l(s, {
			name: "a_notification",
			onAfterLeave: this.checkFocus
		}, () => this.notificationsLocal.map((r) => l(e, {
			key: r.index,
			alwaysTranslate: r.alwaysTranslate,
			announce: r.announce,
			icon: r.icon,
			isVisible: !0,
			closable: !0,
			type: r.type,
			alertClass: "a_notification",
			onClose: () => this.closeNotification(r.index)
		}, () => [
			r.title && l(n, {
				alwaysTranslate: r.alwaysTranslate,
				class: "a_notification__title",
				extra: r.extra,
				html: r.title,
				tag: "strong"
			}),
			r.component ? l(r.component, {
				...r.props,
				notification: r,
				close: () => this.closeNotification(r.index)
			}) : l(n, {
				alwaysTranslate: r.alwaysTranslate,
				html: r.text,
				extra: r.extra
			}),
			r.count > 1 && l("span", { class: "a_badge a_notification__count" }, `×${r.count}`),
			r.actions?.length && l("div", { class: "a_notification__actions" }, r.actions.map(({ onClick: e, ...n }, i) => l(t, {
				key: i,
				alwaysTranslate: r.alwaysTranslate,
				class: "a_btn a_btn_secondary a_btn_small",
				extra: r.extra,
				type: "button",
				...n,
				onClick: (t) => this.onActionClick({
					action: { onClick: e },
					notification: r,
					$event: t
				})
			}))),
			this.hasProgress && r.timeout > 0 && l("div", {
				key: `progress_${r.count}`,
				"aria-hidden": "true",
				class: "a_notification__progress",
				style: { animationDuration: `${r.timeout}ms` }
			})
		])))])]);
	}
};
export { _ as PLACEMENTS, v as SIZES, y as default };
