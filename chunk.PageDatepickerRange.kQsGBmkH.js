import{t as e}from"./chunk.AlohaPage.B0Y4Ylj0.js";import{t}from"./chunk.AlohaTableProps.Bc1XzSIp.js";import{t as n}from"./chunk.AlohaTableTranslate.DY_aX_us.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.UQZf2L2d.js";import{Jt as i,Xt as a,Yt as o,_n as s,jn as c,pn as l,tn as u,wn as d,xn as f}from"./chunk.vendor.DfDYYihs.js";import{t as p}from"./chunk.AlohaExample.CgeyHRVA.js";import{q as m}from"./chunk.AFieldset.sUjnRhFC.js";import{t as h}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as g,t as _}from"./chunk.ATranslation.D4jANxcB.js";import{n as v}from"./chunk.vendor-lodash.6GKqynKW.js";function y(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  label="Aloha"
></a-datepicker-range>
<div class="a_mt_3">model: {{ model }}</div>`}}function b(){return{codeJs:`import {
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
};`}}var x={name:`PageDatepickerRangeBasic`,components:{ADatepickerRange:m,AlohaExample:p},setup(){let{codeHtml:e}=y(),{codeJs:t}=b();return{codeHtml:e,codeJs:t,model:d(void 0)}}},S={class:`a_mt_3`};function C(e,t,n,r,i,d){let p=s(`a-datepicker-range`),m=s(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_BASIC_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_BASIC_DESCRIPTION_`,props:[`v-model`,`label`]},{default:f(()=>[u(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`},null,8,[`modelValue`]),o(`div`,S,`model: `+c(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var w=h(x,[[`render`,C]]);function T(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  label="_PAGE_DATEPICKER_RANGE_CUSTOM_FIRST_DAY_EXAMPLE_"
  :first-day-of-week="4"
></a-datepicker-range>`}}function E(){return{codeJs:`import {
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
};`}}var D={name:`PageDatepickerRangeCustomFirstDay`,components:{ADatepickerRange:m,AlohaExample:p},setup(){let{codeHtml:e}=T(),{codeJs:t}=E();return{codeHtml:e,codeJs:t,model:d(void 0)}}};function O(e,t,n,r,i,o){let c=s(`a-datepicker-range`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_CUSTOM_FIRST_DAY_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_CUSTOM_FIRST_DAY_DESCRIPTION_`,props:[`v-model`,`label`,`first-day-of-week`]},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_PAGE_DATEPICKER_RANGE_CUSTOM_FIRST_DAY_EXAMPLE_`,"first-day-of-week":4},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var k=h(D,[[`render`,O]]);function A(){return{codeHtml:`<a-datepicker-range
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
></a-datepicker-range>`}}function j(){return{codeJs:`import {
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
};`}}var M={name:`PageDatepickerRangeDisabledVariants`,components:{ADatepickerRange:m,AlohaExample:p},setup(){let{codeHtml:e}=A(),{codeJs:t}=j();return{codeHtml:e,codeJs:t,model:d(void 0)}}};function N(e,t,n,r,i,o){let c=s(`a-datepicker-range`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_DISABLED_VARIANTS_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_DISABLED_VARIANTS_DESCRIPTION_`,props:[`v-model`,`disabled`,`disabled-from`,`disabled-until`]},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,disabled:!0,label:`disabled`},null,8,[`modelValue`]),u(c,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"disabled-from":!0,label:`disabled-from`},null,8,[`modelValue`]),u(c,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,"disabled-until":!0,label:`disabled-until`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var P=h(M,[[`render`,N]]);function F(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  format="DD.MM.YY"
  format-save="YY-MM-DD"
  label="Aloha"
></a-datepicker-range>
<div class="a_mt_3">model: {{ model }}</div>`}}function I(){return{codeJs:`import {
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
};`}}var L={name:`PageDatepickerRangeFormatCustomization`,components:{ADatepickerRange:m,AlohaExample:p},setup(){let{codeHtml:e}=F(),{codeJs:t}=I();return{codeHtml:e,codeJs:t,model:d(void 0)}}},R={class:`a_mt_3`};function z(e,t,n,r,i,d){let p=s(`a-datepicker-range`),m=s(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_FORMAT_CUSTOMIZATION_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_FORMAT_CUSTOMIZATION_DESCRIPTION_`,props:[`v-model`,`format`,`format-save`]},{default:f(()=>[u(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,format:`DD.MM.YY`,"format-save":`YY-MM-DD`,label:`Aloha`},null,8,[`modelValue`]),o(`div`,R,`model: `+c(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var ee=h(L,[[`render`,z]]);function B(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  label="Aloha"
  help-text="Aloha helpText"
></a-datepicker-range>`}}function V(){return{codeJs:`import {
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
};`}}var H={name:`PageDatepickerRangeHelpText`,components:{ADatepickerRange:m,AlohaExample:p},setup(){let{codeHtml:e}=B(),{codeJs:t}=V();return{codeHtml:e,codeJs:t,model:d(void 0)}}};function U(e,t,n,r,i,o){let c=s(`a-datepicker-range`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_HELP_TEXT_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_HELP_TEXT_DESCRIPTION_`,props:[`v-model`,`label`,`help-text`]},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`,"help-text":`Aloha helpText`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var W=h(H,[[`render`,U]]);function G(){return{codeHtml:`<a-datepicker-range
  v-model="model"
  label="Date"
  label-description="Aloha"
></a-datepicker-range>`}}function K(){return{codeJs:`import {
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
};`}}var q={name:`PageDatepickerRangeLabelDescription`,components:{ADatepickerRange:m,AlohaExample:p},setup(){let e=d(void 0),{codeHtml:t}=G(),{codeJs:n}=K();return{codeHtml:t,codeJs:n,model:e}}};function J(e,t,n,r,i,o){let c=s(`a-datepicker-range`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:f(()=>[u(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Date`,"label-description":`Aloha`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var Y=h(q,[[`render`,J]]);function X(){return{codeHtml:`<a-datepicker-range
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
></a-datepicker-range>`}}function Z(){return{codeJs:`import {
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
};`}}var Q={name:`PageDatepickerRangeReadonly`,components:{ADatepickerRange:m,AlohaExample:p},setup(){let{codeHtml:e}=X(),{codeJs:t}=Z();return{codeHtml:e,codeJs:t,model1:d({from:`2025-03-05`,until:`2025-03-12`}),model2:d({from:`2025-03-05`}),model3:d({until:`2025-03-12`}),model4:d(void 0)}}};function $(e,t,n,r,i,o){let c=s(`a-datepicker-range`),d=s(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`,`readonly-default-from`,`readonly-default-until`]},{default:f(()=>[u(c,{"model-value":e.model1,readonly:!0,label:`Input 1`},null,8,[`model-value`]),u(c,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Input 2`,"readonly-default-until":`-`},null,8,[`model-value`]),u(c,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Input 3`,"readonly-default-from":`-`},null,8,[`model-value`]),u(c,{class:`a_mt_3`,"model-value":e.model4,readonly:!0,label:`Input 4`},null,8,[`model-value`]),u(c,{class:`a_mt_3`,"model-value":e.model4,readonly:!0,"help-text":`Aloha`,label:`Input 5`,"readonly-default":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var te=h(Q,[[`render`,$]]);function ne(){let e=i(()=>g({placeholder:`_A_DATEPICKER_RANGE_COMPONENT_NAME_`}));return{pageTitle:i(()=>`ADatepickerRange${e.value?` (${e.value})`:``}`)}}function re(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`id`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_ID_`,type:`[String, Number]`,default:()=>v(`a_ui_`),required:!1},{name:`htmlId`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_HTML_ID_`,type:`String`,default:void 0,required:!1},{name:`idPrefix`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_ID_PREFIX_`,type:`String`,default:void 0,required:!1},{name:`appendToBody`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_APPEND_TO_BODY_`,type:`Boolean`,default:!1,required:!1},{name:`change`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_CHANGE_`,type:`Function`,default:()=>{},required:!1},{name:`clearable`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_CLEARABLE_`,type:`Boolean`,default:!0,required:!1},{name:`disabled`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_DISABLED_`,type:`Boolean`,default:!1,required:!1},{name:`disabledFrom`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_DISABLED_FROM_`,type:`Boolean`,default:!1,required:!1},{name:`disabledUntil`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_DISABLED_UNTIL_`,type:`Boolean`,default:!1,required:!1},{name:`errors`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_ERRORS_`,type:`[String, Array]`,default:void 0,required:!1},{name:`errorsAll`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_ERRORS_ALL_`,type:`Object`,default:()=>({}),required:!1},{name:`extra`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_EXTRA_`,type:`Object`,default:void 0,required:!1},{name:`firstDayOfWeek`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_FIRST_DAY_OF_WEEK_`,type:`Number`,default:1,required:!1},{name:`format`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_FORMAT_`,type:`[String, Object]`,default:`DD.MM.YYYY`,required:!1},{name:`formatSave`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_FORMAT_SAVE_`,type:`String`,default:`YYYY-MM-DD`,required:!1},{name:`helpText`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_HELP_TEXT_`,type:`String`,default:void 0,required:!1},{name:`iconDay`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_ICON_DAY_`,type:`[Number, String]`,default:void 0,required:!1},{name:`inputAttributes`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_ATTRIBUTES_`,type:`Object`,default:()=>({}),required:!1},{name:`inputAttributesFrom`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_ATTRIBUTES_FROM_`,type:`Object`,default:()=>({}),required:!1},{name:`inputAttributesUntil`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_ATTRIBUTES_UNTIL_`,type:`Object`,default:()=>({}),required:!1},{name:`inputClass`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_CLASS_`,type:`[String, Number, Boolean, Array, Object, Date, Function, Symbol]`,default:`a_datepicker__input`,required:!1},{name:`inputName`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_NAME_`,type:`String`,default:`date`,required:!1},{name:`inputWidth`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_INPUT_WIDTH_`,type:`Number`,default:270,required:!1},{name:`isHide`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_IS_HIDE_`,type:`Boolean`,default:void 0,required:!1},{name:`isRender`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_IS_RENDER_`,type:`Boolean`,default:!0,required:!1},{name:`keyFrom`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_KEY_FROM_`,type:`String`,default:`from`,required:!1},{name:`keyUntil`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_KEY_UNTIL_`,type:`String`,default:`until`,required:!1},{name:`label`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_LABEL_`,type:`[String, Number]`,default:void 0,required:!1},{name:`label-class`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_LABEL_CLASS_`,type:``,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-from`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_LABEL_FROM_`,type:String,default:`_A_DATEPICKER_RANGE_FROM_`,required:!1},{name:`label-until`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_LABEL_UNTIL_`,type:String,default:`_A_DATEPICKER_RANGE_UNTIL_`,required:!1},{name:`lang`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_LANG_`,type:`String`,default:`de`,required:!1},{name:`modelUndefined`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_MODEL_UNDEFINED_`,type:``,default:void 0,required:!1},{name:`modelValue`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_MODEL_VALUE_`,type:`Object`,default:()=>({}),required:!1},{name:`options`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_OPTIONS_`,type:`Object`,default:()=>({}),required:!1},{name:`placeholderFrom`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_PLACEHOLDER_FROM_`,type:`[String, Number]`,default:void 0,required:!1},{name:`placeholderUntil`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_PLACEHOLDER_UNTIL_`,type:`[String, Number]`,default:void 0,required:!1},{name:`placement`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_PLACEMENT_`,type:`String`,default:`bottom-start`,required:!1},{name:`popupStyle`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_POPUP_STYLE_`,type:`Object`,default:()=>({}),required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`required`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_REQUIRED_`,type:`Boolean`,default:!1,required:!1},{name:`shortcuts`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_SHORTSCUTS_`,type:`[Boolean, Array]`,default:void 0,required:!1},{name:`type`,description:`_A_DATEPICKER_RANGE_DESCRIPTION_PROP_TYPE_`,type:`String`,default:`dateRange`,required:!1}]}}function ie(){return{dataTranslate:[`_A_DATEPICKER_RANGE_FROM_`,`_A_DATEPICKER_RANGE_UNTIL_`]}}var ae={name:`PageDatepickerRange`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:_,PageDatepickerRangeBasic:w,PageDatepickerRangeCustomFirstDay:k,PageDatepickerRangeDisabledVariants:P,PageDatepickerRangeFormatCustomization:ee,PageDatepickerRangeHelpText:W,PageDatepickerRangeLabelDescription:Y,PageDatepickerRangeReadonly:te},setup(){let{pageTitle:e}=ne(),{dataProps:t}=re(),{dataTranslate:n}=ie();return{dataProps:t,dataTranslate:n,pageTitle:e}}};function oe(e,t,n,r,i,o){let c=s(`a-translation`),d=s(`page-datepicker-range-basic`),p=s(`page-datepicker-range-custom-first-day`),m=s(`page-datepicker-range-disabled-variants`),h=s(`page-datepicker-range-format-customization`),g=s(`page-datepicker-range-help-text`),_=s(`page-datepicker-range-label-description`),v=s(`page-datepicker-range-readonly`),y=s(`aloha-translation-visibility-example`),b=s(`aloha-table-props`),x=s(`aloha-table-translate`),S=s(`aloha-table-css-vars`),C=s(`aloha-page`);return l(),a(C,{"page-title":e.pageTitle},{body:f(()=>[u(c,{tag:`p`,html:`_A_DATEPICKER_RANGE_DESCRIPTION_`}),u(d),u(p),u(m),u(h),u(g),u(_),u(v),u(y,{"component-name":`ADatepickerRange`,"is-field":!0}),u(b,{data:e.dataProps},null,8,[`data`]),u(x,{data:e.dataTranslate},null,8,[`data`]),u(S,{files:`components/ui/ADatepickerRange`})]),_:1},8,[`page-title`])}var se=h(ae,[[`render`,oe]]);export{se as default};