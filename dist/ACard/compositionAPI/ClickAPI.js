//#region src/ACard/compositionAPI/ClickAPI.js
function e(e, { emit: t }, { blockInteraction: n, isBlocked: r }) {
	let i = (n, i = !1) => {
		if (r.value) return;
		let a = n.currentTarget, o = (n.target?.nodeType === 1 ? n.target : n.target?.parentElement)?.closest("a, button, input, select, textarea, label, summary, [role='button'], [role='link'], [tabindex], [contenteditable], .a_card"), s = !!(o?.classList.contains("a_card__link") && o.parentElement === a);
		s !== i || o && o !== a && !s || t("click", {
			props: e,
			$event: n
		});
	};
	return {
		onClick: i,
		onClickCapture: (e) => {
			n(e), i(e, !0);
		}
	};
}
//#endregion
export { e as default };
