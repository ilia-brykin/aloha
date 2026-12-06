import e from "../../compositionAPI/ANotificationAPI.js";
import { ref as t, toRef as n } from "vue";
import { forEach as r } from "lodash-es";
//#region src/ALinkCopy/compositionAPI/CopyAPI.js
function i(i) {
	let a = n(i, "textCopy"), o = t(void 0), { addNotification: s } = e();
	return {
		copyText: async () => {
			let e = "";
			if (a.value ? e = a.value : o.value?.$el && r(o.value.$el.children, (t) => {
				t.classList.contains("a_sr_only") || (e += t.textContent);
			}), e) try {
				await navigator.clipboard.writeText(e), s({ text: "_A_LINK_COPY_COPIED_TO_CLIPBOARD_" });
			} catch (e) {
				console.error(e);
			}
		},
		linkRef: o
	};
}
//#endregion
export { i as default };
