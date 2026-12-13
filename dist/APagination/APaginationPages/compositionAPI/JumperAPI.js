import { computed as e, ref as t } from "vue";
//#region src/APagination/APaginationPages/compositionAPI/JumperAPI.js
function n({ goToPage: n = () => {}, maxItems: r = e(() => 1) }) {
	let i = t(""), a = t(!1);
	return {
		isJumperError: a,
		jumperValue: i,
		onJumperInput: (e) => {
			i.value = e.target.value, a.value = !1;
		},
		onJumperSubmit: (e) => {
			e.preventDefault();
			let t = `${i.value}`.trim(), o = /^\d+$/.test(t) ? Number(t) : NaN;
			o >= 1 && o <= r.value ? (i.value = "", n(o)) : a.value = !0;
		}
	};
}
//#endregion
export { n as default };
