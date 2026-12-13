//#region src/ACalendar/utils/dom.js
function e() {
	let e = (e) => {
		e.stopPropagation(), e.preventDefault();
	};
	window.addEventListener("click", e, {
		capture: !0,
		once: !0
	}), setTimeout(() => window.removeEventListener("click", e, { capture: !0 }));
}
function t({ clientX: e, clientY: t }) {
	let n = document.elementFromPoint(e, t), r = n?.closest("[data-calendar-time-day]");
	if (r) return {
		type: "time",
		dayKey: r.dataset.calendarTimeDay,
		element: r
	};
	let i = n?.closest("[data-calendar-day]");
	if (i) return {
		type: "day",
		dayKey: i.dataset.calendarDay,
		element: i
	};
}
//#endregion
export { t as getDayAtPoint, e as preventNextClick };
