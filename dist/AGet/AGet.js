import e from "../directives/ASafeHtml.js";
import { isDev as t } from "../utils/isDev.js";
import n from "../compositionAPI/AFiltersAPI.js";
import { h as r, withDirectives as i } from "vue";
import { forEach as a, get as o, isArray as s, isFunction as c, isNil as l, isPlainObject as u, isUndefined as d, upperFirst as f } from "lodash-es";
//#region src/AGet/AGet.js
var p = {
	name: "AGet",
	props: {
		keyLabel: {
			type: [String, Array],
			required: !0,
			info: "Weg zu Informationen. Z.B.('a[0].b.c', 'vertrag.antrag_obj.pk', ['vertrag', aloha, 'pk'])"
		},
		data: {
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
			default: void 0,
			info: "Haupt-Objekt oder -Array, wo man sucht"
		},
		tag: {
			type: String,
			required: !1,
			default: "span",
			info: "Semantisch-relevanter HTML-Tag.(span, div, ...)"
		},
		defaultValue: {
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
			default: void 0,
			info: "Standardwert, wenn Lodash-Funktion 'get' undefined zurückschickt"
		},
		filter: {
			type: [String, Array],
			required: !1,
			default: void 0,
			info: "Name des Filters oder Array von Filtern, die nacheinander angewendet werden: ['fileSize', { name: 'float', parameters: { digits: 1 } }]"
		},
		filterParameters: {
			type: [
				Object,
				String,
				Number,
				Boolean,
				Array
			],
			required: !1,
			default: void 0,
			info: "Parameter des Filters. Bei einem Array von Filtern: Array mit Parametern in der gleichen Reihenfolge"
		},
		replacedWithDefault: {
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
			default: void 0,
			info: "Wenn das Wert, das Lodash-Funktion 'get' zurückschickt, === this.replacedWithDefault, dann this.defaultValue"
		}
	},
	setup() {
		return n();
	},
	computed: {
		valueLocal() {
			let e = o(this.data, this.keyLabelLocal);
			return l(e) && (e = this.defaultValue), this.isValueEqualsWithValueThenDefaultValue(e) ? this.defaultValue : this.filtersLocal.length ? this.applyFilters(e) : e;
		},
		filtersLocal() {
			return (s(this.filter) ? this.filter : [this.filter]).map((e, t) => {
				let n = u(e) ? e : { name: e }, r = n.parameters ?? (s(this.filter) ? s(this.filterParameters) ? this.filterParameters[t] : void 0 : this.filterParameters);
				return {
					name: n.name,
					parameters: r
				};
			}).filter((e) => e.name);
		},
		keyLabelLocal() {
			return s(this.keyLabel) ? this.keyLabel.join(".") : this.keyLabel;
		}
	},
	methods: {
		applyFilters(e) {
			let n = e;
			return a(this.filtersLocal, ({ name: e, parameters: r }) => {
				let i = `filter${f(e)}`;
				c(this[i]) ? n = this[i](n, r) : t() && console.warn(`filter "${i}" ist not defined`);
			}), n;
		},
		isValueEqualsWithValueThenDefaultValue(e) {
			if (d(this.replacedWithDefault)) return !1;
			let t = !1;
			return s(this.replacedWithDefault) ? a(this.replacedWithDefault, (n) => {
				if (n === e) return t = !0, !1;
			}) : this.replacedWithDefault === e && (t = !0), t;
		}
	},
	render() {
		return i(r(this.tag), [[e, this.valueLocal]]);
	}
};
//#endregion
export { p as default };
