import{t as e}from"./chunk.AlohaPage.iaeCSFUU.js";import{t}from"./chunk.AlohaTableProps.HqFCndDU.js";import{t as n}from"./chunk.AlohaTableTranslate.BEXeycZz.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.DdfVj_jJ.js";import{Cn as i,Ht as a,Rt as o,Vt as s,Wt as c,an as l,gn as u,ln as d,pn as f,qt as p,sn as m}from"./chunk.vendor.BCS40aN7.js";import{t as h}from"./chunk.AlohaExample.BJ45iSML.js";import{rt as g,t as _,vn as v}from"./bundle.index.BjxLsYmx.js";import{i as y,n as b,r as x,t as S}from"./chunk.TranslateAPI.E4lAvqeL.js";function C(){return{codeHtml:`<a-input-number
  v-model="model1"
  label="Input 1"
></a-input-number>
<div class="a_mb_3">model1: {{ model1 }}</div>
<a-input-number
  v-model="model2"
  label="Input 2"
></a-input-number>
<div class="a_mb_3">model2: {{ model2 }}</div>
<a-input-number
  v-model="model3"
  label="Input 3"
></a-input-number>
<div>model3: {{ model3 }}</div>`}}function w(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputNumber,
} from "aloha-vue";
    
export default {
  name: "PageInputNumberBasic",
  components: {
    AInputNumber,
  },
  setup() {
    const model1 = ref(10);
    const model2 = ref(10000);
    const model3 = ref(10000.98);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var T={name:`PageInputNumberBasic`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=u(10),t=u(1e4),n=u(10000.98),{codeHtml:r}=C(),{codeJs:i}=w();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}},E={class:`a_mb_3`},D={class:`a_mb_3`};function O(e,t,n,r,o,c){let u=d(`a-input-number`),m=d(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:f(()=>[p(u,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,label:`Input 1`},null,8,[`modelValue`]),s(`div`,E,`model1: `+i(e.model1),1),p(u,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,label:`Input 2`},null,8,[`modelValue`]),s(`div`,D,`model2: `+i(e.model2),1),p(u,{modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,label:`Input 3`},null,8,[`modelValue`]),s(`div`,null,`model3: `+i(e.model3),1)]),_:1},8,[`code-html`,`code-js`])}var k=_(T,[[`render`,O]]);function A(){return{codeHtml:`<a-input-number
  v-model="model"
  :error-icon="errorIcon"
  errors="Aloha"
  label="Input number"
></a-input-number>`}}function j(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputNumber,
} from "aloha-vue";

export default {
  name: "PageInputNumberErrorIcon",
  components: {
    AInputNumber,
  },
  setup() {
    const model = ref(25);
    const errorIcon = "<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"16\\" height=\\"16\\" fill=\\"currentColor\\" viewBox=\\"0 0 16 16\\"><path d=\\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2\\"/></svg>";

    return {
      errorIcon,
      model,
    };
  },
};`}}var M={name:`PageInputNumberErrorIcon`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=u(25),{codeHtml:t}=A(),{codeJs:n}=j();return{codeHtml:t,codeJs:n,errorIcon:`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/></svg>`,model:e}}};function N(e,t,n,r,i,o){let s=d(`a-input-number`),c=d(`aloha-example`);return l(),a(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERROR_ICON_HEADER_`,description:`_A_UI_GROUP_ERROR_ICON_DESCRIPTION_`,props:[`errors`,`error-icon`]},{default:f(()=>[p(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"error-icon":e.errorIcon,errors:`Aloha`,label:`Input number`},null,8,[`modelValue`,`error-icon`])]),_:1},8,[`code-html`,`code-js`])}var P=_(M,[[`render`,N]]);function F(){return{codeHtml:`<a-input-number
  v-model="model"
  label-position="top"
  label="Input"
  label-description="Aloha"
></a-input-number>
<div>model: {{ model }}</div>`}}function I(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputNumber,
} from "aloha-vue";
    
export default {
  name: "PageInputNumberLabelDescription",
  components: {
    AInputNumber,
  },
  setup() {
    const model = ref(10);
    
    return {
      model,
    };
  },
};`}}var L={name:`PageInputNumberLabelDescription`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=u(10),{codeHtml:t}=F(),{codeJs:n}=I();return{codeHtml:t,codeJs:n,model:e}}};function R(e,t,n,r,o,c){let u=d(`a-input-number`),m=d(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:f(()=>[p(u,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"label-position":`top`,label:`Input`,"label-description":`Aloha`},null,8,[`modelValue`]),s(`div`,null,`model: `+i(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var z=_(L,[[`render`,R]]);function B(){return{codeHtml:`<a-input-number
  v-model="model"
  label="label-position: float"
  label-position="float"
></a-input-number>
<a-input-number
  v-model="model"
  label="label-position: inset"
  label-position="inset"
></a-input-number>
<a-input-number
  v-model="model"
  label="label-position: top"
  label-position="top"
></a-input-number>
<div>model: {{ model }}</div>`}}function V(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputNumber,
} from "aloha-vue";

export default {
  name: "PageInputNumberLabelPosition",
  components: {
    AInputNumber,
  },
  setup() {
    const model = ref(10);

    return {
      model,
    };
  },
};`}}var H={name:`PageInputNumberLabelPosition`,components:{AlohaExample:h,AInputNumber:g},setup(){let e=u(10),t=[`float`,`inset`,`top`],{codeHtml:n}=B(),{codeJs:r}=V();return{codeHtml:n,codeJs:r,labelPositions:t,model:e}}},U={class:`a_columns a_columns_count_12`};function W(e,t,n,r,u,h){let g=d(`a-input-number`),_=d(`aloha-example`);return l(),a(_,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_LABEL_POSITION_HEADER_`,description:`_A_UI_LABEL_POSITION_DESCRIPTION_`,props:[`label-position`]},{default:f(()=>[s(`div`,U,[(l(!0),c(o,null,m(e.labelPositions,n=>(l(),c(`div`,{class:`a_column a_column_4 a_columns_count_12_touch`,key:n},[p(g,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`label-position: ${n}`,"label-position":n},null,8,[`modelValue`,`label`,`label-position`])]))),128))]),s(`div`,null,`model: `+i(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var G=_(H,[[`render`,W]]);function K(){return{codeHtml:`<a-input-number
  :model-value="model1"
  :readonly="true"
  label="Input 1"
></a-input-number>
<a-input-number
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  label="Input 2"
></a-input-number>
<a-input-number
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="Input 3"
></a-input-number>
<a-input-number
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  label="Input 4"
  readonly-default="-"
></a-input-number>`}}function q(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AInputNumber,
} from "aloha-vue";
    
export default {
  name: "PageInputNumberReadonly",
  components: {
    AInputNumber,
  },
  setup() {
    const model1 = ref(10);
    const model2 = ref(10000);
    const model3 = ref(undefined);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var J={name:`PageInputNumberReadonly`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=u(10),t=u(1e4),n=u(void 0),{codeHtml:r}=K(),{codeJs:i}=q();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}};function Y(e,t,n,r,i,o){let s=d(`a-input-number`),c=d(`aloha-example`);return l(),a(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:f(()=>[p(s,{"model-value":e.model1,readonly:!0,label:`Input 1`},null,8,[`model-value`]),p(s,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Input 2`},null,8,[`model-value`]),p(s,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Input 3`},null,8,[`model-value`]),p(s,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,"help-text":`Aloha`,label:`Input 4`,"readonly-default":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var X={name:`PageInputNumber`,components:{AlohaTranslationVisibilityExample:r,AInputNumber:g,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:v,PageInputNumberBasic:k,PageInputNumberLabelPosition:G,PageInputNumberErrorIcon:P,PageInputNumberLabelDescription:z,PageInputNumberReadonly:_(J,[[`render`,Y]])},setup(){let{pageTitle:e}=x(),{dataProps:t}=b(),{dataTranslate:n}=S(),{dataEvents:r}=y();return{dataEvents:r,dataProps:t,dataTranslate:n,pageTitle:e}},data(){return{model1:10,model2:123,model3:321,model4:432}},methods:{changeModel1(e){console.log(`arg`,e)}}};function Z(e,t,n,r,o,c){let u=d(`a-translation`),m=d(`aloha-translation-visibility-example`),h=d(`page-input-number-basic`),g=d(`page-input-number-label-position`),_=d(`page-input-number-error-icon`),v=d(`page-input-number-label-description`),y=d(`page-input-number-readonly`),b=d(`aloha-table-props`),x=d(`aloha-table-translate`),S=d(`a-input-number`),C=d(`aloha-table-css-vars`),w=d(`aloha-page`);return l(),a(w,{"page-title":e.pageTitle},{body:f(()=>[p(u,{tag:`p`,html:`_A_INPUT_NUMBER_COMPONENT_DESCRIPTION_`}),p(m,{"component-name":`AInputNumber`,"is-field":!0}),p(h),p(g),p(_),p(v),p(y),p(b,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),p(x,{data:e.dataTranslate},null,8,[`data`]),p(S,{id:`input1`,modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,type:`number`,label:`Input langeeeeeeeeeeeeeeeeeee textdffdgfdgdsfdsfdsfdsfdsfdsfsdfsfdd`,required:!0,step:2,errors:`not valid`},null,8,[`modelValue`]),s(`div`,null,`model1: `+i(e.model1),1),t[4]||=s(`h2`,null,`type "integerNonNegative"`,-1),p(S,{id:`input2`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,type:`integerNonNegative`,label:`Input 2`,required:!0,step:2,disabled:!0},null,8,[`modelValue`]),s(`div`,null,`model2: `+i(e.model2),1),t[5]||=s(`h2`,null,`type "integerPositive"`,-1),p(S,{id:`input3`,modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,type:`integerPositive`,label:`Input 3`,required:!0,step:3,"controls-type":`none`},null,8,[`modelValue`]),s(`div`,null,`model3: `+i(e.model3),1),t[6]||=s(`h2`,null,`type "integer"`,-1),p(S,{id:`input4`,modelValue:e.model4,"onUpdate:modelValue":t[3]||=t=>e.model4=t,type:`integer`,label:`Input 4`,required:!0,step:4},null,8,[`modelValue`]),s(`div`,null,`model4: `+i(e.model4),1),t[7]||=s(`input`,{type:`number`},null,-1),t[8]||=s(`button`,{class:`a_btn a_btn_primary`},`Temp`,-1),p(C,{files:`components/ui/AInputNumber`})]),_:1},8,[`page-title`])}var Q=_(X,[[`render`,Z]]);export{Q as default};