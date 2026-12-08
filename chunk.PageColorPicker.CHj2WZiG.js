import{t as e}from"./chunk.AlohaPage.CCrszKz3.js";import{t}from"./chunk.AlohaTableProps.C_Uyg7Cn.js";import{t as n}from"./chunk.AlohaTableTranslate.DAKdNdPO.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.BcZIUUuP.js";import{Jt as i,Kt as ee,Qt as a,Xt as o,Yt as s,_n as c,hn as l,jn as u,pn as d,tn as f,wn as p,xn as m}from"./chunk.vendor.DfDYYihs.js";import{t as h}from"./chunk.AlohaExample.j9Vizbxj.js";import{o as g,z as _}from"./chunk.AFieldset.BpDCaoVr.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as y,t as b}from"./chunk.ATranslation.C7PPB2JP.js";function x(){return{codeHtml:`<a-color-picker
  v-model="model"
  label="Color"
></a-color-picker>
<div>model: {{ model }}</div>`}}function S(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AColorPicker,
} from "aloha-vue";

export default {
  name: "PageColorPickerBasic",
  components: {
    AColorPicker,
  },
  setup() {
    const model = ref("#0775b0");

    return {
      model,
    };
  },
};`}}var C={name:`PageColorPickerBasic`,components:{AlohaExample:h,AColorPicker:_},setup(){let e=p(`#0775b0`),{codeHtml:t}=x(),{codeJs:n}=S();return{codeHtml:t,codeJs:n,model:e}}};function w(e,t,n,r,i,ee){let a=c(`a-color-picker`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_COLOR_PICKER_EXAMPLE_LABEL_`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var T=v(C,[[`render`,w]]);function E(){return{codeHtml:`<a-color-picker
  v-model="model"
  label="hex, rgb, hsl, hsv"
  :color-formats="['hex', 'rgb', 'hsl', 'hsv']"
  :show-alpha="true"
></a-color-picker>
<div>model: {{ model }}</div>
<a-color-picker
  v-model="modelRgb"
  color-formats="rgb"
  label="rgb"
></a-color-picker>
<div>model: {{ modelRgb }}</div>`}}function D(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AColorPicker,
} from "aloha-vue";

export default {
  name: "PageColorPickerColorFormat",
  components: {
    AColorPicker,
  },
  setup() {
    const model = ref("hsl(145, 63%, 29%)");
    const modelRgb = ref("rgb(7, 117, 176)");

    return {
      model,
      modelRgb,
    };
  },
};`}}var O={name:`PageColorPickerColorFormat`,components:{AlohaExample:h,AColorPicker:_},setup(){let e=p(`hsl(145, 63%, 29%)`),t=p(`rgb(7, 117, 176)`),{codeHtml:n}=E(),{codeJs:r}=D();return{codeHtml:n,codeJs:r,model:e,modelRgb:t}}},k={class:`a_mb_3`};function A(e,t,n,r,i,ee){let a=c(`a-color-picker`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COLOR_PICKER_GROUP_COLOR_FORMAT_HEADER_`,description:`_A_COLOR_PICKER_GROUP_COLOR_FORMAT_DESCRIPTION_`,props:[`color-formats`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`hex, rgb, hsl, hsv`,"color-formats":[`hex`,`rgb`,`hsl`,`hsv`],"show-alpha":!0},null,8,[`modelValue`]),s(`div`,k,`model: `+u(e.model),1),f(a,{modelValue:e.modelRgb,"onUpdate:modelValue":t[1]||=t=>e.modelRgb=t,"color-formats":`rgb`,label:`rgb`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.modelRgb),1)]),_:1},8,[`code-html`,`code-js`])}var j=v(O,[[`render`,A]]);function M(){return{codeHtml:`<a-color-picker
  v-model="model"
  label="disabled"
  :disabled="true"
></a-color-picker>
<a-color-picker
  v-model="model"
  label="readonly"
  :readonly="true"
></a-color-picker>`}}function N(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AColorPicker,
} from "aloha-vue";

export default {
  name: "PageColorPickerDisabled",
  components: {
    AColorPicker,
  },
  setup() {
    const model = ref("#c81e29");

    return {
      model,
    };
  },
};`}}var P={name:`PageColorPickerDisabled`,components:{AlohaExample:h,AColorPicker:_},setup(){let e=p(`#c81e29`),{codeHtml:t}=M(),{codeJs:n}=N();return{codeHtml:t,codeJs:n,model:e}}};function F(e,t,n,r,i,ee){let a=c(`a-color-picker`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COLOR_PICKER_GROUP_DISABLED_HEADER_`,description:`_A_COLOR_PICKER_GROUP_DISABLED_DESCRIPTION_`,props:[`disabled`,`readonly`]},{default:m(()=>[f(a,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`disabled`,disabled:!0},null,8,[`modelValue`]),f(a,{modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,label:`readonly`,readonly:!0},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var I=v(P,[[`render`,F]]);function L(){return{codeHtml:`<a-color-picker
  v-model="model"
  label="Color"
  :required="true"
  errors="Please choose a color"
  :error-icon="errorIcon"
></a-color-picker>`}}function R(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AColorPicker,
} from "aloha-vue";

export default {
  name: "PageColorPickerErrors",
  components: {
    AColorPicker,
  },
  setup() {
    const model = ref(undefined);
    const errorIcon = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>…</svg>";

    return {
      errorIcon,
      model,
    };
  },
};`}}var z={name:`PageColorPickerErrors`,components:{AlohaExample:h,AColorPicker:_},setup(){let e=p(void 0),{codeHtml:t}=L(),{codeJs:n}=R();return{codeHtml:t,codeJs:n,errorIcon:`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/></svg>`,model:e}}};function B(e,t,n,r,i,ee){let a=c(`a-color-picker`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COLOR_PICKER_GROUP_ERRORS_HEADER_`,description:`_A_COLOR_PICKER_GROUP_ERRORS_DESCRIPTION_`,props:[`errors`,`error-icon`,`required`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_COLOR_PICKER_EXAMPLE_LABEL_`,required:!0,errors:`_A_COLOR_PICKER_EXAMPLE_ERROR_`,"error-icon":e.errorIcon},null,8,[`modelValue`,`error-icon`])]),_:1},8,[`code-html`,`code-js`])}var V=v(z,[[`render`,B]]);function H(){return{codeHtml:`<a-form
  v-model="model"
  :data="data"
></a-form>
<div>model: {{ model }}</div>`}}function U(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AForm,
} from "aloha-vue";

export default {
  name: "PageColorPickerForm",
  components: {
    AForm,
  },
  setup() {
    const model = ref({
      brand: "#0775b0",
      native: "#c81e29",
    });
    const data = [
      {
        id: "brand",
        type: "colorPicker",
        label: "colorPicker",
        showAlpha: true,
        predefine: ["#0775b0", "#1b7942", "#c81e29"],
      },
      {
        id: "native",
        type: "color",
        label: "color",
      },
    ];

    return {
      data,
      model,
    };
  },
};`}}var W={name:`PageColorPickerForm`,components:{AlohaExample:h,AForm:g},setup(){let e=p({brand:`#0775b0`,native:`#c81e29`}),t=[{id:`brand`,type:`colorPicker`,label:`colorPicker`,showAlpha:!0,predefine:[`#0775b0`,`#1b7942`,`#c81e29`]},{id:`native`,type:`color`,label:`color`}],{codeHtml:n}=H(),{codeJs:r}=U();return{codeHtml:n,codeJs:r,data:t,model:e}}};function G(e,t,n,r,i,ee){let a=c(`a-form`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COLOR_PICKER_GROUP_FORM_HEADER_`,description:`_A_COLOR_PICKER_GROUP_FORM_DESCRIPTION_`,props:[`type`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var K=v(W,[[`render`,G]]);function q(){return{codeHtml:`<a-color-picker
  v-model="model"
  label="Color"
  label-description="Brand color of the product"
  label-position="top"
  help-text="Choose a color with enough contrast"
></a-color-picker>`}}function J(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AColorPicker,
} from "aloha-vue";

export default {
  name: "PageColorPickerHelpText",
  components: {
    AColorPicker,
  },
  setup() {
    const model = ref("#1b7942");

    return {
      model,
    };
  },
};`}}var te={name:`PageColorPickerHelpText`,components:{AlohaExample:h,AColorPicker:_},setup(){let e=p(`#1b7942`),{codeHtml:t}=q(),{codeJs:n}=J();return{codeHtml:t,codeJs:n,model:e}}};function Y(e,t,n,r,i,ee){let a=c(`a-color-picker`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COLOR_PICKER_GROUP_HELP_TEXT_HEADER_`,description:`_A_COLOR_PICKER_GROUP_HELP_TEXT_DESCRIPTION_`,props:[`help-text`,`label-description`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_COLOR_PICKER_EXAMPLE_LABEL_`,"label-description":`_A_COLOR_PICKER_EXAMPLE_LABEL_DESCRIPTION_`,"label-position":`top`,"help-text":`_A_COLOR_PICKER_EXAMPLE_HELP_TEXT_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var X=v(te,[[`render`,Y]]);function Z(){return{codeHtml:`<a-color-picker
  v-model="model"
  label="label-position: float"
  label-position="float"
></a-color-picker>
<a-color-picker
  v-model="model"
  label="label-position: inset"
  label-position="inset"
></a-color-picker>
<a-color-picker
  v-model="model"
  label="label-position: top"
  label-position="top"
></a-color-picker>
<div>model: {{ model }}</div>`}}function Q(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AColorPicker,
} from "aloha-vue";

export default {
  name: "PageColorPickerLabelPosition",
  components: {
    AColorPicker,
  },
  setup() {
    const model = ref("#0775b0");

    return {
      model,
    };
  },
};`}}var ne={name:`PageColorPickerLabelPosition`,components:{AlohaExample:h,AColorPicker:_},setup(){let e=p(`#0775b0`),t=[`float`,`inset`,`top`],{codeHtml:n}=Z(),{codeJs:r}=Q();return{codeHtml:n,codeJs:r,labelPositions:t,model:e}}},re={class:`a_columns a_columns_count_12`};function ie(e,t,n,r,i,p){let h=c(`a-color-picker`),g=c(`aloha-example`);return d(),o(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_LABEL_POSITION_HEADER_`,description:`_A_UI_LABEL_POSITION_DESCRIPTION_`,props:[`label-position`]},{default:m(()=>[s(`div`,re,[(d(!0),a(ee,null,l(e.labelPositions,n=>(d(),a(`div`,{class:`a_column a_column_4 a_columns_count_12_touch`,key:n},[f(h,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`label-position: ${n}`,"label-position":n},null,8,[`modelValue`,`label`,`label-position`])]))),128))]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var ae=v(ne,[[`render`,ie]]);function oe(){return{codeHtml:`<a-color-picker
  v-model="model"
  label="Color"
  :predefine="predefine"
></a-color-picker>
<div>model: {{ model }}</div>`}}function se(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AColorPicker,
} from "aloha-vue";

export default {
  name: "PageColorPickerPredefine",
  components: {
    AColorPicker,
  },
  setup() {
    const model = ref(undefined);
    const predefine = [
      "#0775b0",
      "#2f3474",
      "#8138b2",
      "#1b7942",
      "#0c8097",
      "#fa9c0f",
      "#c81e29",
      "rgb(0, 0, 0)",
      "hsl(0, 0%, 100%)",
    ];

    return {
      model,
      predefine,
    };
  },
};`}}var ce={name:`PageColorPickerPredefine`,components:{AlohaExample:h,AColorPicker:_},setup(){let e=p(void 0),t=[`#0775b0`,`#2f3474`,`#8138b2`,`#1b7942`,`#0c8097`,`#fa9c0f`,`#c81e29`,`rgb(0, 0, 0)`,`hsl(0, 0%, 100%)`],{codeHtml:n}=oe(),{codeJs:r}=se();return{codeHtml:n,codeJs:r,model:e,predefine:t}}};function le(e,t,n,r,i,ee){let a=c(`a-color-picker`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COLOR_PICKER_GROUP_PREDEFINE_HEADER_`,description:`_A_COLOR_PICKER_GROUP_PREDEFINE_DESCRIPTION_`,props:[`predefine`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_COLOR_PICKER_EXAMPLE_LABEL_`,predefine:e.predefine},null,8,[`modelValue`,`predefine`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var ue=v(ce,[[`render`,le]]);function de(){return{codeHtml:`<a-color-picker
  v-model="model"
  label="Color"
  :show-alpha="true"
></a-color-picker>
<div>model: {{ model }}</div>`}}function fe(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AColorPicker,
} from "aloha-vue";

export default {
  name: "PageColorPickerShowAlpha",
  components: {
    AColorPicker,
  },
  setup() {
    const model = ref("#0775b080");

    return {
      model,
    };
  },
};`}}var pe={name:`PageColorPickerShowAlpha`,components:{AlohaExample:h,AColorPicker:_},setup(){let e=p(`#0775b080`),{codeHtml:t}=de(),{codeJs:n}=fe();return{codeHtml:t,codeJs:n,model:e}}};function $(e,t,n,r,i,ee){let a=c(`a-color-picker`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_COLOR_PICKER_GROUP_SHOW_ALPHA_HEADER_`,description:`_A_COLOR_PICKER_GROUP_SHOW_ALPHA_DESCRIPTION_`,props:[`show-alpha`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_COLOR_PICKER_EXAMPLE_LABEL_`,"show-alpha":!0},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var me=v(pe,[[`render`,$]]);function he(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_UI_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`open`,description:`_A_COLOR_PICKER_EVENTS_OPEN_DESCRIPTION_`,type:`Function`},{name:`close`,description:`_A_COLOR_PICKER_EVENTS_CLOSE_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_UI_EVENTS_BLUR_DESCRIPTION_`,type:`Function`}]}}function ge(){let e=i(()=>y({placeholder:`_A_COLOR_PICKER_COMPONENT_NAME_`}));return{pageTitle:i(()=>`AColorPicker${e.value?` (${e.value})`:``}`)}}function _e(){return{dataProps:[{name:`floating-flip`,description:`_A_GLOBAL_PROPS_FLOATING_FLIP_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true })`,required:!1},{name:`floating-offset`,description:`_A_GLOBAL_PROPS_FLOATING_OFFSET_DESCRIPTION_`,type:`Number / Object`,default:4,required:!1},{name:`floating-shift`,description:`_A_GLOBAL_PROPS_FLOATING_SHIFT_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true, limiter: true, padding: 8 })`,required:!1},{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`clear-button-class`,description:`_A_UI_PROPS_CLEAR_BUTTON_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`color-formats`,description:`_A_COLOR_PICKER_PROPS_COLOR_FORMATS_DESCRIPTION_`,type:`String / Array`,default:`"hex"`,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`error-icon`,description:`_A_UI_PROPS_ERROR_ICON_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`() => uniqueId("a_input_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`is-clear-button`,description:`_A_UI_PROPS_IS_CLEAR_BUTTON_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-close-by-button-invisible-in-viewport`,description:`_A_GLOBAL_PROPS_IS_CLOSE_BY_BUTTON_INVISIBLE_IN_VIEWPORT_DESCRIPTION_`,type:`Boolean`,default:`true`,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-label-float`,description:`_A_UI_PROPS_IS_LABEL_FLOAT_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-position`,description:`_A_UI_PROPS_LABEL_POSITION_DESCRIPTION_`,type:`"float" / "inset" / "top"`,default:`"float"`,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`model-undefined`,description:`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,type:`String / Number / Object / Array / Boolean`,default:`undefined`,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`String`,default:`undefined`,required:!1},{name:`panel-default-color`,description:`_A_COLOR_PICKER_PROPS_PANEL_DEFAULT_COLOR_DESCRIPTION_`,type:`String`,default:`"#ff0000"`,required:!1},{name:`placement`,description:`_A_COLOR_PICKER_PROPS_PLACEMENT_DESCRIPTION_`,type:`String`,default:`"bottom-start"`,required:!1},{name:`predefine`,description:`_A_COLOR_PICKER_PROPS_PREDEFINE_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`show-alpha`,description:`_A_COLOR_PICKER_PROPS_SHOW_ALPHA_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`type`,description:`_A_COLOR_PICKER_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`"colorPicker"`,required:!1}]}}function ve(){return{dataTranslate:[`_A_COLOR_PICKER_ALPHA_`,`_A_COLOR_PICKER_CLEAR_`,`_A_COLOR_PICKER_CONFIRM_`,`_A_COLOR_PICKER_DIALOG_`,`_A_COLOR_PICKER_EMPTY_`,`_A_COLOR_PICKER_FORMAT_SWITCH_{{format}}_{{next}}_`,`_A_COLOR_PICKER_HUE_`,`_A_COLOR_PICKER_INPUT_{{format}}_`,`_A_COLOR_PICKER_INVALID_`,`_A_COLOR_PICKER_PREDEFINE_`,`_A_COLOR_PICKER_SATURATION_`,`_A_COLOR_PICKER_SATURATION_VALUE_{{saturation}}_{{brightness}}_`]}}var ye={name:`PageColorPicker`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:b,PageColorPickerBasic:T,PageColorPickerLabelPosition:ae,PageColorPickerShowAlpha:me,PageColorPickerColorFormat:j,PageColorPickerPredefine:ue,PageColorPickerHelpText:X,PageColorPickerErrors:V,PageColorPickerDisabled:I,PageColorPickerForm:K},setup(){let{pageTitle:e}=ge(),{dataProps:t}=_e(),{dataTranslate:n}=ve(),{dataEvents:r}=he();return{dataEvents:r,dataProps:t,dataTranslate:n,pageTitle:e}}};function be(e,t,n,r,i,ee){let a=c(`a-translation`),s=c(`page-color-picker-basic`),l=c(`page-color-picker-label-position`),u=c(`page-color-picker-show-alpha`),p=c(`page-color-picker-color-format`),h=c(`page-color-picker-predefine`),g=c(`page-color-picker-help-text`),_=c(`page-color-picker-errors`),v=c(`page-color-picker-disabled`),y=c(`page-color-picker-form`),b=c(`aloha-translation-visibility-example`),x=c(`aloha-table-props`),S=c(`aloha-table-translate`),C=c(`aloha-table-css-vars`),w=c(`aloha-page`);return d(),o(w,{"page-title":e.pageTitle},{body:m(()=>[f(a,{tag:`p`,html:`_A_COLOR_PICKER_COMPONENT_DESCRIPTION_`}),f(a,{class:`a_mb_4`,tag:`div`,html:`_A_COLOR_PICKER_ACCESSIBILITY_DESCRIPTION_`}),f(s),f(l),f(u),f(p),f(h),f(g),f(_),f(v),f(y),f(b,{"component-name":`AColorPicker`,"is-field":!0}),f(x,{data:e.dataProps},null,8,[`data`]),f(x,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),f(S,{data:e.dataTranslate},null,8,[`data`]),f(C,{files:`components/ui/AColorPicker`})]),_:1},8,[`page-title`])}var xe=v(ye,[[`render`,be]]);export{xe as default};