import e from "../../../utils/EventBus.js";
//#region src/ui/ADatepicker/mixins/PanelMixin.js
var t = {
	props: { id: {
		type: String,
		required: !0
	} },
	computed: {
		idForHeader() {
			return `${this.id}_header`;
		},
		nameForEventBusDestroyKeyDownEvent() {
			return `${this.id}DestroyKeyDown`;
		},
		attributesForMainElement() {
			return this.idForFocus ? { "aria-activedescendant": this.idForFocus } : {};
		}
	},
	created() {
		this.setEventBus();
	},
	beforeUnmount() {
		this.destroyEventBus(), this.destroyListenerForPressButtons();
	},
	methods: {
		setEventBus() {
			e.$on(this.nameForEventBusDestroyKeyDownEvent, this.destroyListenerForPressButtons);
		},
		emitEventBusDestroyAllListenerForPressButtonsForPanels() {
			e.$emit(this.nameForEventBusDestroyKeyDownEvent);
		},
		destroyEventBus() {
			e.$off(this.nameForEventBusDestroyKeyDownEvent, this.destroyListenerForPressButtons);
		},
		setListenerForPressButtons() {
			document.addEventListener("keydown", this.pressButton);
		},
		destroyListenerForPressButtons() {
			document.removeEventListener("keydown", this.pressButton), this.destroyListenerForPressButtonsCallback();
		},
		stopCurrentEvent(e) {
			e.preventDefault(), e.stopPropagation();
		},
		setFocusToElementWithTimeout(e) {
			setTimeout(() => {
				let t = document.getElementById(e);
				t && t.focus();
			});
		},
		destroyListenerForPressButtonsCallback() {}
	}
};
//#endregion
export { t as default };
