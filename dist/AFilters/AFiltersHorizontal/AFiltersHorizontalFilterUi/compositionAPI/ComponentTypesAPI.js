import e from "../../../../ui/AUiComponents.js";
import t from "../../../../ui/AUiContainerComponents.js";
import { AFormPluginOptions as n } from "../../../../plugins/AFormPlugin.js";
// src/AFilters/AFiltersHorizontal/AFiltersHorizontalFilterUi/compositionAPI/ComponentTypesAPI.js
function r() {
	return { componentTypesMapping: () => ({
		...e,
		...t,
		...n.components,
		...n.containerComponents
	}) };
}
export { r as default };
