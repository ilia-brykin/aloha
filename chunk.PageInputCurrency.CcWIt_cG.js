import{t as e}from"./chunk.AlohaPage.BGWezFMB.js";import{t}from"./chunk.AlohaTableProps.rpn0AEcI.js";import{t as n}from"./chunk.AlohaTableTranslate.Cw7BQ6J4.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.dxpLffnM.js";import{Jt as i,Kt as ee,Qt as a,Xt as o,Yt as s,_n as c,hn as l,jn as u,pn as d,tn as f,wn as p,xn as m}from"./chunk.vendor.DfDYYihs.js";import{t as h}from"./chunk.AlohaExample.CgeyHRVA.js";import{L as g}from"./chunk.AFieldset.sUjnRhFC.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as v,t as y}from"./chunk.ATranslation.D4jANxcB.js";function b(){return{codeHtml:`<a-input-currency
  v-model="model"
  label="Input"
></a-input-currency>
<div>model: {{ model }}</div>`}}function x(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyBasic",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var S={name:`PageInputCurrencyBasic`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=b(),{codeJs:n}=x();return{codeHtml:t,codeJs:n,model:e}}};function C(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Input`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var w=_(S,[[`render`,C]]);function T(){return{codeHtml:`<a-input-currency
  :change="changeModel"
  :model-value="model"
  label="Input"
></a-input-currency>
<div>model: {{ model }}</div>`}}function E(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyChange",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    const changeModel = ({ model: _model, id, props }) => {
      model.value = _model;
      console.log(id, props);
    };
    
    return {
      changeModel,
      model,
    };
  },
};`}}var D={name:`PageInputCurrencyChange`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),t=({model:t,id:n,props:r})=>{e.value=t,console.log(n,r)},{codeHtml:n}=T(),{codeJs:r}=E();return{changeModel:t,codeHtml:n,codeJs:r,model:e}}};function O(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_CHANGE_HEADER_`,description:`_A_UI_GROUP_CHANGE_DESCRIPTION_`,props:[`change`,`model-value`]},{default:m(()=>[f(a,{change:e.changeModel,"model-value":e.model,label:`Input`},null,8,[`change`,`model-value`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var k=_(D,[[`render`,O]]);function A(){return{codeHtml:`<a-input-currency
  v-model="model"
  controls-type="none"
  label="Input"
></a-input-currency>
<a-input-currency
  v-model="model"
  class="a_mt_3"
  controls-type="plus-minus"
  label="Input"
></a-input-currency>
<div>model: {{ model }}</div>`}}function j(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyControlsType",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var te={name:`PageInputCurrencyControlsType`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=A(),{codeJs:n}=j();return{codeHtml:t,codeJs:n,model:e}}};function M(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_CURRENCY_GROUP_CONTROLS_TYPE_HEADER_`,description:`_A_INPUT_CURRENCY_GROUP_CONTROLS_TYPE_DESCRIPTION_`,props:[`controls-type`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"controls-type":`none`,label:`Input`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"controls-type":`plus-minus`,label:`Input`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var N=_(te,[[`render`,M]]);function P(){return{codeHtml:`<a-input-currency
  v-model="model"
  decimal-divider=","
  thousand-divider="."
  label="Input"
></a-input-currency>
<a-input-currency
  v-model="model"
  class="a_mt_3"
  decimal-divider="."
  thousand-divider=","
  label="Input"
></a-input-currency>
<div>model: {{ model }}</div>`}}function F(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyDecimalDivider",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var I={name:`PageInputCurrencyDecimalDivider`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=P(),{codeJs:n}=F();return{codeHtml:t,codeJs:n,model:e}}};function L(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_CURRENCY_GROUP_DECIMAL_DIVIDER_HEADER_`,description:`_A_INPUT_CURRENCY_GROUP_DECIMAL_DIVIDER_DESCRIPTION_`,props:[`decimal-divider`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"decimal-divider":`,`,"thousand-divider":`.`,label:`Input`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"decimal-divider":`.`,"thousand-divider":`,`,label:`Input`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var R=_(I,[[`render`,L]]);function z(){return{codeHtml:`<a-input-currency
  v-model="model"
  :decimal-part-length="0"
  label="decimal-part-length 0"
></a-input-currency>
<a-input-currency
  v-model="model"
  :decimal-part-length="1"
  class="a_mt_3"
  label="decimal-part-length 1"
></a-input-currency>
<a-input-currency
  v-model="model"
  :decimal-part-length="2"
  class="a_mt_3"
  label="decimal-part-length 2"
></a-input-currency>
<a-input-currency
  v-model="model"
  :decimal-part-length="4"
  class="a_mt_3"
  label="decimal-part-length 4"
></a-input-currency>
<div>model: {{ model }}</div>`}}function B(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyDecimalPartLength",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var V={name:`PageInputCurrencyDecimalPartLength`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=z(),{codeJs:n}=B();return{codeHtml:t,codeJs:n,model:e}}};function H(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_CURRENCY_GROUP_DECIMAL_PART_LENGTH_HEADER_`,description:`_A_INPUT_CURRENCY_GROUP_DECIMAL_PART_LENGTH_DESCRIPTION_`,props:[`decimal-part-length`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"decimal-part-length":0,label:`decimal-part-length 0`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"decimal-part-length":1,label:`decimal-part-length 1`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,"decimal-part-length":2,label:`decimal-part-length 2`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[3]||=t=>e.model=t,"decimal-part-length":4,label:`decimal-part-length 4`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var U=_(V,[[`render`,H]]);function W(){return{codeHtml:`<a-input-currency
  v-model="model"
  :error-icon="errorIcon"
  errors="Aloha"
  label="Input currency"
></a-input-currency>`}}function G(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputCurrency,
} from "aloha-vue";

export default {
  name: "PageInputCurrencyErrorIcon",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(245);
    const errorIcon = "<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"16\\" height=\\"16\\" fill=\\"currentColor\\" viewBox=\\"0 0 16 16\\"><path d=\\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2\\"/></svg>";

    return {
      errorIcon,
      model,
    };
  },
};`}}var K={name:`PageInputCurrencyErrorIcon`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(245),{codeHtml:t}=W(),{codeJs:n}=G();return{codeHtml:t,codeJs:n,errorIcon:`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/></svg>`,model:e}}};function q(e,t,n,r,i,ee){let a=c(`a-input-currency`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERROR_ICON_HEADER_`,description:`_A_UI_GROUP_ERROR_ICON_DESCRIPTION_`,props:[`errors`,`error-icon`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"error-icon":e.errorIcon,errors:`Aloha`,label:`Input currency`},null,8,[`modelValue`,`error-icon`])]),_:1},8,[`code-html`,`code-js`])}var J=_(K,[[`render`,q]]);function Y(){return{codeHtml:`<a-input-currency
  v-model="model"
  errors="Aloha"
  label="Input"
></a-input-currency>
<div>model: {{ model }}</div>`}}function X(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyErrors",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var Z={name:`PageInputCurrencyErrors`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=Y(),{codeJs:n}=X();return{codeHtml:t,codeJs:n,model:e}}};function Q(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERRORS_HEADER_`,description:`_A_UI_GROUP_ERRORS_DESCRIPTION_`,props:[`errors`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,errors:`Aloha`,label:`Input`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var ne=_(Z,[[`render`,Q]]);function re(){return{codeHtml:`<a-input-currency
  v-model="model"
  help-text="Aloha"
  label="Input"
></a-input-currency>
<div>model: {{ model }}</div>`}}function ie(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyHelpText",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var ae={name:`PageInputCurrencyHelpText`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=re(),{codeJs:n}=ie();return{codeHtml:t,codeJs:n,model:e}}};function oe(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_HELP_TEXT_HEADER_`,description:`_A_UI_GROUP_HELP_TEXT_DESCRIPTION_`,props:[`help-text`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"help-text":`Aloha`,label:`Input`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var se=_(ae,[[`render`,oe]]);function ce(){return{codeHtml:`<a-input-currency
  v-model="model"
  label-position="top"
  label="Input"
  label-description="Aloha"
></a-input-currency>
<div>model: {{ model }}</div>`}}function le(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyLabelDescription",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var ue={name:`PageInputCurrencyLabelDescription`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=ce(),{codeJs:n}=le();return{codeHtml:t,codeJs:n,model:e}}};function de(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"label-position":`top`,label:`Input`,"label-description":`Aloha`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var fe=_(ue,[[`render`,de]]);function pe(){return{codeHtml:`<a-input-currency
  v-model="model"
  label="label-position: float"
  label-position="float"
></a-input-currency>
<a-input-currency
  v-model="model"
  label="label-position: inset"
  label-position="inset"
></a-input-currency>
<a-input-currency
  v-model="model"
  label="label-position: top"
  label-position="top"
></a-input-currency>
<div>model: {{ model }}</div>`}}function me(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputCurrency,
} from "aloha-vue";

export default {
  name: "PageInputCurrencyLabelPosition",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);

    return {
      model,
    };
  },
};`}}var he={name:`PageInputCurrencyLabelPosition`,components:{AlohaExample:h,AInputCurrency:g},setup(){let e=p(10.02),t=[`float`,`inset`,`top`],{codeHtml:n}=pe(),{codeJs:r}=me();return{codeHtml:n,codeJs:r,labelPositions:t,model:e}}},ge={class:`a_columns a_columns_count_12`};function _e(e,t,n,r,i,p){let h=c(`a-input-currency`),g=c(`aloha-example`);return d(),o(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_LABEL_POSITION_HEADER_`,description:`_A_UI_LABEL_POSITION_DESCRIPTION_`,props:[`label-position`]},{default:m(()=>[s(`div`,ge,[(d(!0),a(ee,null,l(e.labelPositions,n=>(d(),a(`div`,{class:`a_column a_column_4 a_columns_count_12_touch`,key:n},[f(h,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`label-position: ${n}`,"label-position":n},null,8,[`modelValue`,`label`,`label-position`])]))),128))]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var ve=_(he,[[`render`,_e]]);function ye(){return{codeHtml:`<a-input-currency
  v-model="model"
  label="Input"
></a-input-currency>
<a-input-currency
  v-model="model"
  class="a_mt_3"
  label-screen-reader="Input"
></a-input-currency>
<div>model: {{ model }}</div>`}}function be(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyLabelScreenReader",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var xe={name:`PageInputCurrencyLabelScreenReader`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=ye(),{codeJs:n}=be();return{codeHtml:t,codeJs:n,model:e}}};function Se(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_SCREEN_READER_HEADER_`,description:`_A_UI_GROUP_LABEL_SCREEN_READER_DESCRIPTION_`,props:[`label-screen-reader`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`Input`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"label-screen-reader":`Input`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Ce=_(xe,[[`render`,Se]]);function we(){return{codeHtml:`<a-input-currency
  v-model="model"
  :max="20"
  :min="1"
  label="1 - 20"
></a-input-currency>
<a-input-currency
  v-model="model"
  :max="19.05"
  :min="-10.05"
  class="a_mt_3"
  label="-10.05 - 19.05"
></a-input-currency>
<div>model: {{ model }}</div>`}}function Te(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyMaxMin",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var Ee={name:`PageInputCurrencyMaxMin`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),t=p(10.02),{codeHtml:n}=we(),{codeJs:r}=Te();return{codeHtml:n,codeJs:r,model1:e,model2:t}}};function De(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_CURRENCY_GROUP_MAX_MIN_HEADER_`,description:`_A_INPUT_CURRENCY_GROUP_MAX_MIN_DESCRIPTION_`,props:[`max`,`min`]},{default:m(()=>[f(a,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,max:20,min:1,label:`1 - 20`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model1),1),f(a,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,max:19.05,min:-10.05,label:`-10.05 - 19.05`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model2),1)]),_:1},8,[`code-html`,`code-js`])}var Oe=_(Ee,[[`render`,De]]);function ke(){return{codeHtml:`<a-input-currency
  v-model="model"
  label="number"
  model-type="number"
></a-input-currency>
<a-input-currency
  v-model="model"
  class="a_mt_3"
  label="string"
  model-type="string"
></a-input-currency>
<div>model: {{ model }}</div>`}}function Ae(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyModelType",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var je={name:`PageInputCurrencyModelType`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=ke(),{codeJs:n}=Ae();return{codeHtml:t,codeJs:n,model:e}}};function Me(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_CURRENCY_GROUP_MODEL_TYPE_HEADER_`,description:`_A_INPUT_CURRENCY_GROUP_MODEL_TYPE_DESCRIPTION_`,props:[`model-type`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`number`,"model-type":`number`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,label:`string`,"model-type":`string`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Ne=_(je,[[`render`,Me]]);function Pe(){return{codeHtml:`<a-input-currency
  v-model="model"
  help-text="Aloha"
  label="Input"
></a-input-currency>
<div>model: {{ model }}</div>`}}function Fe(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyReadonly",
  components: {
    AInputCurrency,
  },
  setup() {
    const model1 = ref(10.02);
    const model2 = ref(10000);
    const model3 = ref(undefined);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var Ie={name:`PageInputCurrencyReadonly`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),t=p(1e4),n=p(void 0),{codeHtml:r}=Pe(),{codeJs:i}=Fe();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}};function Le(e,t,n,r,i,ee){let a=c(`a-input-currency`),s=c(`aloha-example`);return d(),o(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:m(()=>[f(a,{"model-value":e.model1,readonly:!0,label:`Input 1`},null,8,[`model-value`]),f(a,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Input 2`},null,8,[`model-value`]),f(a,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Input 3`},null,8,[`model-value`]),f(a,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,"help-text":`Aloha`,label:`Input 4`,"readonly-default":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var Re=_(Ie,[[`render`,Le]]);function ze(){return{codeHtml:`<a-input-currency
  v-model="model"
  :step="2"
  controls-type="plus-minus"
  label="step 2"
></a-input-currency>
<a-input-currency
  v-model="model"
  :step="0.01"
  class="a_mt_3"
  controls-type="plus-minus"
  label="step 0.01"
></a-input-currency>
<div>model: {{ model }}</div>`}}function Be(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyStep",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var Ve={name:`PageInputCurrencyStep`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=ze(),{codeJs:n}=Be();return{codeHtml:t,codeJs:n,model:e}}};function He(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_CURRENCY_GROUP_STEP_HEADER_`,description:`_A_INPUT_CURRENCY_GROUP_STEP_DESCRIPTION_`,props:[`step`,`controls-type`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,step:2,"controls-type":`plus-minus`,label:`step 2`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,step:.01,"controls-type":`plus-minus`,label:`step 0.01`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Ue=_(Ve,[[`render`,He]]);function We(){return{codeHtml:`<a-input-currency
  v-model="model"
  currency-symbol-position="right"
  currency-symbol="%"
  label="Input"
></a-input-currency>
<a-input-currency
  v-model="model"
  class="a_mt_3"
  currency-symbol-position="left"
  currency-symbol="$"
  label="Input"
></a-input-currency>
<div>model: {{ model }}</div>`}}function Ge(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencySymbol",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var Ke={name:`PageInputCurrencySymbol`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=We(),{codeJs:n}=Ge();return{codeHtml:t,codeJs:n,model:e}}};function qe(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_CURRENCY_GROUP_SYMBOL_HEADER_`,description:`_A_INPUT_CURRENCY_GROUP_SYMBOL_DESCRIPTION_`,props:[`currency-symbol`,`currency-symbol-position`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"currency-symbol-position":`right`,"currency-symbol":`%`,label:`Input`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"currency-symbol-position":`left`,"currency-symbol":`$`,label:`Input`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Je=_(Ke,[[`render`,qe]]);function $(){return{codeHtml:`<a-input-currency
  v-model="model"
  thousand-divider=","
  decimal-divider="."
  label="thousand-divider=','"
></a-input-currency>
<a-input-currency
  v-model="model"
  thousand-divider="."
  decimal-divider=","
  class="a_mt_3"
  label="thousand-divider='.'"
></a-input-currency>
<a-input-currency
  v-model="model"
  thousand-divider=" "
  class="a_mt_3"
  label="thousand-divider=' '"
></a-input-currency>
<div>model: {{ model }}</div>`}}function Ye(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyThousandDivider",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var Xe={name:`PageInputCurrencyThousandDivider`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=$(),{codeJs:n}=Ye();return{codeHtml:t,codeJs:n,model:e}}};function Ze(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_CURRENCY_GROUP_THOUSAND_DIVIDER_HEADER_`,description:`_A_INPUT_CURRENCY_GROUP_THOUSAND_DIVIDER_DESCRIPTION_`,props:[`thousand-divider`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"thousand-divider":`,`,"decimal-divider":`.`,label:`thousand-divider=','`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"thousand-divider":`.`,"decimal-divider":`,`,label:`thousand-divider='.'`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,"thousand-divider":` `,label:`thousand-divider=' '`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Qe=_(Xe,[[`render`,Ze]]);function $e(){return{codeHtml:`<a-input-currency
  v-model="model"
  :validation-on-change="false"
  label="validation-on-change=false"
></a-input-currency>
<a-input-currency
  v-model="model"
  :validation-on-change="true"
  class="a_mt_3"
  label="validation-on-change=true"
></a-input-currency>
<div>model: {{ model }}</div>`}}function et(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputCurrency,
} from "aloha-vue";
    
export default {
  name: "PageInputCurrencyValidationOnChange",
  components: {
    AInputCurrency,
  },
  setup() {
    const model = ref(10.02);
    
    return {
      model,
    };
  },
};`}}var tt={name:`PageInputCurrencyValidationOnChange`,components:{AInputCurrency:g,AlohaExample:h},setup(){let e=p(10.02),{codeHtml:t}=$e(),{codeJs:n}=et();return{codeHtml:t,codeJs:n,model:e}}};function nt(e,t,n,r,i,ee){let a=c(`a-input-currency`),l=c(`aloha-example`);return d(),o(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_CURRENCY_GROUP_VALIDATION_ON_CHANGE_HEADER_`,description:`_A_INPUT_CURRENCY_GROUP_VALIDATION_ON_CHANGE_DESCRIPTION_`,props:[`validation-on-change`]},{default:m(()=>[f(a,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"validation-on-change":!1,label:`validation-on-change=false`},null,8,[`modelValue`]),f(a,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,"validation-on-change":!0,label:`validation-on-change=true`},null,8,[`modelValue`]),s(`div`,null,`model: `+u(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var rt=_(tt,[[`render`,nt]]);function it(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_UI_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_UI_EVENTS_BLUR_DESCRIPTION_`,type:`Function`}]}}function at(){let e=i(()=>v({placeholder:`_A_INPUT_CURRENCY_COMPONENT_NAME_`}));return{pageTitle:i(()=>`AInputCurrency${e.value?` (${e.value})`:``}`)}}function ot(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`autocomplete`,description:`_A_UI_PROPS_AUTOCOMPLETE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`clear-button-class`,description:`_A_UI_PROPS_CLEAR_BUTTON_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`controls-type`,description:`_A_INPUT_CURRENCY_PROPS_CONTROLS_TYPE_DESCRIPTION_`,type:`String`,default:`none`,required:!1},{name:`currency-symbol`,description:`_A_INPUT_CURRENCY_PROPS_CURRENCY_SYMBOL_DESCRIPTION_`,type:`String`,default:`€`,required:!1},{name:`currency-symbol-position`,description:`_A_INPUT_CURRENCY_PROPS_CURRENCY_SYMBOL_POSITION_DESCRIPTION_`,type:`String`,default:`right`,required:!1},{name:`decimal-divider`,description:`_A_INPUT_CURRENCY_PROPS_DECIMAL_DIVIDER_DESCRIPTION_`,type:`String`,default:`,`,required:!1},{name:`decimal-part-length`,description:`_A_INPUT_CURRENCY_PROPS_DECIMAL_PART_LENGTH_DESCRIPTION_`,type:`Number`,default:2,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`error-icon`,description:`_A_UI_PROPS_ERROR_ICON_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon-prepend`,description:`_A_INPUT_PROPS_ICON_PREPEND_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`() => uniqueId("a_input_currency_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`input-attributes`,description:`_A_UI_PROPS_INPUT_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`input-class`,description:`_A_UI_PROPS_INPUT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`input-width`,description:`_A_INPUT_CURRENCY_PROPS_INPUT_WIDTH_DESCRIPTION_`,type:`String`,default:200,required:!1},{name:`integer-part-max-length`,description:`_A_INPUT_CURRENCY_PROPS_INTEGER_PART_MAX_LENGTH_DESCRIPTION_`,type:`Number`,default:15,required:!1},{name:`is-clear-button`,description:`_A_UI_PROPS_IS_CLEAR_BUTTON_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-label-float`,description:`_A_UI_PROPS_IS_LABEL_FLOAT_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-position`,description:`_A_UI_PROPS_LABEL_POSITION_DESCRIPTION_`,type:`"float" / "inset" / "top"`,default:`"float"`,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`max`,description:`_A_INPUT_CURRENCY_PROPS_MAX_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`min`,description:`_A_INPUT_CURRENCY_PROPS_MIN_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`model-type`,description:`_A_INPUT_CURRENCY_PROPS_MODEL_TYPE_DESCRIPTION_`,type:`String`,default:`number`,required:!1},{name:`model-undefined`,description:`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,type:`String / Number / Object / Array / Boolean`,default:void 0,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`placeholder`,description:`_A_UI_PROPS_PLACEHOLDER_DESCRIPTION_`,type:`String / Number / Object`,default:void 0,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`step`,description:`_A_INPUT_PROPS_STEP_DESCRIPTION_`,type:`Number`,default:1,required:!1},{name:`thousand-divider`,description:`_A_INPUT_CURRENCY_PROPS_THOUSAND_DIVIDER_DESCRIPTION_`,type:`String`,default:`.`,required:!1},{name:`validation-on-change`,description:`_A_INPUT_CURRENCY_PROPS_VALIDATION_ON_CHANGE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1}]}}var st={name:`PageInputCurrency`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:y,PageInputCurrencyBasic:w,PageInputCurrencyLabelPosition:ve,PageInputCurrencyChange:k,PageInputCurrencyControlsType:N,PageInputCurrencyDecimalDivider:R,PageInputCurrencyDecimalPartLength:U,PageInputCurrencyErrorIcon:J,PageInputCurrencyErrors:ne,PageInputCurrencyHelpText:se,PageInputCurrencyLabelDescription:fe,PageInputCurrencyLabelScreenReader:Ce,PageInputCurrencyMaxMin:Oe,PageInputCurrencyModelType:Ne,PageInputCurrencyReadonly:Re,PageInputCurrencyStep:Ue,PageInputCurrencySymbol:Je,PageInputCurrencyThousandDivider:Qe,PageInputCurrencyValidationOnChange:rt},setup(){let{pageTitle:e}=at(),{dataProps:t}=ot(),{dataEvents:n}=it();return{dataEvents:n,dataProps:t,pageTitle:e}}};function ct(e,t,n,r,i,ee){let a=c(`a-translation`),s=c(`aloha-translation-visibility-example`),l=c(`page-input-currency-basic`),u=c(`page-input-currency-label-position`),p=c(`page-input-currency-change`),h=c(`page-input-currency-help-text`),g=c(`page-input-currency-error-icon`),_=c(`page-input-currency-errors`),v=c(`page-input-currency-label-description`),y=c(`page-input-currency-label-screen-reader`),b=c(`page-input-currency-symbol`),x=c(`page-input-currency-controls-type`),S=c(`page-input-currency-decimal-divider`),C=c(`page-input-currency-max-min`),w=c(`page-input-currency-model-type`),T=c(`page-input-currency-step`),E=c(`page-input-currency-decimal-part-length`),D=c(`page-input-currency-thousand-divider`),O=c(`page-input-currency-validation-on-change`),k=c(`page-input-currency-readonly`),A=c(`aloha-table-props`),j=c(`aloha-page`);return d(),o(j,{"page-title":e.pageTitle},{body:m(()=>[f(a,{tag:`p`,html:`_A_INPUT_CURRENCY_COMPONENT_DESCRIPTION_`}),f(s,{"component-name":`AInputCurrency`,"is-field":!0}),f(l),f(u),f(p),f(h),f(g),f(_),f(v),f(y),f(b),f(x),f(S),f(C),f(w),f(T),f(E),f(D),f(O),f(k),f(A,{data:e.dataProps},null,8,[`data`]),f(A,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`])]),_:1},8,[`page-title`])}var lt=_(st,[[`render`,ct]]);export{lt as default};