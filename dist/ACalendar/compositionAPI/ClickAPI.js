import { getOccurrenceInfo as e } from "../utils/utils.js";
//#region src/ACalendar/compositionAPI/ClickAPI.js
function t(t, { emit: n, getEventsForDay: r = () => [], goToDate: i = () => {}, isDayDisabled: a = () => !1, openPopover: o = () => {} }) {
	let s = ({ day: e }) => {
		n("update:modelValue", e.key), e.isCurrentMonth || i(e.key);
	};
	return {
		onClickDay: ({ day: e, $event: t }) => {
			a(e.key) || (s({ day: e }), n("day-click", {
				date: e.key,
				events: r(e.key).map((e) => e.item),
				$event: t
			}));
		},
		onClickEvent: ({ event: t, $event: r }) => {
			r.stopPropagation(), n("event-click", {
				event: t.item,
				start: t.start,
				end: t.end,
				occurrence: e(t),
				$event: r
			}), o({
				event: t,
				$event: r
			});
		},
		onClickMore: ({ day: e, $event: t }) => {
			s({ day: e }), n("more-click", {
				date: e.key,
				events: r(e.key).map((e) => e.item),
				$event: t
			});
		}
	};
}
//#endregion
export { t as default };
