//#region src/ACard/compositionAPI/KeyboardAPI.js
function e(e, { isBlocked: t }) {
	let n = !1, r = (n) => n.target === n.currentTarget && !e.to && !e.href && e.tag !== "button" && !t.value && n.currentTarget.hasAttribute("tabindex") && ["button", "link"].includes(n.currentTarget.getAttribute("role"));
	return {
		onBlur: () => {
			n = !1;
		},
		onKeydown: (e) => {
			r(e) && (e.key === "Enter" ? (e.preventDefault(), e.repeat || e.currentTarget.click()) : e.key === " " && e.currentTarget.getAttribute("role") === "button" && (e.preventDefault(), n = !0));
		},
		onKeyup: (e) => {
			if (e.key === " ") {
				let t = n;
				n = !1, t && r(e) && (e.preventDefault(), e.currentTarget.click());
			}
		}
	};
}
//#endregion
export { e as default };
