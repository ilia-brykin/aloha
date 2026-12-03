import{t as e}from"./chunk.AlohaPage.CqZuUmTb.js";import{t}from"./chunk.AlohaTableProps.CApXcAYa.js";import{t as n}from"./chunk.AlohaTableTranslate.Cn6sZe7l.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.D_LzO7y-.js";import{Bt as i,Kt as a,Lt as o,Sn as s,Ut as c,Vt as l,cn as u,fn as d,hn as f,in as p,on as m}from"./chunk.vendor.CLFnS-E0.js";import{t as h}from"./chunk.AlohaExample.3hJpcItk.js";import{M as g}from"./chunk.AFieldset.BU8P5DvJ.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as v}from"./chunk.ATranslation.DM38VkDi.js";import{i as y,n as b,r as x,t as S}from"./chunk.TranslateAPI.CJh3g5ws.js";function C(){return{codeHtml:`<a-input-number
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
};`}}var T={name:`PageInputNumberBasic`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=f(10),t=f(1e4),n=f(10000.98),{codeHtml:r}=C(),{codeJs:i}=w();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}},E={class:`a_mb_3`},D={class:`a_mb_3`};function O(e,t,n,r,o,c){let f=u(`a-input-number`),m=u(`aloha-example`);return p(),l(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:d(()=>[a(f,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,label:`Input 1`},null,8,[`modelValue`]),i(`div`,E,`model1: `+s(e.model1),1),a(f,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,label:`Input 2`},null,8,[`modelValue`]),i(`div`,D,`model2: `+s(e.model2),1),a(f,{modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,label:`Input 3`},null,8,[`modelValue`]),i(`div`,null,`model3: `+s(e.model3),1)]),_:1},8,[`code-html`,`code-js`])}var k=_(T,[[`render`,O]]);function A(){return{codeHtml:`<a-input-number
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
};`}}var M={name:`PageInputNumberErrorIcon`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=f(25),{codeHtml:t}=A(),{codeJs:n}=j();return{codeHtml:t,codeJs:n,errorIcon:`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/></svg>`,model:e}}};function N(e,t,n,r,i,o){let s=u(`a-input-number`),c=u(`aloha-example`);return p(),l(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERROR_ICON_HEADER_`,description:`_A_UI_GROUP_ERROR_ICON_DESCRIPTION_`,props:[`errors`,`error-icon`]},{default:d(()=>[a(s,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"error-icon":e.errorIcon,errors:`Aloha`,label:`Input number`},null,8,[`modelValue`,`error-icon`])]),_:1},8,[`code-html`,`code-js`])}var P=_(M,[[`render`,N]]);function F(){return{codeHtml:`<a-input-number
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
};`}}var L={name:`PageInputNumberLabelDescription`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=f(10),{codeHtml:t}=F(),{codeJs:n}=I();return{codeHtml:t,codeJs:n,model:e}}};function R(e,t,n,r,o,c){let f=u(`a-input-number`),m=u(`aloha-example`);return p(),l(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:d(()=>[a(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"label-position":`top`,label:`Input`,"label-description":`Aloha`},null,8,[`modelValue`]),i(`div`,null,`model: `+s(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var z=_(L,[[`render`,R]]);function B(){return{codeHtml:`<a-input-number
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
};`}}var H={name:`PageInputNumberLabelPosition`,components:{AlohaExample:h,AInputNumber:g},setup(){let e=f(10),t=[`float`,`inset`,`top`],{codeHtml:n}=B(),{codeJs:r}=V();return{codeHtml:n,codeJs:r,labelPositions:t,model:e}}},U={class:`a_columns a_columns_count_12`};function W(e,t,n,r,f,h){let g=u(`a-input-number`),_=u(`aloha-example`);return p(),l(_,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_LABEL_POSITION_HEADER_`,description:`_A_UI_LABEL_POSITION_DESCRIPTION_`,props:[`label-position`]},{default:d(()=>[i(`div`,U,[(p(!0),c(o,null,m(e.labelPositions,n=>(p(),c(`div`,{class:`a_column a_column_4 a_columns_count_12_touch`,key:n},[a(g,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`label-position: ${n}`,"label-position":n},null,8,[`modelValue`,`label`,`label-position`])]))),128))]),i(`div`,null,`model: `+s(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var G=_(H,[[`render`,W]]);function K(){return{codeHtml:`<a-input-number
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
};`}}var J={name:`PageInputNumberReadonly`,components:{AInputNumber:g,AlohaExample:h},setup(){let e=f(10),t=f(1e4),n=f(void 0),{codeHtml:r}=K(),{codeJs:i}=q();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}};function Y(e,t,n,r,i,o){let s=u(`a-input-number`),c=u(`aloha-example`);return p(),l(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:d(()=>[a(s,{"model-value":e.model1,readonly:!0,label:`Input 1`},null,8,[`model-value`]),a(s,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`Input 2`},null,8,[`model-value`]),a(s,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`Input 3`},null,8,[`model-value`]),a(s,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,"help-text":`Aloha`,label:`Input 4`,"readonly-default":`-`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var X={name:`PageInputNumber`,components:{AlohaTranslationVisibilityExample:r,AInputNumber:g,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:v,PageInputNumberBasic:k,PageInputNumberLabelPosition:G,PageInputNumberErrorIcon:P,PageInputNumberLabelDescription:z,PageInputNumberReadonly:_(J,[[`render`,Y]])},setup(){let{pageTitle:e}=x(),{dataProps:t}=b(),{dataTranslate:n}=S(),{dataEvents:r}=y();return{dataEvents:r,dataProps:t,dataTranslate:n,pageTitle:e}},data(){return{model1:10,model2:123,model3:321,model4:432}},methods:{changeModel1(e){console.log(`arg`,e)}}};function Z(e,t,n,r,o,c){let f=u(`a-translation`),m=u(`aloha-translation-visibility-example`),h=u(`page-input-number-basic`),g=u(`page-input-number-label-position`),_=u(`page-input-number-error-icon`),v=u(`page-input-number-label-description`),y=u(`page-input-number-readonly`),b=u(`aloha-table-props`),x=u(`aloha-table-translate`),S=u(`a-input-number`),C=u(`aloha-table-css-vars`),w=u(`aloha-page`);return p(),l(w,{"page-title":e.pageTitle},{body:d(()=>[a(f,{tag:`p`,html:`_A_INPUT_NUMBER_COMPONENT_DESCRIPTION_`}),a(m,{"component-name":`AInputNumber`,"is-field":!0}),a(h),a(g),a(_),a(v),a(y),a(b,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),a(x,{data:e.dataTranslate},null,8,[`data`]),a(S,{id:`input1`,modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,type:`number`,label:`Input langeeeeeeeeeeeeeeeeeee textdffdgfdgdsfdsfdsfdsfdsfdsfsdfsfdd`,required:!0,step:2,errors:`not valid`},null,8,[`modelValue`]),i(`div`,null,`model1: `+s(e.model1),1),t[4]||=i(`h2`,null,`type "integerNonNegative"`,-1),a(S,{id:`input2`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,type:`integerNonNegative`,label:`Input 2`,required:!0,step:2,disabled:!0},null,8,[`modelValue`]),i(`div`,null,`model2: `+s(e.model2),1),t[5]||=i(`h2`,null,`type "integerPositive"`,-1),a(S,{id:`input3`,modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,type:`integerPositive`,label:`Input 3`,required:!0,step:3,"controls-type":`none`},null,8,[`modelValue`]),i(`div`,null,`model3: `+s(e.model3),1),t[6]||=i(`h2`,null,`type "integer"`,-1),a(S,{id:`input4`,modelValue:e.model4,"onUpdate:modelValue":t[3]||=t=>e.model4=t,type:`integer`,label:`Input 4`,required:!0,step:4},null,8,[`modelValue`]),i(`div`,null,`model4: `+s(e.model4),1),t[7]||=i(`input`,{type:`number`},null,-1),t[8]||=i(`button`,{class:`a_btn a_btn_primary`},`Temp`,-1),a(C,{files:`components/ui/AInputNumber`})]),_:1},8,[`page-title`])}var Q=_(X,[[`render`,Z]]);export{Q as default};