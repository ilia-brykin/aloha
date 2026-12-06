import { typesModelArray as e, typesModelObject as t } from "../ui/const/AUiTypes.js";
import { isEmpty as n } from "lodash-es";
//#region src/utils/utilsUi.js
function r({ filter: r = {}, modelObj: i = {} }) {
	let a = r.id;
	return a in i ? e.value[r.type] ? !!i[a]?.length : !t.value[r.type] || !(!i[a] || n(i[a])) : !1;
}
//#endregion
export { r as isModelForFilterNotEmpty };
