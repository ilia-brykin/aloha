import { getComponentOption as e, getPropDefault as t } from "../../plugins/AComponentsPlugin.js";
import n from "../compositionApi/UiAPI.js";
import r from "../mixins/UiDependenciesMixinProps.js";
import i from "../ASelect/ASelect.js";
import a from "./compositionAPI/DataFormAPI.js";
import o from "./compositionAPI/ModelLocalAPI.js";
import s from "./compositionAPI/ParamAPI.js";
import c from "./compositionAPI/RouteAPI.js";
import { getRoutesFromRouter as l } from "./utils/routes.js";
import u from "../AFieldset/AFieldset.js";
import { h as d } from "vue";
import { uniqueId as f } from "lodash-es";
//#region src/ui/ARouterLinkConfig/ARouterLinkConfig.js
var p = {
	name: "ARouterLinkConfig",
	inheritAttrs: !1,
	mixins: [r],
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		attributesFieldset: {
			type: Object,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "attributesFieldset",
				defaultValue: {}
			})
		},
		attributesRoute: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		classColumn: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "classColumn",
				defaultValue: "a_column a_column_12"
			})
		},
		classColumns: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "classColumns",
				defaultValue: "a_columns a_columns_count_12 a_columns_gap_y_1"
			})
		},
		classFieldset: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "classFieldset"
			})
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		errors: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "excludeRenderAttributes",
				defaultValue: []
			})
		},
		extra: {
			type: Object,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "extra"
			})
		},
		filterRoutes: {
			type: Function,
			required: !1,
			default: void 0
		},
		hasBorder: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "hasBorder",
				defaultValue: !0
			})
		},
		hideHelpTextWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		helpText: {
			type: String,
			required: !1,
			default: void 0
		},
		helpTextParam: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "helpTextParam",
				defaultValue: "_A_ROUTER_LINK_CONFIG_HELP_TEXT_PARAM_"
			})
		},
		helpTextQuery: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "helpTextQuery",
				defaultValue: "_A_ROUTER_LINK_CONFIG_HELP_TEXT_QUERY_"
			})
		},
		helpTextRoute: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "helpTextRoute",
				defaultValue: "_A_ROUTER_LINK_CONFIG_HELP_TEXT_ROUTE_"
			})
		},
		helpTextTarget: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "helpTextTarget",
				defaultValue: "_A_ROUTER_LINK_CONFIG_HELP_TEXT_TARGET_"
			})
		},
		htmlId: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => f("a_router_link_config_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		isHide: {
			type: Boolean,
			required: !1
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		keyIdRoute: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "keyIdRoute",
				defaultValue: "name"
			})
		},
		keyLabelCallbackRoute: {
			type: Function,
			required: !1,
			default: void 0
		},
		keyLabelRoute: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "keyLabelRoute",
				defaultValue: "path"
			})
		},
		label: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		labelClass: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "labelClass"
			})
		},
		hideLabelDescriptionWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		labelDescription: {
			type: String,
			required: !1,
			default: void 0
		},
		labelParam: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "labelParam",
				defaultValue: "_A_ROUTER_LINK_CONFIG_LABEL_PARAM_"
			})
		},
		labelQuery: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "labelQuery",
				defaultValue: "_A_ROUTER_LINK_CONFIG_LABEL_QUERY_"
			})
		},
		labelRoute: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "labelRoute",
				defaultValue: "_A_ROUTER_LINK_CONFIG_LABEL_ROUTE_"
			})
		},
		labelScreenReader: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		labelTarget: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "labelTarget",
				defaultValue: "_A_ROUTER_LINK_CONFIG_LABEL_TARGET_"
			})
		},
		modelUndefined: {
			type: [
				String,
				Number,
				Object,
				Array,
				Boolean
			],
			required: !1,
			default: ""
		},
		modelValue: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: void 0
		},
		readonly: {
			type: Boolean,
			required: !1
		},
		readonlyValueParentClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		readonlyDefault: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "readonlyDefault",
				defaultValue: ""
			})
		},
		readonlyDefaultParam: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "readonlyDefaultParam"
			})
		},
		readonlyDefaultQuery: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "readonlyDefaultQuery"
			})
		},
		readonlyDefaultRoute: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "readonlyDefaultRoute"
			})
		},
		readonlyDefaultTarget: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "readonlyDefaultTarget"
			})
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		routes: {
			type: Array,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "routes",
				defaultValue: l({
					routes: e("ARouterLinkConfig", "routes"),
					excludedPathRoutes: e("ARouterLinkConfig", "excludedPathRoutes")
				})
			})
		},
		slotName: {
			type: String,
			required: !1,
			default: void 0
		},
		sortOrderRoute: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "sortOrderRoute",
				defaultValue: "asc"
			}),
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		targets: {
			type: Array,
			required: !1,
			default: () => t({
				componentName: "ARouterLinkConfig",
				propName: "targets",
				defaultValue: [
					{
						id: "_blank",
						label: "_A_TARGET_BLANK_"
					},
					{
						id: "_self",
						label: "_A_TARGET_SELF_"
					},
					{
						id: "_parent",
						label: "_A_TARGET_PARENT_"
					},
					{
						id: "_top",
						label: "_A_TARGET_TOP_"
					}
				]
			})
		},
		type: {
			type: String,
			required: !1,
			default: "routerLinkConfig",
			validator: (e) => [
				"routerLinkConfig",
				"selectRoute",
				"multiselectRoute"
			].indexOf(e) !== -1
		}
	},
	emits: [
		"update:modelValue",
		"focus",
		"blur"
	],
	setup(e, t) {
		let { htmlIdLocal: r } = n(e, t), { changeModel: i, changeParamModel: l, changeQueryModel: u, changeRouteModel: d, changeRouteModelSelect: f, changeTargetModel: p, modelLocal: m } = o(e, t), { routePathKeyByKeyId: h, routesLocal: g, routeType: _ } = c(e), { childrenForParam: v, hasParam: y } = s(e, {
			changeParamModel: l,
			htmlIdLocal: r,
			routePathKeyByKeyId: h
		}), { dataFormChildren: b } = a(e, {
			changeQueryModel: u,
			changeRouteModel: d,
			changeTargetModel: p,
			childrenForParam: v,
			hasParam: y,
			htmlIdLocal: r,
			routesLocal: g
		});
		return {
			changeModel: i,
			changeRouteModelSelect: f,
			dataFormChildren: b,
			hasParam: y,
			htmlIdLocal: r,
			modelLocal: m,
			routesLocal: g,
			routeType: _
		};
	},
	render() {
		if (this.type === "routerLinkConfig") return d(u, {
			...this.$attrs,
			id: this.id,
			alwaysTranslate: this.alwaysTranslate,
			attributesFieldset: this.attributesFieldset,
			change: this.changeModel,
			children: this.dataFormChildren,
			classColumn: this.classColumn,
			classColumns: this.classColumns,
			classFieldset: this.classFieldset,
			disabled: this.disabled,
			dependencies: this.dependencies,
			errors: this.errors,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			hasBorder: this.hasBorder,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			htmlId: this.htmlId,
			idPrefix: this.idPrefix,
			isHide: this.isHide,
			isRender: this.isRender,
			label: this.label,
			labelClass: this.labelClass,
			labelDescription: this.labelDescription,
			hideLabelDescriptionWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
			labelScreenReader: this.labelScreenReader,
			modelUndefined: this.modelUndefined,
			modelDependencies: this.modelDependencies,
			modelValue: this.modelLocal,
			readonly: this.readonly,
			readonlyValueParentClass: this.readonlyValueParentClass,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			slotName: this.slotName
		}, this.$slots);
		if (this.type === "selectRoute" || this.type === "multiselectRoute") return d(i, {
			...this.$attrs,
			id: this.id,
			alwaysTranslate: this.alwaysTranslate,
			change: this.changeRouteModelSelect,
			data: this.routesLocal,
			disabled: this.disabled,
			dependencies: this.dependencies,
			errors: this.errors,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			htmlId: this.htmlId,
			idPrefix: this.idPrefix,
			isHide: this.isHide,
			isRender: this.isRender,
			keyId: this.keyIdRoute,
			keyLabel: this.keyLabelRoute,
			keyLabelCallback: this.keyLabelCallbackRoute,
			label: this.label,
			labelClass: this.labelClass,
			labelDescription: this.labelDescription,
			hideLabelDescriptionWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
			labelScreenReader: this.labelScreenReader,
			modelUndefined: this.modelUndefined,
			modelDependencies: this.modelDependencies,
			modelValue: this.modelLocal,
			readonly: this.readonly,
			readonlyValueParentClass: this.readonlyValueParentClass,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			search: !0,
			sortOrder: this.sortOrderRoute,
			type: this.routeType,
			...this.attributesRoute
		}, this.$slots);
	}
};
//#endregion
export { p as default };
