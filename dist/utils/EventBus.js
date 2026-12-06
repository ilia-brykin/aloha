//#region src/utils/EventBus.js
var e = /* @__PURE__ */ new Map(), t = (t, n, r, i = n) => {
	let a = e.get(t) || [];
	a.push({
		callback: n,
		context: r,
		originalCallback: i
	}), e.set(t, a);
}, n = {
	on(e, r, i) {
		return t(e, r, i), n;
	},
	once(e, r, i) {
		let a = (...t) => {
			n.off(e, a), r.apply(i, t);
		};
		return t(e, a, i, r), n;
	},
	off(t, r) {
		if (!r) return e.delete(t), n;
		let i = (e.get(t) || []).filter((e) => e.callback !== r && e.originalCallback !== r);
		return i.length ? e.set(t, i) : e.delete(t), n;
	},
	emit(t, ...r) {
		let i = [...e.get(t) || []];
		for (let { callback: e, context: t } of i) e.apply(t, r);
		return n;
	}
}, r = {
	$on: (...e) => n.on(...e),
	$once: (...e) => n.once(...e),
	$off: (...e) => n.off(...e),
	$emit: (...e) => n.emit(...e)
};
//#endregion
export { r as default };
