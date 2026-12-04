import{t as e}from"./chunk.AlohaPage.CSukKDLO.js";import{t}from"./chunk.AlohaTableProps.Z771qRzK.js";import{t as n}from"./chunk.AlohaTableTranslate.BBIP0Az3.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.Ch7VcDgz.js";import{Gt as i,Ht as a,Jt as o,Ut as s,_n as c,cn as l,mn as u,on as d,un as f,wn as p,zt as m}from"./chunk.vendor.DbolJ89Z.js";import{t as h}from"./chunk.AlohaExample.DzqpArTl.js";import{M as g}from"./chunk.AFieldset.BkwuM__I.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as v}from"./chunk.ATranslation.CNjMTgJ7.js";import{i as y,n as b,r as x,t as S}from"./chunk.TranslateAPI.DFSR6vYn.js";function C(){return{codeHtml:`<a-input-number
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
};`}}var T={name:`PageInputNumberBasic`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=c(10),t=c(1e4),n=c(10000.98),{codeHtml:r}=C(),{codeJs:i}=w();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}},E={class:`a_mb_3`},D={class:`a_mb_3`};function O(e,t,n,r,i,c){let l=f(`a-input-number`),m=f(`aloha-example`);return d(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:u(()=>[o(l,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,label:`Input 1`},null,8,[`modelValue`]),a(`div`,E,`model1: `+p(e.model1),1),o(l,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,label:`Input 2`},null,8,[`modelValue`]),a(`div`,D,`model2: `+p(e.model2),1),o(l,{modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,label:`Input 3`},null,8,[`modelValue`]),a(`div`,null,`model3: `+p(e.model3),1)]),_:1},8,[`code-html`,`code-js`])}var k=_(T,[[`render`,O]]);function A(){return{codeHtml:`<a-input-number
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
};`}}var M={name:`PageInputNumberErrorIcon`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=c(25),{codeHtml:t}=A(),{codeJs:n}=j();return{codeHtml:t,codeJs:n,errorIcon:`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/></svg>`,model:e}}};function N(e,t,n,r,i,a){let c=f(`a-input-number`),l=f(`aloha-example`);return d(),s(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERROR_ICON_HEADER_`,description:`_A_UI_GROUP_ERROR_ICON_DESCRIPTION_`,props:[`errors`,`error-icon`]},{default:u(()=>[o(c,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"error-icon":e.errorIcon,errors:`Aloha`,label:`Input number`},null,8,[`modelValue`,`error-icon`])]),_:1},8,[`code-html`,`code-js`])}var P=_(M,[[`render`,N]]);function F(){return{codeHtml:`<a-input-number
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
};`}}var L={name:`PageInputNumberLabelDescription`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=c(10),{codeHtml:t}=F(),{codeJs:n}=I();return{codeHtml:t,codeJs:n,model:e}}};function R(e,t,n,r,i,c){let l=f(`a-input-number`),m=f(`aloha-example`);return d(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:u(()=>[o(l,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"label-position":`top`,label:`Input`,"label-description":`Aloha`},null,8,[`modelValue`]),a(`div`,null,`model: `+p(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var z=_(L,[[`render`,R]]);function B(){return{codeHtml:`<a-input-number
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
};`}}var H={name:`PageInputNumberLabelPosition`,components:{AlohaExample:h,AInputNumber:g},setup(){let e=c(10),t=[`float`,`inset`,`top`],{codeHtml:n}=B(),{codeJs:r}=V();return{codeHtml:n,codeJs:r,labelPositions:t,model:e}}},U={class:`a_columns a_columns_count_12`};function W(e,t,n,r,c,h){let g=f(`a-input-number`),_=f(`aloha-example`);return d(),s(_,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_LABEL_POSITION_HEADER_`,description:`_A_UI_LABEL_POSITION_DESCRIPTION_`,props:[`label-position`]},{default:u(()=>[a(`div`,U,[(d(!0),i(m,null,l(e.labelPositions,n=>(d(),i(`div`,{class:`a_column a_column_4 a_columns_count_12_touch`,key:n},[o(g,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`label-position: ${n}`,"label-position":n},null,8,[`modelValue`,`label`,`label-position`])]))),128))]),a(`div`,null,`model: `+p(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var G=_(H,[[`render`,W]]);function K(){return{codeHtml:`<a-input-number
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
};`}}var J={name:`PageInputNumberReadonly`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=c(10),t=c(1e4),n=c(void 0),{codeHtml:r}=K(),{codeJs:i}=q();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}};function Y(e,t,n,r,i,a){let c=f(`a-input-number`),l=f(`aloha-example`);return d(),s(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:u(()=>[o(c,{"model-value":e.model1,readonly:!0,label:`Input 1`},null,8,[`model-value`]),o(c,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Input 2`},null,8,[`model-value`]),o(c,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Input 3`},null,8,[`model-value`]),o(c,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,"help-text":`Aloha`,label:`Input 4`,"readonly-default":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var X={name:`PageInputNumber`,components:{AlohaTranslationVisibilityExample:r,AInputNumber:g,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:v,PageInputNumberBasic:k,PageInputNumberLabelPosition:G,PageInputNumberErrorIcon:P,PageInputNumberLabelDescription:z,PageInputNumberReadonly:_(J,[[`render`,Y]])},setup(){let{pageTitle:e}=x(),{dataProps:t}=b(),{dataTranslate:n}=S(),{dataEvents:r}=y();return{dataEvents:r,dataProps:t,dataTranslate:n,pageTitle:e}},data(){return{model1:10,model2:123,model3:321,model4:432}},methods:{changeModel1(e){console.log(`arg`,e)}}};function Z(e,t,n,r,i,c){let l=f(`a-translation`),m=f(`aloha-translation-visibility-example`),h=f(`page-input-number-basic`),g=f(`page-input-number-label-position`),_=f(`page-input-number-error-icon`),v=f(`page-input-number-label-description`),y=f(`page-input-number-readonly`),b=f(`aloha-table-props`),x=f(`aloha-table-translate`),S=f(`a-input-number`),C=f(`aloha-table-css-vars`),w=f(`aloha-page`);return d(),s(w,{"page-title":e.pageTitle},{body:u(()=>[o(l,{tag:`p`,html:`_A_INPUT_NUMBER_COMPONENT_DESCRIPTION_`}),o(m,{"component-name":`AInputNumber`,"is-field":!0}),o(h),o(g),o(_),o(v),o(y),o(b,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),o(x,{data:e.dataTranslate},null,8,[`data`]),o(S,{id:`input1`,modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,type:`number`,label:`Input langeeeeeeeeeeeeeeeeeee textdffdgfdgdsfdsfdsfdsfdsfdsfsdfsfdd`,required:!0,step:2,errors:`not valid`},null,8,[`modelValue`]),a(`div`,null,`model1: `+p(e.model1),1),t[4]||=a(`h2`,null,`type "integerNonNegative"`,-1),o(S,{id:`input2`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,type:`integerNonNegative`,label:`Input 2`,required:!0,step:2,disabled:!0},null,8,[`modelValue`]),a(`div`,null,`model2: `+p(e.model2),1),t[5]||=a(`h2`,null,`type "integerPositive"`,-1),o(S,{id:`input3`,modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,type:`integerPositive`,label:`Input 3`,required:!0,step:3,"controls-type":`none`},null,8,[`modelValue`]),a(`div`,null,`model3: `+p(e.model3),1),t[6]||=a(`h2`,null,`type "integer"`,-1),o(S,{id:`input4`,modelValue:e.model4,"onUpdate:modelValue":t[3]||=t=>e.model4=t,type:`integer`,label:`Input 4`,required:!0,step:4},null,8,[`modelValue`]),a(`div`,null,`model4: `+p(e.model4),1),t[7]||=a(`input`,{type:`number`},null,-1),t[8]||=a(`button`,{class:`a_btn a_btn_primary`},`Temp`,-1),o(C,{files:`components/ui/AInputNumber`})]),_:1},8,[`page-title`])}var Q=_(X,[[`render`,Z]]);export{Q as default};