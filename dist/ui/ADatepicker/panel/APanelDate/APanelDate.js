import e from "./compositionAPI/DatesAPI.js";
import t from "./compositionAPI/FocusAPI.js";
import n from "./compositionAPI/FocusActiveAPI.js";
import r from "../compositionAPI/PanelAPI.js";
import i from "./compositionAPI/SelectAPI.js";
import a from "./compositionAPI/TableAPI.js";
import { h as o, onBeforeUnmount as s } from "vue";
//#region src/ui/ADatepicker/panel/APanelDate/APanelDate.js
var c = {
	name: "APanelDate",
	props: {
		calendarMonth: {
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
			default: (/* @__PURE__ */ new Date()).getMonth()
		},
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
			default: (/* @__PURE__ */ new Date()).getFullYear()
		},
		currentLanguage: {
			type: Object,
			required: !0
		},
		dateFormat: {
			type: String,
			default: "YYYY-MM-DD"
		},
		locale: {
			type: String,
			default: void 0
		},
		disabledDate: {
			type: Function,
			default: () => !1
		},
		endAt: {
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
		},
		firstDayOfWeek: {
			default: 7,
			type: Number,
			validator: (e) => e >= 1 && e <= 7
		},
		id: {
			type: String,
			required: !0
		},
		range: {
			type: Array,
			required: !1,
			default: void 0
		},
		rangeHover: {
			type: Number,
			required: !1,
			default: void 0
		},
		startAt: {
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
		},
		startDate: {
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
	emits: [
		"handleIconMonth",
		"hoverDate",
		"select"
	],
	setup(o, c) {
		let { selectDate: l } = i(o, c), { dates: u, dayFromValue: d, dayFromValueOrToday: f } = e(o), { ths: p, trsWithTds: m } = a(o, { dates: u }), { idForFocus: h, pressButton: g, setDefaultDayForFocusButton: _ } = t(o, c, { dayFromValueOrToday: f }), { attributesForMainElement: v, destroyEventBus: y, destroyListenerForPressButtons: b, idForHeader: x, setEventBus: S, setListenerForPressButtons: C } = r(o, {
			idForFocus: h,
			pressButton: g
		}), { setFocusToActiveDay: w } = n({
			idForFocus: h,
			setDefaultDayForFocusButton: _,
			setListenerForPressButtons: C
		});
		return S(), s(() => {
			y(), b();
		}), {
			attributesForMainElement: v,
			dates: u,
			dayFromValue: d,
			dayFromValueOrToday: f,
			idForFocus: h,
			idForHeader: x,
			selectDate: l,
			setFocusToActiveDay: w,
			ths: p,
			trsWithTds: m
		};
	},
	render() {
		return o("table", {
			class: "a_datepicker__panel a_datepicker__panel_date",
			role: "grid",
			"aria-readonly": !0,
			"aria-labelledby": this.idForHeader,
			...this.attributesForMainElement,
			onMouseleave: this.range ? () => this.$emit("hoverDate", void 0) : void 0
		}, [o("thead", null, [o("tr", null, [this.ths.map((e, t) => o("th", {
			key: t,
			"aria-label": e.longName
		}, e.shortName))])]), o("tbody", null, [this.trsWithTds.map((e, t) => o("tr", { key: t }, [e.map((e, t) => o("td", {
			key: t,
			class: [
				"cell",
				e.class,
				{ a_datepicker__panel__cell_focus: e.id === this.idForFocus }
			],
			"aria-selected": e.isCurrentMonth && e.label === this.dayFromValue ? "true" : "false",
			onMouseenter: this.range ? () => this.$emit("hoverDate", e.time) : void 0
		}, [o("button", {
			id: e.id,
			class: "a_datepicker__panel__button",
			type: "button",
			tabindex: -1,
			"aria-current": e.isToday ? "date" : void 0,
			"aria-disabled": e.isDisabled ? "true" : void 0,
			onClick: (t) => this.selectDate(t, e.date)
		}, [
			o("span", { "aria-hidden": !0 }, e.label),
			o("span", { class: "a_sr_only" }, e.fullDate),
			e.isToday && o("span", { class: "a_sr_only" }, this.currentLanguage.today)
		])]))]))])]);
	}
};
//#endregion
export { c as default };
