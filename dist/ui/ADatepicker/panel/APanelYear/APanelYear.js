import e from "../APanelYearItem/APanelYearItem.js";
import t from "./compositionAPI/FocusAPI.js";
import n from "./compositionAPI/FocusActiveAPI.js";
import r from "../compositionAPI/PanelAPI.js";
import i from "./compositionAPI/SelectAPI.js";
import { h as a, onBeforeUnmount as o } from "vue";
import { range as s } from "lodash-es";
// src/ui/ADatepicker/panel/APanelYear/APanelYear.js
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
	setup(e, a) {
		let { isDisabled: s, selectYear: c } = i(e, a), { idForFocus: l, prefixForId: u, pressButton: d, yearIndexForFocus: f } = t(e, a), { attributesForMainElement: p, destroyEventBus: m, destroyListenerForPressButtons: h, idForHeader: g, setEventBus: _, setListenerForPressButtons: v } = r(e, {
			idForFocus: l,
			pressButton: d
		}), { firstYearLocal: y, setFocusToActiveYear: b, yearFromValue: x } = n(e, {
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
		}, [s(10).map((t) => a(e, {
			key: t,
			class: { a_datepicker__panel__cell_focus: t === this.yearIndexForFocus },
			year: this.firstYearLocal + t,
			yearFromValue: this.yearFromValue,
			yearIndex: t,
			prefixForId: this.prefixForId,
			isDisabled: this.isDisabled,
			onSelectYear: this.selectYear
		}))]);
	}
};
export { c as default };
