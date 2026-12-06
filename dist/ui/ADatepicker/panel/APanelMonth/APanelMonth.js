import e from "../compositionAPI/PanelAPI.js";
import t from "./compositionAPI/FocusAPI.js";
import n from "./compositionAPI/FocusActiveAPI.js";
import r from "./compositionAPI/MonthsAPI.js";
import i from "./compositionAPI/SelectAPI.js";
import { h as a, onBeforeUnmount as o } from "vue";
//#region src/ui/ADatepicker/panel/APanelMonth/APanelMonth.js
var s = {
	name: "APanelMonth",
	props: {
		calendarYear: {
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
			default: (/* @__PURE__ */ new Date()).getFullYear(),
			required: !1
		},
		currentLanguage: {
			type: Object,
			required: !0
		},
		disabledMonth: {
			type: Function,
			required: !1,
			default: void 0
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
	setup(a, s) {
		let { getIdForMonth: c, isDisabled: l, months: u } = r(a), { keypress: d, selectMonth: f } = i(a, s, { isDisabled: l }), { idForFocus: p, monthIndexForFocus: m, pressButton: h, setDefaultMonthForFocus: g } = t(a, s, { getIdForMonth: c }), { attributesForMainElement: _, destroyEventBus: v, destroyListenerForPressButtons: y, idForHeader: b, setEventBus: x, setListenerForPressButtons: S } = e(a, {
			idForFocus: p,
			pressButton: h
		}), { setFocusToActiveMonth: C } = n({
			idForFocus: p,
			setDefaultMonthForFocus: g,
			setListenerForPressButtons: S
		});
		return x(), o(() => {
			v(), y();
		}), {
			attributesForMainElement: _,
			idForHeader: b,
			keypress: d,
			monthIndexForFocus: m,
			months: u,
			selectMonth: f,
			setFocusToActiveMonth: C
		};
	},
	render() {
		return a("ul", {
			class: "a_datepicker__panel a_datepicker__panel_month a_datepicker__panel__list",
			role: "listbox",
			"aria-labelledby": this.idForHeader,
			...this.attributesForMainElement
		}, [this.months.map((e, t) => a("li", {
			id: e.id,
			key: e.id,
			class: ["cell", {
				actived: e.isActive,
				disabled: e.isDisabled,
				a_datepicker__panel__cell_focus: t === this.monthIndexForFocus
			}],
			role: "option",
			"aria-selected": !!e.isActive,
			tabindex: -1,
			onClick: (e) => this.selectMonth(e, t),
			onKeypress: (e) => this.keypress(e, t)
		}, e.label))]);
	}
};
//#endregion
export { s as default };
