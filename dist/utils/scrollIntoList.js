//#region src/utils/scrollIntoList.js
function e(e, t) {
	if (!e || !t) return;
	let n = t.getBoundingClientRect(), r = e.getBoundingClientRect();
	r.top < n.top ? t.scrollTop -= n.top - r.top : r.bottom > n.bottom && (t.scrollTop += r.bottom - n.bottom);
}
//#endregion
export { e as scrollIntoList };
