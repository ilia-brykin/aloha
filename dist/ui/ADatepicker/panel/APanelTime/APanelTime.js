import e from "../compositionAPI/PanelAPI.js";
import t from "./compositionAPI/FocusAPI.js";
import n from "./compositionAPI/FocusActiveAPI.js";
import r from "./compositionAPI/SelectAPI.js";
import i from "./compositionAPI/TimesAPI.js";
import { h as a, onBeforeUnmount as o } from "vue";
//#region src/ui/ADatepicker/panel/APanelTime/APanelTime.js
var s = {
	name: "APanelTime",
	props: {
		currentLanguage: {
			type: Object,
			required: !0
		},
		disabledTime: {
			type: Function,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !0
		},
		minuteStep: {
			type: Number,
			default: 0,
			validator: (e) => e >= 0 && e <= 60
		},
		timePrecision: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => [
				"hour",
				"minute",
				"second"
			].indexOf(e) !== -1
		},
		timeType: {
			type: Array,
			default() {
				return ["24", "a"];
			}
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
			default: void 0
		}
	},
	emits: ["select"],
	setup(a, s) {
		let { getCurrentId: c, timesFiltered: l } = i(a), { fullIndexForFocus: u, idForFocus: d, pressButton: f, setDefaultTimeForFocus: p } = t(a, {
			getCurrentId: c,
			timesFiltered: l
		}), { keypress: m, selectTime: h } = r(a, s), { attributesForMainElement: g, destroyEventBus: _, destroyListenerForPressButtons: v, idForHeader: y, setEventBus: b, setListenerForPressButtons: x } = e(a, {
			idForFocus: d,
			pressButton: f
		}), { setFocusToActiveTime: S } = n({
			idForFocus: d,
			setDefaultTimeForFocus: p,
			setListenerForPressButtons: x
		});
		return b(), o(() => {
			_(), v();
		}), {
			attributesForMainElement: g,
			idForHeader: y,
			fullIndexForFocus: u,
			keypress: m,
			selectTime: h,
			setFocusToActiveTime: S,
			timesFiltered: l
		};
	},
	render() {
		return a("div", {
			class: "a_datepicker__panel a_datepicker__panel_time",
			...this.attributesForMainElement
		}, [this.timesFiltered.map((e, t) => a("ul", {
			key: t,
			class: "a_datepicker__time_list",
			role: "listbox",
			"aria-labelledby": this.idForHeader,
			style: { width: `${100 / this.timesFiltered.length}%` }
		}, [e.map((e, n) => a("li", {
			id: e.id,
			key: n,
			class: ["cell", {
				actived: e.isActive,
				disabled: e.isDisabled,
				a_datepicker__panel__cell_focus: t + "_" + n === this.fullIndexForFocus
			}],
			tabindex: -1,
			role: "option",
			"aria-selected": !!e.isActive,
			"aria-label": e.ariaLabel,
			onClick: () => this.selectTime(e.time),
			onKeypress: (n) => this.keypress(n, e.time, t === this.timesFiltered.length - 1)
		}, e.label))]))]);
	}
};
//#endregion
export { s as default };
