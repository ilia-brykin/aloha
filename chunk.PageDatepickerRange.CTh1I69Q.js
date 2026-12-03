import{t as e}from"./chunk.AlohaPage.CTXRAcwj.js";import{t}from"./chunk.AlohaTableProps.BxKBCJap.js";import{t as n}from"./chunk.AlohaTableTranslate.DVfn21Ss.js";import{Bt as r,Cn as i,Ht as a,Vt as o,an as s,gn as c,ln as l,pn as u,qt as d}from"./chunk.vendor.BCS40aN7.js";import{t as f}from"./chunk.AlohaExample.Bxy9yCaY.js";import{Fn as p,Nt as m,Pn as h}from"./chunk.src.B3cM2LGZ.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{n as _}from"./chunk.vendor-lodash.6GKqynKW.js";function v(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  label="Aloha"
></a-datepicker-range>
<div class="a_mt_3">model: {{ model }}</div>`}}function y(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepickerRange,
} from "aloha-vue";

export default {
  name: "PageDatepickerRangeBasic",
  components: {
    ADatepickerRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var b={name:`PageDatepickerRangeBasic`,components:{ADatepickerRange:m,AlohaExample:f},setup(){let{codeHtml:e}=v(),{codeJs:t}=y();return{codeHtml:e,codeJs:t,model:c(void 0)}}},x={class:`a_mt_3`};function S(e,t,n,r,c,f){let p=l(`a-datepicker-range`),m=l(`aloha-example`);return s(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_BASIC_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_BASIC_DESCRIPTION_`,props:[`v-model`,`label`]},{default:u(()=>[d(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`},null,8,[`modelValue`]),o(`div`,x,`model: `+i(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var C=g(b,[[`render`,S]]);function w(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  label="_PAGE_DATEPICKER_RANGE_CUSTOM_FIRST_DAY_EXAMPLE_"
  :first-day-of-week="4"
></a-datepicker-range>`}}function T(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepickerRange,
} from "aloha-vue";

export default {
  name: "PageDatepickerRangeCustomFirstDay",
  components: {
    ADatepickerRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var E={name:`PageDatepickerRangeCustomFirstDay`,components:{ADatepickerRange:m,AlohaExample:f},setup(){let{codeHtml:e}=w(),{codeJs:t}=T();return{codeHtml:e,codeJs:t,model:c(void 0)}}};function D(e,t,n,r,i,o){let c=l(`a-datepicker-range`),f=l(`aloha-example`);return s(),a(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_CUSTOM_FIRST_DAY_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_CUSTOM_FIRST_DAY_DESCRIPTION_`,props:[`v-model`,`label`,`first-day-of-week`]},{default:u(()=>[d(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_PAGE_DATEPICKER_RANGE_CUSTOM_FIRST_DAY_EXAMPLE_`,"first-day-of-week":4},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var O=g(E,[[`render`,D]]);function k(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  :disabled="true"
  label="disabled"
></a-datepicker-range>
<a-datepicker-range
  v-model="model"
  :disabled-from="true"
  class="a_mt_3"
  label="disabled-from"
></a-datepicker-range>
<a-datepicker-range
  v-model="model"
  :disabled-until="true"
  class="a_mt_3"
  label="disabled-until"
></a-datepicker-range>`}}function A(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepickerRange,
} from "aloha-vue";

export default {
  name: "PageDatepickerRangeDisabledVariants",
  components: {
    ADatepickerRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var j={name:`PageDatepickerRangeDisabledVariants`,components:{ADatepickerRange:m,AlohaExample:f},setup(){let{codeHtml:e}=k(),{codeJs:t}=A();return{codeHtml:e,codeJs:t,model:c(void 0)}}};function M(e,t,n,r,i,o){let c=l(`a-datepicker-range`),f=l(`aloha-example`);return s(),a(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_DISABLED_VARIANTS_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_DISABLED_VARIANTS_DESCRIPTION_`,props:[`v-model`,`disabled`,`disabled-from`,`disabled-until`]},{default:u(()=>[d(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,disabled:!0,label:`disabled`},null,8,[`modelValue`]),d(c,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"disabled-from":!0,label:`disabled-from`},null,8,[`modelValue`]),d(c,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,"disabled-until":!0,label:`disabled-until`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var N=g(j,[[`render`,M]]);function P(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  format="DD.MM.YY"
  format-save="YY-MM-DD"
  label="Aloha"
></a-datepicker-range>
<div class="a_mt_3">model: {{ model }}</div>`}}function F(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepickerRange,
} from "aloha-vue";

export default {
  name: "PageDatepickerRangeBasic",
  components: {
    ADatepickerRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var I={name:`PageDatepickerRangeFormatCustomization`,components:{ADatepickerRange:m,AlohaExample:f},setup(){let{codeHtml:e}=P(),{codeJs:t}=F();return{codeHtml:e,codeJs:t,model:c(void 0)}}},L={class:`a_mt_3`};function R(e,t,n,r,c,f){let p=l(`a-datepicker-range`),m=l(`aloha-example`);return s(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_FORMAT_CUSTOMIZATION_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_FORMAT_CUSTOMIZATION_DESCRIPTION_`,props:[`v-model`,`format`,`format-save`]},{default:u(()=>[d(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,format:`DD.MM.YY`,"format-save":`YY-MM-DD`,label:`Aloha`},null,8,[`modelValue`]),o(`div`,L,`model: `+i(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var z=g(I,[[`render`,R]]);function ee(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  label="Aloha"
  help-text="Aloha helpText"
></a-datepicker-range>`}}function B(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepickerRange,
} from "aloha-vue";

export default {
  name: "PageDatepickerRangeHelpText",
  components: {
    ADatepickerRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var V={name:`PageDatepickerRangeHelpText`,components:{ADatepickerRange:m,AlohaExample:f},setup(){let{codeHtml:e}=ee(),{codeJs:t}=B();return{codeHtml:e,codeJs:t,model:c(void 0)}}};function H(e,t,n,r,i,o){let c=l(`a-datepicker-range`),f=l(`aloha-example`);return s(),a(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_HELP_TEXT_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_HELP_TEXT_DESCRIPTION_`,props:[`v-model`,`label`,`help-text`]},{default:u(()=>[d(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`,"help-text":`Aloha helpText`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var U=g(V,[[`render`,H]]);function W(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  label="Date"
  label-description="Aloha"
></a-datepicker-range>`}}function G(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepickerRange,
} from "aloha-vue";
    
export default {
  name: "PageDatepickerRangeLabelDescription",
  components: {
    ADatepickerRange,
  },
  setup() {
    const model = ref([]);
    
    return {
      data,
      model,
    };
  },
};`}}var K={name:`PageDatepickerRangeLabelDescription`,components:{ADatepickerRange:m,AlohaExample:f},setup(){let e=c(void 0),{codeHtml:t}=W(),{codeJs:n}=G();return{codeHtml:t,codeJs:n,model:e}}};function q(e,t,n,r,i,o){let c=l(`a-datepicker-range`),f=l(`aloha-example`);return s(),a(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:u(()=>[d(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Date`,"label-description":`Aloha`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var J=g(K,[[`render`,q]]);function Y(){return{codeHtml:`<a-datepicker-range
  :model-value="model1"
  :readonly="true"
  label="Input 1"
></a-datepicker-range>
<a-datepicker-range
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  label="Input 2"
  readonly-default-until="-"
></a-datepicker-range>
<a-datepicker-range
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Input 3"
  readonly-default-from="-"
></a-datepicker-range>
<a-datepicker-range
  :model-value="model4"
  :readonly="true"
  class="a_mt_3"
  label="Input 4"
></a-datepicker-range>
<a-datepicker-range
  :model-value="model4"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  label="Input 5"
  readonly-default="-"
></a-datepicker-range>`}}function X(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepickerRange,
} from "aloha-vue";

export default {
  name: "PageDatepickerRangeReadonly",
  components: {
    ADatepickerRange,
  },
  setup() {
    const model1 = ref({ from: "2025-03-05", until: "2025-03-12" });
    const model2 = ref({ from: "2025-03-05" });
    const model3 = ref({ until: "2025-03-12" });
    const model4 = ref(undefined);

    return {
      model1,
      model2,
      model3,
      model4,
    };
  },
};`}}var Z={name:`PageDatepickerRangeReadonly`,components:{ADatepickerRange:m,AlohaExample:f},setup(){let{codeHtml:e}=Y(),{codeJs:t}=X();return{codeHtml:e,codeJs:t,model1:c({from:`2025-03-05`,until:`2025-03-12`}),model2:c({from:`2025-03-05`}),model3:c({until:`2025-03-12`}),model4:c(void 0)}}};function Q(e,t,n,r,i,o){let c=l(`a-datepicker-range`),f=l(`aloha-example`);return s(),a(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`,`readonly-default-from`,`readonly-default-until`]},{default:u(()=>[d(c,{"model-value":e.model1,readonly:!0,label:`Input 1`},null,8,[`model-value`]),d(c,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Input 2`,"readonly-default-until":`-`},null,8,[`model-value`]),d(c,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Input 3`,"readonly-default-from":`-`},null,8,[`model-value`]),d(c,{class:`a_mt_3`,"model-value":e.model4,readonly:!0,label:`Input 4`},null,8,[`model-value`]),d(c,{class:`a_mt_3`,"model-value":e.model4,readonly:!0,"help-text":`Aloha`,label:`Input 5`,"readonly-default":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var $=g(Z,[[`render`,Q]]);function te(){let e=r(()=>p({placeholder:`_A_DATEPICKER_RANGE_COMPONENT_NAME_`}));return{pageTitle:r(()=>`ADatepickerRange${e.value?` (${e.value})`:``}`)}}function ne(){return{dataProps:[{name:`id`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_ID_`,type:`[String, Number]`,default:()=>_(`a_ui_`),required:!1},{name:`htmlId`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_HTML_ID_`,type:`String`,default:void 0,required:!1},{name:`idPrefix`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_ID_PREFIX_`,type:`String`,default:void 0,required:!1},{name:`appendToBody`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_APPEND_TO_BODY_`,type:`Boolean`,default:!1,required:!1},{name:`change`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_CHANGE_`,type:`Function`,default:()=>{},required:!1},{name:`clearable`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_CLEARABLE_`,type:`Boolean`,default:!0,required:!1},{name:`disabled`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_DISABLED_`,type:`Boolean`,default:!1,required:!1},{name:`disabledFrom`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_DISABLED_FROM_`,type:`Boolean`,default:!1,required:!1},{name:`disabledUntil`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_DISABLED_UNTIL_`,type:`Boolean`,default:!1,required:!1},{name:`errors`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_ERRORS_`,type:`[String, Array]`,default:void 0,required:!1},{name:`errorsAll`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_ERRORS_ALL_`,type:`Object`,default:()=>({}),required:!1},{name:`extra`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_EXTRA_`,type:`Object`,default:void 0,required:!1},{name:`firstDayOfWeek`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_FIRST_DAY_OF_WEEK_`,type:`Number`,default:1,required:!1},{name:`format`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_FORMAT_`,type:`[String, Object]`,default:`DD.MM.YYYY`,required:!1},{name:`formatSave`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_FORMAT_SAVE_`,type:`String`,default:`YYYY-MM-DD`,required:!1},{name:`helpText`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_HELP_TEXT_`,type:`String`,default:void 0,required:!1},{name:`iconDay`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_ICON_DAY_`,type:`[Number, String]`,default:void 0,required:!1},{name:`inputAttributes`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_ATTRIBUTES_`,type:`Object`,default:()=>({}),required:!1},{name:`inputAttributesFrom`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_ATTRIBUTES_FROM_`,type:`Object`,default:()=>({}),required:!1},{name:`inputAttributesUntil`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_ATTRIBUTES_UNTIL_`,type:`Object`,default:()=>({}),required:!1},{name:`inputClass`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_CLASS_`,type:`[String, Number, Boolean, Array, Object, Date, Function, Symbol]`,default:`a_datepicker__input`,required:!1},{name:`inputName`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_NAME_`,type:`String`,default:`date`,required:!1},{name:`inputWidth`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_WIDTH_`,type:`Number`,default:270,required:!1},{name:`isHide`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_IS_HIDE_`,type:`Boolean`,default:void 0,required:!1},{name:`isRender`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_IS_RENDER_`,type:`Boolean`,default:!0,required:!1},{name:`keyFrom`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_KEY_FROM_`,type:`String`,default:`from`,required:!1},{name:`keyUntil`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_KEY_UNTIL_`,type:`String`,default:`until`,required:!1},{name:`label`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_LABEL_`,type:`[String, Number]`,default:void 0,required:!1},{name:`label-class`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_LABEL_CLASS_`,type:``,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-from`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_LABEL_FROM_`,type:String,default:`_A_DATEPICKER_RANGE_FROM_`,required:!1},{name:`label-until`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_LABEL_UNTIL_`,type:String,default:`_A_DATEPICKER_RANGE_UNTIL_`,required:!1},{name:`lang`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_LANG_`,type:`String`,default:`de`,required:!1},{name:`modelUndefined`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_MODEL_UNDEFINED_`,type:``,default:void 0,required:!1},{name:`modelValue`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_MODEL_VALUE_`,type:`Object`,default:()=>({}),required:!1},{name:`options`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_OPTIONS_`,type:`Object`,default:()=>({}),required:!1},{name:`placeholderFrom`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_PLACEHOLDER_FROM_`,type:`[String, Number]`,default:void 0,required:!1},{name:`placeholderUntil`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_PLACEHOLDER_UNTIL_`,type:`[String, Number]`,default:void 0,required:!1},{name:`placement`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_PLACEMENT_`,type:`String`,default:`bottom-start`,required:!1},{name:`popupStyle`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_POPUP_STYLE_`,type:`Object`,default:()=>({}),required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`required`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_REQUIRED_`,type:`Boolean`,default:!1,required:!1},{name:`shortcuts`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_SHORTSCUTS_`,type:`[Boolean, Array]`,default:void 0,required:!1},{name:`type`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_TYPE_`,type:`String`,default:`dateRange`,required:!1}]}}function re(){return{dataTranslate:[`_A_DATEPICKER_RANGE_FROM_`,`_A_DATEPICKER_RANGE_UNTIL_`]}}var ie={name:`PageDatepickerRange`,components:{AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:h,PageDatepickerRangeBasic:C,PageDatepickerRangeCustomFirstDay:O,PageDatepickerRangeDisabledVariants:N,PageDatepickerRangeFormatCustomization:z,PageDatepickerRangeHelpText:U,PageDatepickerRangeLabelDescription:J,PageDatepickerRangeReadonly:$},setup(){let{pageTitle:e}=te(),{dataProps:t}=ne(),{dataTranslate:n}=re();return{dataProps:t,dataTranslate:n,pageTitle:e}}};function ae(e,t,n,r,i,o){let c=l(`a-translation`),f=l(`page-datepicker-range-basic`),p=l(`page-datepicker-range-custom-first-day`),m=l(`page-datepicker-range-disabled-variants`),h=l(`page-datepicker-range-format-customization`),g=l(`page-datepicker-range-help-text`),_=l(`page-datepicker-range-label-description`),v=l(`page-datepicker-range-readonly`),y=l(`aloha-table-props`),b=l(`aloha-table-translate`),x=l(`aloha-table-css-vars`),S=l(`aloha-page`);return s(),a(S,{"page-title":e.pageTitle},{body:u(()=>[d(c,{tag:`p`,html:`_A_DATEPICKER_RANGE_DESCRIPTION_`}),d(f),d(p),d(m),d(h),d(g),d(_),d(v),d(y,{data:e.dataProps},null,8,[`data`]),d(b,{data:e.dataTranslate},null,8,[`data`]),d(x,{files:`components/ui/ADatepickerRange`})]),_:1},8,[`page-title`])}var oe=g(ie,[[`render`,ae]]);export{oe as default};