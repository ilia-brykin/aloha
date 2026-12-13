import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ui/ARate/compositionAPI/PointerAPI.js
function r(r, { allowHalfLocal: i = e(() => !1), hoverValue: a = t(void 0), setValue: o = () => {}, valueLocal: s = e(() => 0) }) {
	let c = n(r, "clearable"), l = n(r, "disabled"), u = ({ $event: e, index: t }) => {
		if (!i.value) return t + 1;
		let n = e.currentTarget, r = n.getBoundingClientRect();
		return (getComputedStyle(n).direction === "rtl" ? r.right - e.clientX : e.clientX - r.left) < r.width / 2 ? t + .5 : t + 1;
	};
	return {
		onClickItem: ({ $event: e, index: t }) => {
			if (l.value) return;
			let n = u({
				$event: e,
				index: t
			});
			c.value && n === s.value ? (o({
				value: 0,
				triggerDetails: "clear"
			}), a.value = void 0) : o({
				value: n,
				triggerDetails: "click"
			});
		},
		onPointerleave: () => {
			a.value = void 0;
		},
		onPointermoveItem: ({ $event: e, index: t }) => {
			l.value || (a.value = u({
				$event: e,
				index: t
			}));
		}
	};
}
//#endregion
export { r as default };
