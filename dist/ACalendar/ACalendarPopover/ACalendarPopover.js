import e from "../../AButton/AButton.js";
import t from "./compositionAPI/CloseAPI.js";
import n from "./compositionAPI/PositionAPI.js";
import { getTranslatedText as r } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { h as i } from "vue";
// src/ACalendar/ACalendarPopover/ACalendarPopover.js
var a = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n  <path d=\"M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z\"/>\n</svg>", o = {
	name: "ACalendarPopover",
	props: {
		anchor: {
			type: Object,
			required: !0
		},
		colorAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		event: {
			type: Object,
			required: !0
		},
		id: {
			type: String,
			required: !0
		},
		timeText: {
			type: String,
			required: !1,
			default: ""
		}
	},
	emits: ["close"],
	setup(e, { emit: r }) {
		let { popoverRef: i, position: a } = n(e, { onReferenceHidden: () => c() }), { close: o, onKeydown: s } = t(e, {
			emit: r,
			popoverRef: i
		});
		function c() {
			let t = !!i.value?.contains(document.activeElement);
			o({ isFocusAnchor: !1 }), t && e.anchor?.focus?.({ preventScroll: !0 });
		}
		return {
			close: o,
			onKeydown: s,
			popoverRef: i,
			position: a
		};
	},
	methods: { renderDetail(e, t) {
		return t && [i("dt", { class: "a_calendar_popover__term" }, r({ placeholder: e })), i("dd", { class: "a_calendar_popover__value" }, t)];
	} },
	render() {
		let t = this.event, n = [t.isRecurring && r({ placeholder: "_A_CALENDAR_RECURRING_" }), t.status && r({ placeholder: `_A_CALENDAR_STATUS_${t.status.toUpperCase()}_` })].filter(Boolean);
		return i("div", {
			ref: "popoverRef",
			id: this.id,
			class: ["a_calendar_popover", this.colorAttributes.class],
			style: {
				...this.position,
				...this.colorAttributes.style
			},
			role: "dialog",
			"aria-labelledby": `${this.id}_label`,
			tabindex: -1,
			onKeydown: this.onKeydown
		}, [
			i("div", { class: "a_calendar_popover__header" }, [i("div", {
				id: `${this.id}_label`,
				class: "a_calendar_popover__label"
			}, t.label), i(e, {
				class: "a_btn a_btn_link a_btn_small a_calendar_popover__close",
				iconLeft: a,
				textScreenReader: "_A_CALENDAR_POPOVER_CLOSE_",
				title: "_A_CALENDAR_POPOVER_CLOSE_",
				type: "button",
				onClick: () => this.close()
			})]),
			this.$slots.body ? this.$slots.body() : i("dl", { class: "a_calendar_popover__details" }, [
				this.renderDetail("_A_CALENDAR_POPOVER_TIME_", [this.timeText, ...n].join(", ")),
				this.renderDetail("_A_CALENDAR_POPOVER_LOCATION_", t.location),
				this.renderDetail("_A_CALENDAR_POPOVER_DESCRIPTION_", t.description)
			]),
			this.$slots.actions && i("div", { class: "a_calendar_popover__actions" }, this.$slots.actions())
		]);
	}
};
export { o as default };
