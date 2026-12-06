//#region src/AMenu/utils/utils.js
function e({ menuId: e = "a_menu_", panelId: t = "" }) {
	let r = `${`#${n({
		menuId: e,
		id: t,
		suffix: "panel"
	})}`} .a_menu__listview a`;
	setTimeout(() => {
		let e = document.querySelector(r);
		e && e.focus();
	});
}
function t({ menuId: e = "a_menu_", id: t = "" }) {
	return document.getElementById(n({
		menuId: e,
		id: t,
		suffix: "toggle"
	})) || document.getElementById(n({
		menuId: e,
		id: t,
		suffix: "link"
	}));
}
function n({ menuId: e = "a_menu_", id: t = "", suffix: n = "" }) {
	return `${e}_${t}_${n}`;
}
//#endregion
export { n as getElementId, t as getElementOpener, e as setFocusToFirstLinkInPanel };
