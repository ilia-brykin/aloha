import{t as e}from"./chunk.AlohaPage.Chattoqi.js";import{t}from"./chunk.AlohaTableProps.CdnWMtD0.js";import{t as n}from"./chunk.AlohaTableTranslate.CKw5KMGK.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.BV3KGEmY.js";import{Ht as i,Jt as a,Ut as o,Vt as s,_n as c,mn as l,on as u,un as d,wn as f}from"./chunk.vendor.DbolJ89Z.js";import{t as p}from"./chunk.AlohaExample.BajwyNq-.js";import{j as m}from"./chunk.AFieldset.Da4mlhA5.js";import{t as h}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as g,t as _}from"./chunk.ATranslation.CNjMTgJ7.js";function v(){return{codeHtml:`<a-input-number-range
  v-model="model"
  label="Aloha"
></a-input-number-range>
<div class="a_mt_3">model: {{ model }}</div>`}}function y(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputNumberRange,
} from "aloha-vue";
    
export default {
  name: "PageInputNumberRangeBasic",
  components: {
    AInputNumberRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var b={name:`PageInputNumberRangeBasic`,components:{AlohaExample:p,AInputNumberRange:m},setup(){let{codeHtml:e}=v(),{codeJs:t}=y();return{codeHtml:e,codeJs:t,model:c(void 0)}}},x={class:`a_columns a_columns_count_12`},S={class:`a_column a_column_6 a_columns_count_12_touch`},ee={class:`a_mt_3`};function C(e,t,n,r,s,c){let p=d(`a-input-number-range`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`v-model`,`label`]},{default:l(()=>[i(`div`,x,[i(`div`,S,[a(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`},null,8,[`modelValue`]),i(`div`,ee,`model: `+f(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var w=h(b,[[`render`,C]]);function T(){return{codeHtml:`<a-input-number-range
  v-model="model"
  label="Input"
  label-description="Aloha"
></a-input-number-range>
<div class="a_mt_3">model: {{ model }}</div>`}}function E(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputNumberRange,
} from "aloha-vue";
    
export default {
  name: "PageInputNumberRangeLabelDescription",
  components: {
    AInputNumberRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      model,
    };
  },
};`}}var D={name:`PageInputNumberRangeLabelDescription`,components:{AlohaExample:p,AInputNumberRange:m},setup(){let{codeHtml:e}=T(),{codeJs:t}=E();return{codeHtml:e,codeJs:t,model:c(void 0)}}},O={class:`a_mt_3`};function k(e,t,n,r,s,c){let p=d(`a-input-number-range`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:l(()=>[a(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Input`,"label-description":`Aloha`},null,8,[`modelValue`]),i(`div`,O,`model: `+f(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var A=h(D,[[`render`,k]]);function j(){return{codeHtml:`<a-input-number-range
  v-model="model"
  label="Aloha"
  placeholder-max="Max"
  placeholder-min="Min"
  type="integerRange"
></a-input-number-range>
<div class="a_mt_3">model: {{ model }}</div>`}}function M(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputNumberRange,
} from "aloha-vue";
    
export default {
  name: "PageInputNumberRangePlaceholder",
  components: {
    AInputNumberRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var N={name:`PageInputNumberRangePlaceholder`,components:{AlohaExample:p,AInputNumberRange:m},setup(){let{codeHtml:e}=j(),{codeJs:t}=M();return{codeHtml:e,codeJs:t,model:c(void 0)}}},P={class:`a_columns a_columns_count_12`},F={class:`a_column a_column_6 a_columns_count_12_touch`},I={class:`a_mt_3`};function L(e,t,n,r,s,c){let p=d(`a-input-number-range`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_NUMBER_RANGE_GROUP_PLACEHOLDER_HEADER_`,description:`_A_INPUT_NUMBER_RANGE_GROUP_PLACEHOLDER_DESCRIPTION_`,props:[`placeholder-max`,`placeholder-min`]},{default:l(()=>[i(`div`,P,[i(`div`,F,[a(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`,"placeholder-max":`Max`,"placeholder-min":`Min`,type:`integerRange`},null,8,[`modelValue`]),i(`div`,I,`model: `+f(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var R=h(N,[[`render`,L]]);function z(){return{codeHtml:`<a-input-number-range
  :model-value="model1"
  :readonly="true"
  label="Input 1"
></a-input-number-range>
<a-input-number-range
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  label="Input 2"
></a-input-number-range>
<a-input-number-range
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Input 3"
></a-input-number-range>
<a-input-number-range
  :model-value="model4"
  :readonly="true"
  class="a_mt_3"
  label="Input 4"
></a-input-number-range>
<a-input-number-range
  :model-value="model4"
  :readonly="true"
  class="a_mt_3"
  label="Input 5"
  readonly-default="-"
></a-input-number-range>
<a-input-number-range
  :model-value="model4"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  label="Input 6"
  readonly-default-max="-"
  readonly-default-min="----"
></a-input-number-range>`}}function B(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputNumberRange,
} from "aloha-vue";
    
export default {
  name: "PageInputNumberRangeReadonly",
  components: {
    AInputNumberRange,
  },
  setup() {
    const model1 = ref({ min: 3, max: 43 });
    const model2 = ref({ min: 3 });
    const model3 = ref({ max: 3 });
    const model4 = ref(undefined);

    return {
      data,
      model1,
      model2,
      model3,
      model4,
    };
  },
};`}}var V={name:`PageInputNumberRangeReadonly`,components:{AlohaExample:p,AInputNumberRange:m},setup(){let{codeHtml:e}=z(),{codeJs:t}=B();return{codeHtml:e,codeJs:t,model1:c({min:3,max:43}),model2:c({min:3}),model3:c({max:3}),model4:c(void 0)}}};function H(e,t,n,r,i,s){let c=d(`a-input-number-range`),f=d(`aloha-example`);return u(),o(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`,`readonly-default-max`,`readonly-default-min`]},{default:l(()=>[a(c,{"model-value":e.model1,readonly:!0,label:`Input 1`},null,8,[`model-value`]),a(c,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Input 2`},null,8,[`model-value`]),a(c,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Input 3`},null,8,[`model-value`]),a(c,{class:`a_mt_3`,"model-value":e.model4,readonly:!0,label:`Input 4`},null,8,[`model-value`]),a(c,{class:`a_mt_3`,"model-value":e.model4,readonly:!0,label:`Input 5`,"readonly-default":`-`},null,8,[`model-value`]),a(c,{class:`a_mt_3`,"model-value":e.model4,readonly:!0,"help-text":`Aloha`,label:`Input 6`,"readonly-default-max":`-`,"readonly-default-min":`----`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var U=h(V,[[`render`,H]]);function W(){return{codeHtml:`<a-input-number-range
  v-model="model"
  label="Aloha"
  type="integerRange"
></a-input-number-range>
<div class="a_mt_3">model: {{ model }}</div>`}}function G(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputNumberRange,
} from "aloha-vue";
    
export default {
  name: "PageInputNumberRangeTypeInteger",
  components: {
    AInputNumberRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var K={name:`PageInputNumberRangeTypeInteger`,components:{AlohaExample:p,AInputNumberRange:m},setup(){let{codeHtml:e}=W(),{codeJs:t}=G();return{codeHtml:e,codeJs:t,model:c(void 0)}}},te={class:`a_columns a_columns_count_12`},q={class:`a_column a_column_6 a_columns_count_12_touch`},J={class:`a_mt_3`};function Y(e,t,n,r,s,c){let p=d(`a-input-number-range`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_NUMBER_RANGE_GROUP_TYPE_INTEGER_HEADER_`,description:`_A_INPUT_NUMBER_RANGE_GROUP_TYPE_INTEGER_DESCRIPTION_`,props:`type='integerRange'`},{default:l(()=>[i(`div`,te,[i(`div`,q,[a(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`,type:`integerRange`},null,8,[`modelValue`]),i(`div`,J,`model: `+f(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var X=h(K,[[`render`,Y]]);function Z(){return{codeHtml:`<a-input-number-range
  v-model="model"
  label="Aloha"
  type="integerNonNegativeRange"
></a-input-number-range>
<div class="a_mt_3">model: {{ model }}</div>`}}function Q(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputNumberRange,
} from "aloha-vue";
    
export default {
  name: "PageInputNumberRangeTypeIntegerNonNegative",
  components: {
    AInputNumberRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var ne={name:`PageInputNumberRangeTypeIntegerNonNegative`,components:{AlohaExample:p,AInputNumberRange:m},setup(){let{codeHtml:e}=Z(),{codeJs:t}=Q();return{codeHtml:e,codeJs:t,model:c(void 0)}}},re={class:`a_columns a_columns_count_12`},ie={class:`a_column a_column_6 a_columns_count_12_touch`},ae={class:`a_mt_3`};function oe(e,t,n,r,s,c){let p=d(`a-input-number-range`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_NUMBER_RANGE_GROUP_TYPE_INTEGER_NON_NEGATIVE_HEADER_`,description:`_A_INPUT_NUMBER_RANGE_GROUP_TYPE_INTEGER_NON_NEGATIVE_DESCRIPTION_`,props:`type='integerNonNegativeRange'`},{default:l(()=>[i(`div`,re,[i(`div`,ie,[a(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`,type:`integerNonNegativeRange`},null,8,[`modelValue`]),i(`div`,ae,`model: `+f(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var se=h(ne,[[`render`,oe]]);function ce(){return{codeHtml:`<a-input-number-range
  v-model="model"
  label="Aloha"
  type="integerPositiveRange"
></a-input-number-range>
<div class="a_mt_3">model: {{ model }}</div>`}}function le(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputNumberRange,
} from "aloha-vue";
    
export default {
  name: "PageInputNumberRangeTypeIntegerPositive",
  components: {
    AInputNumberRange,
  },
  setup() {
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var ue={name:`PageInputNumberRangeTypeIntegerPositive`,components:{AlohaExample:p,AInputNumberRange:m},setup(){let{codeHtml:e}=ce(),{codeJs:t}=le();return{codeHtml:e,codeJs:t,model:c(void 0)}}},de={class:`a_columns a_columns_count_12`},fe={class:`a_column a_column_6 a_columns_count_12_touch`},pe={class:`a_mt_3`};function $(e,t,n,r,s,c){let p=d(`a-input-number-range`),m=d(`aloha-example`);return u(),o(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_NUMBER_RANGE_GROUP_TYPE_INTEGER_POSITIVE_HEADER_`,description:`_A_INPUT_NUMBER_RANGE_GROUP_TYPE_INTEGER_POSITIVE_DESCRIPTION_`,props:`type='integerPositiveRange'`},{default:l(()=>[i(`div`,de,[i(`div`,fe,[a(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Aloha`,type:`integerPositiveRange`},null,8,[`modelValue`]),i(`div`,pe,`model: `+f(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var me=h(ue,[[`render`,$]]);function he(){return{dataEvents:[{name:`close`,description:`_A_ALERT_EVENTS_CLOSE_DESCRIPTION_`,type:`Function`}]}}function ge(){return{dataExposes:[{name:`close`,description:`_A_ALERT_EXPOSES_CLOSE_DESCRIPTION_`,type:`Function`},{name:`isHidden`,description:`_A_ALERT_EXPOSES_IS_HIDDEN_DESCRIPTION_`,type:`Boolean`}]}}function _e(){let e=s(()=>g({placeholder:`_A_INPUT_NUMBER_RANGE_COMPONENT_NAME_`}));return{pageTitle:s(()=>`AInputNumberRange${e.value?` (${e.value})`:``}`)}}function ve(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`alert-class`,description:`_A_ALERT_PROPS_ALERT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`alert-content-class`,description:`_A_ALERT_PROPS_ALERT_CONTENT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`btn-close-attributes`,description:`_A_ALERT_PROPS_BTN_CLOSE_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`closable`,description:`_A_ALERT_PROPS_CLOSABLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`show-icon`,description:`_A_ALERT_PROPS_SHOW_ICON_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`html`,description:`_A_ALERT_PROPS_HTML_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon`,description:`_A_ALERT_PROPS_ICON_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon-class`,description:`_A_ALERT_PROPS_ICON_CLASS_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`is-visible`,description:`_A_ALERT_PROPS_IS_VISIBLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`removeAlertOnClose`,description:`_A_ALERT_PROPS_REMOVE_ALERT_ON_CLOSE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`safe-html`,description:`_A_ALERT_PROPS_SAFE_HTML_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text`,description:`_A_ALERT_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text-close`,description:`_A_ALERT_PROPS_TEXT_CLOSE_DESCRIPTION_`,type:`String`,default:`_A_ALERT_CLOSE_`,required:!1},{name:`type`,description:`_A_ALERT_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`danger`,required:!1}]}}function ye(){return{dataSlots:[{name:`default`,description:`_A_ALERT_SLOTS_DEFAULT_DESCRIPTION_`}]}}function be(){return{dataTranslate:[`_A_INPUT_NUMBER_RANGE_LABEL_MIN_`,`_A_INPUT_NUMBER_RANGE_LABEL_MAX_`]}}var xe={name:`PageInputNumberRange`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:_,PageInputNumberRangeBasic:w,PageInputNumberRangeLabelDescription:A,PageInputNumberRangePlaceholder:R,PageInputNumberRangeReadonly:U,PageInputNumberRangeTypeInteger:X,PageInputNumberRangeTypeIntegerNonNegative:se,PageInputNumberRangeTypeIntegerPositive:me},setup(){let{pageTitle:e}=_e(),{dataProps:t}=ve(),{dataSlots:n}=ye(),{dataEvents:r}=he(),{dataExposes:i}=ge(),{dataTranslate:a}=be();return{dataEvents:r,dataExposes:i,dataProps:t,dataSlots:n,dataTranslate:a,pageTitle:e}},data(){return{model:void 0,modelArr:void 0,modelArr2:void 0,data:[{label:`Aloha 1`,id:`aloha_1`,group:`group 1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`,group:`group 1`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`,group:`group 2`},{label:`AlohaAlohaAlohaAlohaAlohaAlohaAl ohaAlohaAlohaAlohaAlohaAloha AlohaAlohaAlohaAlohaAlohaAlohaAloha 6`,id:`aloha_6`,group:`group 2`},{label:`AlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAloha 7`,id:`aloha_7`,group:`group 2`},{label:`AlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAloha 8`,id:`aloha_8`}]}},methods:{getLabel({item:e}){return`callback: ${e.label}`}}};function Se(e,t,n,r,i,s){let c=d(`a-translation`),f=d(`aloha-translation-visibility-example`),p=d(`page-input-number-range-basic`),m=d(`page-input-number-range-label-description`),h=d(`page-input-number-range-type-integer`),g=d(`page-input-number-range-type-integer-non-negative`),_=d(`page-input-number-range-type-integer-positive`),v=d(`page-input-number-range-placeholder`),y=d(`page-input-number-range-readonly`),b=d(`aloha-table-translate`),x=d(`aloha-table-css-vars`),S=d(`aloha-page`);return u(),o(S,{"page-title":e.pageTitle},{body:l(()=>[a(c,{tag:`p`,html:`_A_INPUT_NUMBER_RANGE_COMPONENT_DESCRIPTION_`}),a(f,{"component-name":`AInputNumberRange`,"is-field":!0}),a(p),a(m),a(h),a(g),a(_),a(v),a(y),a(b,{data:e.dataTranslate},null,8,[`data`]),a(x,{files:`components/ui/AInputNumberRange`})]),_:1},8,[`page-title`])}var Ce=h(xe,[[`render`,Se]]);export{Ce as default};