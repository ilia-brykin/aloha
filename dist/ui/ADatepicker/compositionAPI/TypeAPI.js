import { computed as e, toRef as t } from "vue";
//#region src/ui/ADatepicker/compositionAPI/TypeAPI.js
function n(n) {
	let r = t(n, "format"), i = t(n, "formatSave"), a = t(n, "timePrecision"), o = t(n, "type"), s = {
		date: "DD.MM.YYYY",
		time: "HH:mm:ss",
		datetime: "DD.MM.YYYY HH:mm:ss",
		month: "MM",
		year: "YYYY"
	}, c = {
		date: "YYYY-MM-DD",
		time: "YYYY-MM-DD[T]HH:mm:ss.SSSZ",
		datetime: "YYYY-MM-DD[T]HH:mm:ss.SSSZ",
		month: "YYYY-MM-DD[T]HH:mm:ss.SSSZ",
		year: "YYYY-MM-DD[T]HH:mm:ss.SSSZ"
	}, l = e(() => i.value ? i.value : c[o.value]);
	return {
		formatLocal: e(() => {
			if (r.value) return r.value;
			if (o.value === "time" || o.value === "datetime") {
				if (a.value === "hour") return o.value === "time" ? "HH" : "DD.MM.YYYY HH";
				if (a.value === "minute") return o.value === "time" ? "HH:mm" : "DD.MM.YYYY HH:mm";
			}
			return s[o.value];
		}),
		formatSaveLocal: l
	};
}
//#endregion
export { n as default };
