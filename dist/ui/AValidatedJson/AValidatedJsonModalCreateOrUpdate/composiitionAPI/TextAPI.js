import { computed as e, toRef as t } from "vue";
//#region src/ui/AValidatedJson/AValidatedJsonModalCreateOrUpdate/composiitionAPI/TextAPI.js
function n(n) {
	let r = t(n, "isCreate");
	return {
		headerText: e(() => r.value ? "_A_VALIDATED_JSON_MODAL_CREATE_HEADER_{{elementLabel}}_" : "_A_VALIDATED_JSON_MODAL_UPDATE_HEADER_{{elementLabel}}_"),
		saveButtonText: e(() => r.value ? "_A_VALIDATED_JSON_MODAL_CREATE_BTN_SAVE_{{elementLabel}}_" : "_A_VALIDATED_JSON_MODAL_UPDATE_BTN_SAVE_{{elementLabel}}_")
	};
}
//#endregion
export { n as default };
