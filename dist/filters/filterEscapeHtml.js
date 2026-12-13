//#region src/filters/filterEscapeHtml.js
function e(e) {
	let t = document.createElement("div");
	return t.textContent = e, t.innerHTML;
}
//#endregion
export { e as default };
