import { onBeforeUnmount as e, onMounted as t, ref as n } from "vue";
//#region src/ui/compositionApi/UiInputAutofillAPI.js
function r({ inputRef: r = n(void 0) }) {
	let i = n(void 0), a = () => {
		i.value = !0;
	}, o = () => {
		i.value = !1;
	}, s = (e) => {
		switch (e.animationName) {
			case "onAutoFillStart": return a();
			case "onAutoFillCancel": return o();
		}
	};
	return t(() => {
		r.value && r.value.addEventListener("animationstart", s);
	}), e(() => {
		r.value && r.value.removeEventListener && r.value.removeEventListener("animationstart", s);
	}), { isAutofill: i };
}
//#endregion
export { r as default };
