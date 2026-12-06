//#region src/plugins/AFormPlugin.js
var e = {
	components: {},
	containerComponents: {},
	goToErrorCallback: void 0,
	labelPosition: "float"
}, t = { install: (t, { components: n = {}, containerComponents: r = {}, goToErrorCallback: i, labelPosition: a = "float" } = {}) => {
	e.components = n, e.containerComponents = r, e.goToErrorCallback = i, e.labelPosition = a;
} };
//#endregion
export { e as AFormPluginOptions, t as default };
