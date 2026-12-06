import { createListFromObject as e } from "../utils/utils.js";
import { computed as t, markRaw as n, ref as r } from "vue";
import { find as i, forEach as a, isEqual as o, isNil as s, isPlainObject as c, values as l } from "lodash-es";
//#region src/compositionAPI/ANotificationAPI.js
var u = 5e3, d = r({}), f = t(() => l(d.value)), p = 0, m = {}, h = /* @__PURE__ */ new Set();
function g() {
	return {
		addNotification: y,
		clearNotifications: T,
		pauseNotifications: S,
		removeNotification: w,
		resumeNotifications: C,
		notifications: f,
		setNotificationTimeout: _
	};
}
function _(e) {
	u = e;
}
function v(e) {
	return e ?? "";
}
function y({ actions: t, alwaysTranslate: r, announce: a, component: l, container: m, deduplicate: h = !0, extra: g, icon: _, props: y, text: x, timeout: S, title: C, type: w = "success", useValuesFromObject: T = !0 }) {
	let E = s(S) ? u : S, D = w === "error" ? "danger" : w, O = v(m), k = x;
	if (c(x) && T && (k = e(x)), h && !t?.length && !l) {
		let e = i(f.value, (e) => e.container === O && e.type === D && !e.actions?.length && !e.component && o([
			e.title,
			e.text,
			e.extra
		], [
			C,
			k,
			g
		]));
		if (e) return e.count++, e.timeout = E, b({
			notificationIndex: e.index,
			timeout: E,
			container: O
		}), e.index;
	}
	let A = p;
	return d.value[A] = {
		text: k,
		type: D,
		index: A,
		extra: g,
		alwaysTranslate: r,
		actions: t,
		announce: a,
		component: l ? n(l) : void 0,
		container: O,
		count: 1,
		icon: _,
		props: y,
		title: C,
		timeout: E
	}, p++, b({
		notificationIndex: A,
		timeout: E,
		container: O
	}), A;
}
function b({ notificationIndex: e, timeout: t, container: n }) {
	m[e] && (clearTimeout(m[e].timerId), delete m[e]), t && (m[e] = {
		container: n,
		remaining: t
	}, h.has(n) || x(e));
}
function x(e) {
	let t = m[e];
	t.startedAt = Date.now(), t.timerId = setTimeout(() => {
		w(e);
	}, t.remaining);
}
function S(e) {
	let t = v(e);
	h.has(t) || (h.add(t), a(m, (e) => {
		e.container === t && (clearTimeout(e.timerId), e.remaining = Math.max(0, e.remaining - (Date.now() - e.startedAt)));
	}));
}
function C(e) {
	let t = v(e);
	h.has(t) && (h.delete(t), a(m, (e, n) => {
		e.container === t && x(n);
	}));
}
function w(e) {
	m[e] && (clearTimeout(m[e].timerId), delete m[e]), d.value[e] && delete d.value[e];
}
function T({ container: e } = {}) {
	a(f.value, (t) => {
		(s(e) || t.container === v(e)) && w(t.index);
	});
}
//#endregion
export { y as addNotification, T as clearNotifications, g as default, v as getContainerKey, S as pauseNotifications, w as removeNotification, C as resumeNotifications, _ as setNotificationTimeout };
