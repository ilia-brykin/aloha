import { Comment as e, Fragment as t, Text as n } from "vue";
//#region src/utils/utilsVNode.js
function r(i) {
	return i?.some((i) => i.type === e ? !1 : i.type === t ? r(i.children) : i.type !== n || !!i.children?.trim());
}
//#endregion
export { r as hasContent };
