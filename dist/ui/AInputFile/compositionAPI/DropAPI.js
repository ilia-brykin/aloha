import { ref as e, toRef as t } from "vue";
//#region src/ui/AInputFile/compositionAPI/DropAPI.js
function n(n, { addFiles: r }) {
	let i = t(n, "disabled"), a = e(!1), o = 0, s = (e) => {
		let t = e.dataTransfer?.types;
		return !t || Array.from(t).includes("Files");
	};
	return {
		isDragOver: a,
		onDragenter: (e) => {
			!i.value && s(e) && (e.preventDefault(), o++, a.value = !0);
		},
		onDragleave: () => {
			o = Math.max(0, o - 1), o === 0 && (a.value = !1);
		},
		onDragover: (e) => {
			s(e) && (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = i.value ? "none" : "copy"));
		},
		onDrop: (e) => {
			if (e.preventDefault(), o = 0, a.value = !1, i.value) return;
			let t = e.dataTransfer?.files;
			t?.length && r(Array.from(t));
		}
	};
}
//#endregion
export { n as default };
