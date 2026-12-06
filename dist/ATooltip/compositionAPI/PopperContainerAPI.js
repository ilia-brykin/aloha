import { computed as e, toRef as t } from "vue";
//#region src/ATooltip/compositionAPI/PopperContainerAPI.js
function n(n) {
	let r = t(n, "popperContainerId");
	return {
		addPopperContainerInBody: ({ className: e = "a_popup_container" } = {}) => {
			if (!document.getElementById(r.value)) {
				let t = document.createElement("div");
				t.id = r.value, t.className = e, document.body.prepend(t);
			}
		},
		popperContainerIdSelector: e(() => `#${r.value}`)
	};
}
//#endregion
export { n as default };
