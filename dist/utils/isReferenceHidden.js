//#region src/utils/isReferenceHidden.js
var e = /(auto|scroll|hidden|clip|overlay)/, t = (e, t) => ({
	top: Math.max(e.top, t.top),
	left: Math.max(e.left, t.left),
	bottom: Math.min(e.bottom, t.bottom),
	right: Math.min(e.right, t.right)
});
function n(n, r) {
	let i = n?.getBoundingClientRect?.();
	if (!i || i.width <= 0 && i.height <= 0) return !1;
	let a = r?.getBoundingClientRect?.();
	if (a && (a.height > window.innerHeight || a.width > window.innerWidth)) return !1;
	let o = {
		top: 0,
		left: 0,
		bottom: window.innerHeight,
		right: window.innerWidth
	};
	for (let r = n.parentElement; r && r !== document.body && r !== document.documentElement; r = r.parentElement) {
		let n = getComputedStyle(r);
		e.test(`${n.overflowX} ${n.overflowY}`) && (o = t(o, r.getBoundingClientRect()));
	}
	return i.bottom <= o.top || i.top >= o.bottom || i.right <= o.left || i.left >= o.right;
}
//#endregion
export { n as isReferenceHidden };
