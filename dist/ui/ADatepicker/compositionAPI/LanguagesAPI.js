import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t } from "vue";
//#region src/ui/ADatepicker/compositionAPI/LanguagesAPI.js
function n() {
	return { currentLanguage: t(() => ({
		days: [
			{
				shortName: e({ placeholder: "_A_DATEPICKER_DAY_SHORT_SUNDAY_" }),
				longName: e({ placeholder: "_A_DATEPICKER_DAY_LONG_SUNDAY_" })
			},
			{
				shortName: e({ placeholder: "_A_DATEPICKER_DAY_SHORT_MONDAY_" }),
				longName: e({ placeholder: "_A_DATEPICKER_DAY_LONG_MONDAY_" })
			},
			{
				shortName: e({ placeholder: "_A_DATEPICKER_DAY_SHORT_TUESDAY_" }),
				longName: e({ placeholder: "_A_DATEPICKER_DAY_LONG_TUESDAY_" })
			},
			{
				shortName: e({ placeholder: "_A_DATEPICKER_DAY_SHORT_WEDNESDAY_" }),
				longName: e({ placeholder: "_A_DATEPICKER_DAY_LONG_WEDNESDAY_" })
			},
			{
				shortName: e({ placeholder: "_A_DATEPICKER_DAY_SHORT_THURSDAY_" }),
				longName: e({ placeholder: "_A_DATEPICKER_DAY_LONG_THURSDAY_" })
			},
			{
				shortName: e({ placeholder: "_A_DATEPICKER_DAY_SHORT_FRIDAY_" }),
				longName: e({ placeholder: "_A_DATEPICKER_DAY_LONG_FRIDAY_" })
			},
			{
				shortName: e({ placeholder: "_A_DATEPICKER_DAY_SHORT_SATURDAY_" }),
				longName: e({ placeholder: "_A_DATEPICKER_DAY_LONG_SATURDAY_" })
			}
		],
		months: [
			e({ placeholder: "_A_DATEPICKER_MONTH_JANUARY_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_FEBRUARY_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_MARCH_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_APRIL_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_MAY_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_JUNE_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_JULY_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_AUGUST_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_SEPTEMBER_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_OCTOBER_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_NOVEMBER_" }),
			e({ placeholder: "_A_DATEPICKER_MONTH_DECEMBER_" })
		],
		pickers: [
			e({ placeholder: "_A_DATEPICKER_PICKER_NEXT_7_DAYS_" }),
			e({ placeholder: "_A_DATEPICKER_PICKER_NEXT_30_DAYS_" }),
			e({ placeholder: "_A_DATEPICKER_PICKER_PREVIOUS_7_DAYS_" }),
			e({ placeholder: "_A_DATEPICKER_PICKER_PREVIOUS_30_DAYS_" })
		],
		placeholder: {
			date: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_DATE_" }),
			time: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_TIME_" }),
			timeHour: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_TIME_HOUR_" }),
			timeMinute: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_TIME_MINUTE_" }),
			timeSecond: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_TIME_SECOND_" }),
			datetimeHour: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_DATETIME_HOUR_" }),
			datetimeMinute: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_DATETIME_MINUTE_" }),
			datetimeSecond: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_DATETIME_SECOND_" }),
			dateRange: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_DATE_RANGE_" }),
			regionDate: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_REGION_DATE_" }),
			regionTime: e({ placeholder: "_A_DATEPICKER_PLACEHOLDER_REGION_TIME_" })
		},
		today: e({ placeholder: "_A_DATEPICKER_TODAY_" }),
		buttons: {
			lastYear: e({ placeholder: "_A_DATEPICKER_BUTTON_LAST_YEAR_" }),
			lastYears: e({ placeholder: "_A_DATEPICKER_BUTTON_LAST_YEARS_" }),
			nextYear: e({ placeholder: "_A_DATEPICKER_BUTTON_NEXT_YEAR_" }),
			nextYears: e({ placeholder: "_A_DATEPICKER_BUTTON_NEXT_YEARS_" }),
			lastMonth: e({ placeholder: "_A_DATEPICKER_BUTTON_LAST_MONTH_" }),
			nextMonth: e({ placeholder: "_A_DATEPICKER_BUTTON_NEXT_MONTH_" }),
			monthsView: e({ placeholder: "_A_DATEPICKER_BUTTON_MONTHS_VIEW_" }),
			toDaysView: e({ placeholder: "_A_DATEPICKER_BUTTON_TO_DAYS_VIEW_" }),
			toMonthsView: e({ placeholder: "_A_DATEPICKER_BUTTON_TO_MONTHS_VIEW_" }),
			toYearsView: e({ placeholder: "_A_DATEPICKER_BUTTON_TO_YEARS_VIEW_" })
		},
		hours: e({ placeholder: "_A_DATEPICKER_HOURS_" }),
		minutes: e({ placeholder: "_A_DATEPICKER_MINUTES_" }),
		seconds: e({ placeholder: "_A_DATEPICKER_SECONDS_" }),
		headerYears: (t, n) => e({
			placeholder: "_A_DATEPICKER_HEADER_YEARS_{{firstYear}}_{{lastYear}}_",
			extra: {
				firstYear: t,
				lastYear: n
			}
		})
	})) };
}
//#endregion
export { n as default };
