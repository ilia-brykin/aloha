import ACheckbox from "./ACheckbox/ACheckbox";
import AColorPicker from "./AColorPicker/AColorPicker";
import ACombobox from "./ACombobox/ACombobox";
import ADateInput from "./ADateInput/ADateInput";
import ADatepicker from "./ADatepicker/ADatepicker";
import ADatepickerRange from "./ADatepickerRange/ADatepickerRange";
import AInput from "./AInput/AInput";
import AInputCurrency from "./AInputCurrency/AInputCurrency";
import AInputFile from "./AInputFile/AInputFile";
import AInputNumber from "./AInputNumber/AInputNumber";
import AInputNumberRange from "./AInputNumberRange/AInputNumberRange";
import AInputOtp from "./AInputOtp/AInputOtp";
import AInputTags from "./AInputTags/AInputTags";
import AJson from "./AJson/AJson";
import AJsonEditor from "./AJsonEditor/AJsonEditor";
import AMultiselectOrdered from "./AMultiselectOrdered/AMultiselectOrdered";
import AOneCheckbox from "./AOneCheckbox/AOneCheckbox";
import ARadio from "./ARadio/ARadio";
import ARate from "./ARate/ARate";
import ARouterLinkConfig from "./ARouterLinkConfig/ARouterLinkConfig";
import ASelect from "./ASelect/ASelect";
import ASelectIcon from "./ASelectIcon/ASelectIcon";
import ASelectStyle from "./ASelectStyle/ASelectStyle";
import ASlider from "./ASlider/ASlider";
import ASwitch from "./ASwitch/ASwitch";
import ATemplate from "./ATemplate/ATemplate";
import ATextarea from "./ATextarea/ATextarea";
import AValidatedJson from "./AValidatedJson/AValidatedJson";

/*
 * The components are read when they are needed (spread of the object), not when this module is evaluated:
 * the components import each other (AForm, AFieldset, AGroup…), so at the evaluation they can still be undefined.
 */
const COMPONENTS = {
  checkbox: () => ACheckbox,
  color: () => AInput,
  colorPicker: () => AColorPicker,
  combobox: () => ACombobox,
  currency: () => AInputCurrency,
  date: () => ADatepicker,
  dateInput: () => ADateInput,
  dateRange: () => ADatepickerRange,
  datetime: () => ADatepicker,
  email: () => AInput,
  file: () => AInputFile,
  integer: () => AInputNumber,
  integerNonNegative: () => AInputNumber,
  integerNonNegativeRange: () => AInputNumberRange,
  integerPositive: () => AInputNumber,
  integerPositiveRange: () => AInputNumberRange,
  integerRange: () => AInputNumberRange,
  json: () => AJson,
  jsonEditor: () => AJsonEditor,
  multiselect: () => ASelect,
  multiselectIcon: () => ASelectIcon,
  multiselectStyle: () => ASelectStyle,
  multiselectOrdered: () => AMultiselectOrdered,
  multiselectRoute: () => ARouterLinkConfig,
  natural: () => AInput,
  number: () => AInputNumber,
  numberRange: () => AInputNumberRange,
  oneCheckbox: () => AOneCheckbox,
  otp: () => AInputOtp,
  tags: () => AInputTags,
  password: () => AInput,
  radio: () => ARadio,
  rate: () => ARate,
  routerLinkConfig: () => ARouterLinkConfig,
  select: () => ASelect,
  selectIcon: () => ASelectIcon,
  selectStyle: () => ASelectStyle,
  selectRoute: () => ARouterLinkConfig,
  slider: () => ASlider,
  switch: () => ASwitch,
  template: () => ATemplate,
  text: () => AInput,
  textarea: () => ATextarea,
  validatedJson: () => AValidatedJson,
};

export default Object.defineProperties({}, Object.fromEntries(
  Object.entries(COMPONENTS).map(([key, getComponent]) => [key, { get: getComponent, enumerable: true }]),
));
