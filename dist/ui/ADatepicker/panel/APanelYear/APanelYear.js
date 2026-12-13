import e from "../compositionAPI/PanelAPI.js";
import t from "../APanelYearItem/APanelYearItem.js";
import n from "./compositionAPI/FocusAPI.js";
import r from "./compositionAPI/FocusActiveAPI.js";
import i from "./compositionAPI/SelectAPI.js";
import { h as a, onBeforeUnmount as o } from "vue";
import { range as s } from "lodash-es";
//#region src/ui/ADatepicker/panel/APanelYear/APanelYear.js
var c = {
	name: "APanelYear",
	props: {
		disabledYear: {
			type: Function,
			required: !1,
			default: void 0
		},
		firstYear: {
			type: Number,
			required: !0
		},
		id: {
			type: String,
			required: !0
		},
		value: {
			type: [
				String,
				Number,
				Boolean,
				Array,
				Object,
				Date,
				Function,
				Symbol
			],
			required: !1,
			default: void 0
		}
	},
	emits: ["handleIconYear", "select"],
	setup(t, a) {
		let { isDisabled: s, selectYear: c } = i(t, a), { idForFocus: l, prefixForId: u, pressButton: d, yearIndexForFocus: f } = n(t, a), { attributesForMainElement: p, destroyEventBus: m, destroyListenerForPressButtons: h, idForHeader: g, setEventBus: _, setListenerForPressButtons: v } = e(t, {
			idForFocus: l,
			pressButton: d
		}), { firstYearLocal: y, setFocusToActiveYear: b, yearFromValue: x } = r(t, {
			idForFocus: l,
			setListenerForPressButtons: v,
			yearIndexForFocus: f
		});
		return _(), o(() => {
			m(), h();
		}), {
			attributesForMainElement: p,
			firstYearLocal: y,
			idForFocus: l,
			idForHeader: g,
			isDisabled: s,
			prefixForId: u,
			selectYear: c,
			setFocusToActiveYear: b,
			yearFromValue: x,
			yearIndexForFocus: f
		};
	},
	render() {
		return a("ul", {
			class: "a_datepicker__panel a_datepicker__panel_year a_datepicker__panel__list",
			role: "listbox",
			"aria-labelledby": this.idForHeader,
			...this.attributesForMainElement
		}, [s(10).map((e) => a(t, {
			key: e,
			class: { a_datepicker__panel__cell_focus: e === this.yearIndexForFocus },
			year: this.firstYearLocal + e,
			yearFromValue: this.yearFromValue,
			yearIndex: e,
			prefixForId: this.prefixForId,
			isDisabled: this.isDisabled,
			onSelectYear: this.selectYear
		}))]);
	}
};
//#endregion
export { c as default };
