import e from "../AFiltersHorizontal/AFiltersHorizontalFilterUi/AFiltersHorizontalFilterUi.js";
import t from "./compositionAPI/IdAPI.js";
import { h as n } from "vue";
//#region src/AFilters/AFilersRight/AFilersRight.js
var r = {
	name: "AFilersRight",
	props: {
		appliedModel: {
			type: Object,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		filters: {
			type: Array,
			required: !1,
			default: () => []
		},
		filtersKeyById: {
			type: Object,
			required: !0
		},
		id: {
			type: String,
			required: !0
		},
		onUpdateModelFilters: {
			type: Function,
			required: !0
		},
		updateDataKeyByIdFromFilter: {
			type: Function,
			required: !0
		}
	},
	emits: ["startSearch"],
	setup(e) {
		let { idFilterRight: n } = t(e);
		return {
			idFilterRight: n,
			onSubmit: (e) => {
				e.preventDefault();
			}
		};
	},
	render() {
		return n("div", {
			id: this.idFilterRight,
			class: "a_filters_right"
		}, [n("form", { onSubmit: this.onSubmit }, [this.filters.map((t) => n(e, {
			id: this.id,
			class: "a_filters_right__filter_ui",
			excludeRenderAttributes: this.excludeRenderAttributes,
			filter: t,
			isLabelVisible: !0,
			onUpdateModelFilters: this.onUpdateModelFilters,
			unappliedModel: this.appliedModel,
			updateDataKeyByIdFromFilter: this.updateDataKeyByIdFromFilter
		}, this.$slots))])]);
	}
};
//#endregion
export { r as default };
