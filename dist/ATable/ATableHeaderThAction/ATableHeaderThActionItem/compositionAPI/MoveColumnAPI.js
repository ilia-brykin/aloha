import { setFocusToElement as e } from "../../../../utils/utilsDOM.js";
import { computed as t, inject as n, toRef as r } from "vue";
//#region src/ATable/ATableHeaderThAction/ATableHeaderThActionItem/compositionAPI/MoveColumnAPI.js
function i(i) {
	let a = r(i, "columnIndex"), o = n("changeColumnsOrdering"), s = n("columnsOrdered"), c = n("tableId"), l = ({ columnIndex: e, iconKey: t }) => `${c.value}_${t}_${e}`, u = ({ $event: t }) => {
		t.stopPropagation();
		let n = a.value - 1;
		o({
			columnIndexDraggable: a.value,
			columnIndexOver: n
		}), window.isScrollDisabled || setTimeout(() => {
			e({ selector: `#${l({
				columnIndex: n,
				iconKey: "up"
			})}` });
		});
	}, d = ({ $event: t }) => {
		t.stopPropagation();
		let n = a.value + 1;
		o({
			columnIndexDraggable: a.value,
			columnIndexOver: n
		}), window.isScrollDisabled || setTimeout(() => {
			let t = `#${l({
				columnIndex: n,
				iconKey: "down"
			})}`;
			e({ selector: t });
		});
	}, f = t(() => l({
		columnIndex: a.value,
		iconKey: "up"
	})), p = t(() => l({
		columnIndex: a.value,
		iconKey: "down"
	})), m = t(() => a.value !== 0 && !s.value[a.value - 1].locked);
	return {
		idButtonArrowDown: p,
		idButtonArrowUp: f,
		isButtonArrowDownVisible: t(() => s.value.length - 1 !== a.value && !s.value[a.value + 1].locked),
		isButtonArrowUpVisible: m,
		moveColumnDown: d,
		moveColumnUp: u
	};
}
//#endregion
export { i as default };
