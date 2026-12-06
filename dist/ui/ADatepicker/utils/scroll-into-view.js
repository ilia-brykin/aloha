//#region src/ui/ADatepicker/utils/scroll-into-view.js
function e(e, t) {
	if (!t) {
		e.scrollTop = 0;
		return;
	}
	let n = [], r = t.offsetParent;
	for (; r && e !== r && e.contains(r);) n.push(r), r = r.offsetParent;
	let i = t.offsetTop + n.reduce((e, t) => e + t.offsetTop, 0), a = i + t.offsetHeight, o = e.scrollTop, s = o + e.clientHeight;
	i < o ? e.scrollTop = i : a > s && (e.scrollTop = a - e.clientHeight);
}
//#endregion
export { e as default };
