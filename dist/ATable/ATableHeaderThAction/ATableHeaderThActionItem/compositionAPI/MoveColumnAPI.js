import { setFocusToElement as e } from "../../../../utils/utilsDOM.js";
import { computed as t, inject as n, toRef as r } from "vue";
//#region src/ATable/ATableHeaderThAction/ATableHeaderThActionItem/compositionAPI/MoveColumnAPI.js
function i(i) {
	let a = r(i, "columnIndex"), o = n("changeColumnsOrdering"), s = n("columnsOrdered"), c = n("tableId"), l = ({ columnIndex: e, iconKey: t }) => `${c.value}_${t}_${e}`, u = ({ columnIndex: t, iconKey: n, iconKeyFallback: r }) => {
		window.isScrollDisabled || setTimeout(() => {
			let i = document.getElementById(l({
				columnIndex: t,
				iconKey: n
			})) || document.getElementById(l({
				columnIndex: t,
				iconKey: r
			}));
			e({ element: i });
		});
	}, d = ({ $event: e }) => {
		e.stopPropagation();
		let t = a.value - 1;
		o({
			columnIndexDraggable: a.value,
			columnIndexOver: t
		}), u({
			columnIndex: t,
			iconKey: "up",
			iconKeyFallback: "down"
		});
	}, f = ({ $event: e }) => {
		e.stopPropagation();
		let t = a.value + 1;
		o({
			columnIndexDraggable: a.value,
			columnIndexOver: t
		}), u({
			columnIndex: t,
			iconKey: "down",
			iconKeyFallback: "up"
		});
	}, p = t(() => l({
		columnIndex: a.value,
		iconKey: "up"
	})), m = t(() => l({
		columnIndex: a.value,
		iconKey: "down"
	})), h = t(() => a.value !== 0 && !s.value[a.value - 1].locked);
	return {
		idButtonArrowDown: m,
		idButtonArrowUp: p,
		isButtonArrowDownVisible: t(() => s.value.length - 1 !== a.value && !s.value[a.value + 1].locked),
		isButtonArrowUpVisible: h,
		moveColumnDown: f,
		moveColumnUp: d
	};
}
//#endregion
export { i as default };
