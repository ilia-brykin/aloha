import { AFormPluginOptions as e } from "../../../../plugins/AFormPlugin.js";
import t from "../../../../ui/AUiContainerComponents.js";
import n from "../../../../ui/AUiComponents.js";
//#region src/AFilters/AFiltersHorizontal/AFiltersHorizontalFilterUi/compositionAPI/ComponentTypesAPI.js
function r() {
	return { componentTypesMapping: () => ({
		...n,
		...t,
		...e.components,
		...e.containerComponents
	}) };
}
//#endregion
export { r as default };
