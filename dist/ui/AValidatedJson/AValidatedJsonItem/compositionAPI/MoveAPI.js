import { computed as e, toRef as t } from "vue";
//#region src/ui/AValidatedJson/AValidatedJsonItem/compositionAPI/MoveAPI.js
function n(n, { emit: r }) {
	let i = t(n, "deactivateOrdering"), a = t(n, "hidePosition"), o = t(n, "isLast"), s = t(n, "modelIndex"), c = t(n, "parentHtmlId"), l = e(() => `${c.value}_btn_move_up_${s.value}`), u = e(() => `${c.value}_btn_move_down_${s.value}`), d = e(() => !i.value && !a.value), f = e(() => s.value === 0);
	return {
		btnMoveDownId: u,
		btnMoveUpId: l,
		canMove: d,
		disabledMoveDown: e(() => o.value),
		disabledMoveUp: f,
		moveDown: () => {
			r("move", {
				action: "down",
				index: s.value
			});
		},
		moveUp: () => {
			r("move", {
				action: "up",
				index: s.value
			});
		}
	};
}
//#endregion
export { n as default };
