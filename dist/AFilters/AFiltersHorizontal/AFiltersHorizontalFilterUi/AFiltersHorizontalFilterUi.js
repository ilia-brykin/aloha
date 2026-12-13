import e from "../../../ui/compositionApi/UIExcludeRenderAttributesAPI.js";
import t from "./compositionAPI/ComponentTypesAPI.js";
import n from "./compositionAPI/ContainerAPI.js";
import r from "./compositionAPI/FilterSpecificTypeAPI.js";
import i from "./compositionAPI/IdAPI.js";
import a from "./compositionAPI/ModelAPI.js";
import o from "./compositionAPI/UpdateDataAPI.js";
import { h as s } from "vue";
//#region src/AFilters/AFiltersHorizontal/AFiltersHorizontalFilterUi/AFiltersHorizontalFilterUi.js
var c = {
	name: "AFiltersHorizontalFilterUi",
	props: {
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		filter: {
			type: Object,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !0
		},
		isLabelVisible: {
			type: Boolean,
			required: !0
		},
		onUpdateModelFilters: {
			type: Function,
			required: !0
		},
		unappliedModel: {
			type: Object,
			required: !0
		},
		updateDataKeyByIdFromFilter: {
			type: Function,
			required: !0
		}
	},
	setup(s) {
		let { attributesToExcludeFromRender: c } = e(s), { isContainer: l } = n(s), { onUpdateModelFiltersLocal: u } = a(s, { isContainer: l }), { emitForComponentsWithData: d } = o(s), { idPrefix: f } = i(s), { componentTypesMapping: p } = t(), { filterSpecificAttributes: m } = r(s);
		return {
			attributesToExcludeFromRender: c,
			componentTypesMapping: p,
			emitForComponentsWithData: d,
			filterSpecificAttributes: m,
			idPrefix: f,
			isContainer: l,
			onUpdateModelFiltersLocal: u
		};
	},
	render() {
		let e = this.componentTypesMapping()[this.filter.type];
		return s(e, {
			idPrefix: this.idPrefix,
			modelValue: this.isContainer ? this.unappliedModel : this.unappliedModel[this.filter.id],
			"onUpdate:modelValue": this.onUpdateModelFiltersLocal,
			excludeRenderAttributes: this.excludeRenderAttributes,
			...this.filter,
			...this.filterSpecificAttributes,
			label: this.isLabelVisible ? this.filter.label : void 0,
			...this.emitForComponentsWithData,
			...this.attributesToExcludeFromRender
		}, this.$slots);
	}
};
//#endregion
export { c as default };
