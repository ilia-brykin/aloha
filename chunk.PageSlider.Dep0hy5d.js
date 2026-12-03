import{t as e}from"./chunk.AlohaPage.iaeCSFUU.js";import{t}from"./chunk.AlohaTranslationVisibilityExample.DdfVj_jJ.js";import{Bt as n,Cn as r,Ht as i,Vt as a,an as o,gn as s,ln as c,pn as l,qt as u}from"./chunk.vendor.BCS40aN7.js";import{t as d}from"./chunk.AlohaExample.BJ45iSML.js";import{H as f,t as p,vn as m,yn as h}from"./bundle.index.BjxLsYmx.js";function g(){return{codeHtml:`<a-slider
  v-model="model"
  label="_A_SLIDER_BASIC_LABEL_"
></a-slider>
<div>model: {{ model }}</div>
<a-slider
  v-model="model"
  :disabled="true"
  label="_A_SLIDER_DISABLED_LABEL_"
></a-slider>
`}}function _(){return{codeJs:`import {
  ref,
} from "vue";
import { 
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PageSliderBasic",
  components: {
    ASlider,
  },
  setup() {
    const model = ref(50);
    
    return {
      model,
    };
  },
};`}}var v={name:`PageSliderBasic`,components:{ASlider:f,AlohaExample:d},setup(){let e=s(50),{codeHtml:t}=g(),{codeJs:n}=_();return{codeHtml:t,codeJs:n,model:e}}},y={class:`a_mt_2`};function b(e,t,n,s,d,f){let p=c(`a-slider`),m=c(`aloha-example`);return o(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`disabled`]},{default:l(()=>[u(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_SLIDER_BASIC_LABEL_`},null,8,[`modelValue`]),a(`div`,y,`model: `+r(e.model),1),u(p,{modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,disabled:!0,label:`_A_SLIDER_DISABLED_LABEL_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var x=p(v,[[`render`,b]]);function S(){return{codeHtml:`<a-slider
  :change="changeModel"
  :model-value="model"
  label="_A_SLIDER_BASIC_LABEL_"
></a-input>
<div>model: {{ model }}</div>`}}function C(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PageSliderChange",
  components: {
    ASlider,
  },
  setup() {
    const model = ref(30);
    
    const changeModel = ({ model: _model, id, props }) => {
      model.value = _model;
      console.log(id, props);
    };
    
    return {
      changeModel,
      model,
    };
  },
};`}}var w={name:`PageSliderChange`,components:{ASlider:f,AlohaExample:d},setup(){let e=s(30),t=({model:t,id:n,props:r})=>{e.value=t,console.log(n,r)},{codeHtml:n}=S(),{codeJs:r}=C();return{changeModel:t,codeHtml:n,codeJs:r,model:e}}};function ee(e,t,n,s,d,f){let p=c(`a-slider`),m=c(`aloha-example`);return o(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_CHANGE_HEADER_`,description:`_A_UI_GROUP_CHANGE_DESCRIPTION_`,props:[`change`,`model-value`]},{default:l(()=>[u(p,{change:e.changeModel,"model-value":e.model,label:`_A_SLIDER_BASIC_LABEL_`},null,8,[`change`,`model-value`]),a(`div`,null,`model: `+r(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var T=p(w,[[`render`,ee]]);function E(){return{codeHtml:`<a-slider
  v-model="model1"
  :data="data"
  key-id="id"
  label="_A_SLIDER_BASIC_LABEL_"
></a-slider>
<div>model1: {{ model1 }}</div>
<a-slider
  v-model="model2"
  :data="data"
  :extra="{ max: 30, min: 10 }"
  :max="30"
  :min="10"
  key-id="id"
  label="_A_SLIDER_BASIC_LABEL_{{max}}_{{min}}_"
></a-slider>
<div>model2: {{ model2 }}</div>
<a-slider
  v-model="model3"
  :data="data"
  :extra="{ max: 30, min: 10 }"
  :max="30"
  :min="10"
  :range="true"
  key-id="id"
  label="_A_SLIDER_RANGE_LABEL_{{max}}_{{min}}_"LABEL_{{max}}_{{min}}_{{step}}_"
></a-slider>
<div>model3: {{ model3 }}</div>`}}function D(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PageSliderData",
  components: {
    ASlider,
  },
  setup() {
    const data = [
      { id: 1 },
      { id: 1 },
      { id: 1 },
      { id: 0 },
      { id: 1 },
      { id: 2 },
      { id: 3 },
      { id: 5 },
      { id: 7 },
      { id: 4 },
      { id: 6 },
      { id: 10 },
      { id: 11 },
      { id: 15 },
      { id: 19 },
      { id: 23 },
      { id: 30 },
      { id: 40 },
      { id: 35 },
      { id: 11 },
    ];
    const model1 = ref(undefined);
    const model2 = ref(11);
    const model3 = ref(undefined);
    
    return {
      data,
      model1,
      model2,
      model3,
    };
  },
};`}}var O={name:`PageSliderData`,components:{ASlider:f,AlohaExample:d},setup(){let e=[{id:1},{id:1},{id:1},{id:0},{id:1},{id:2},{id:3},{id:5},{id:7},{id:4},{id:6},{id:10},{id:11},{id:15},{id:19},{id:23},{id:30},{id:40},{id:35},{id:11}],t=s(void 0),n=s(11),r=s(void 0),{codeHtml:i}=E(),{codeJs:a}=D();return{codeHtml:i,codeJs:a,data:e,model1:t,model2:n,model3:r}}},k={class:`a_mt_2`},A={class:`a_mt_2`},j={class:`a_mt_2`};function M(e,t,n,s,d,f){let p=c(`a-slider`),m=c(`aloha-example`);return o(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SLIDER_GROUP_DATA_HEADER_`,description:`_A_SLIDER_GROUP_DATA_DESCRIPTION_`,props:[`data`,`key-id`]},{default:l(()=>[u(p,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,data:e.data,"key-id":`id`,label:`_A_SLIDER_BASIC_LABEL_`},null,8,[`modelValue`,`data`]),a(`div`,k,`model1: `+r(e.model1),1),u(p,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,data:e.data,extra:{max:30,min:10},max:30,min:10,"key-id":`id`,label:`_A_SLIDER_BASIC_LABEL_{{max}}_{{min}}_`},null,8,[`modelValue`,`data`]),a(`div`,A,`model2: `+r(e.model2),1),u(p,{modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,data:e.data,extra:{max:30,min:10},max:30,min:10,range:!0,"key-id":`id`,label:`_A_SLIDER_RANGE_LABEL_{{max}}_{{min}}_`},null,8,[`modelValue`,`data`]),a(`div`,j,`model3: `+r(e.model3),1)]),_:1},8,[`code-html`,`code-js`])}var N=p(O,[[`render`,M]]);function P(){return{codeHtml:`<a-slider
  v-model="model"
  errors="Aloha"
  label="_A_SLIDER_BASIC_LABEL_"
></a-slider>`}}function F(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PageInputErrors",
  components: {
    ASlider,
  },
  setup() {
    const model = ref(20);
    
    return {
      model,
    };
  },
};`}}var I={name:`PageSliderErrors`,components:{ASlider:f,AlohaExample:d},setup(){let e=s(10),{codeHtml:t}=P(),{codeJs:n}=F();return{codeHtml:t,codeJs:n,model:e}}};function L(e,t,n,r,a,s){let d=c(`a-slider`),f=c(`aloha-example`);return o(),i(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERRORS_HEADER_`,description:`_A_UI_GROUP_ERRORS_DESCRIPTION_`,props:[`errors`]},{default:l(()=>[u(d,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,errors:`Aloha`,label:`_A_SLIDER_BASIC_LABEL_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var R=p(I,[[`render`,L]]);function z(){return{codeHtml:`<a-slider
  v-model="model"
  help-text="Aloha"
  label="_A_SLIDER_BASIC_LABEL_"
></a-slider>`}}function B(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PageSliderHelpText",
  components: {
    ASlider,
  },
  setup() {
    const model = ref(20);
    
    return {
      model,
    };
  },
};`}}var V={name:`PageSliderHelpText`,components:{ASlider:f,AlohaExample:d},setup(){let e=s(20),{codeHtml:t}=z(),{codeJs:n}=B();return{codeHtml:t,codeJs:n,model:e}}};function H(e,t,n,r,a,s){let d=c(`a-slider`),f=c(`aloha-example`);return o(),i(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_HELP_TEXT_HEADER_`,description:`_A_UI_GROUP_HELP_TEXT_DESCRIPTION_`,props:[`help-text`]},{default:l(()=>[u(d,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"help-text":`Aloha`,label:`_A_SLIDER_BASIC_LABEL_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var U=p(V,[[`render`,H]]);function W(){return{codeHtml:`<a-slider
  v-model="model"
  label="_A_SLIDER_BASIC_LABEL_"
  label-description="Aloha"
></a-slider>`}}function G(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PageSliderLabelDescription",
  components: {
    ASlider,
  },
  setup() {
    const model = ref(60);
    
    return {
      model,
    };
  },
};`}}var K={name:`PageSliderLabelDescription`,components:{ASlider:f,AlohaExample:d},setup(){let e=s(60),{codeHtml:t}=W(),{codeJs:n}=G();return{codeHtml:t,codeJs:n,model:e}}};function q(e,t,n,r,a,s){let d=c(`a-slider`),f=c(`aloha-example`);return o(),i(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:l(()=>[u(d,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_SLIDER_BASIC_LABEL_`,"label-description":`Aloha`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var J=p(K,[[`render`,q]]);function Y(){return{codeHtml:`<a-slider
  v-model="model1"
  :extra="{ max: 40, min: 10, step: 2 }"
  :max="40"
  :min="10"
  :step="2"
  label="_A_SLIDER_BASIC_LABEL_{{max}}_{{min}}_{{step}}_"
></a-slider>
<div>model1: {{ model1 }}</div>
<a-slider
  v-model="model2"
  :extra="{ max: 50, min: -10, step: 10 }"
  :max="50"
  :min="-10"
  :step="10"
  label="_A_SLIDER_BASIC_LABEL_{{max}}_{{min}}_{{step}}_"
></a-slider>
<div>model2: {{ model2 }}</div>
<a-slider
  v-model="model3"
  :extra="{ max: 40, min: 20, step: 4 }"
  :max="40"
  :min="20"
  :range="true"
  :step="4"
  label="_A_SLIDER_RANGE_LABEL_{{max}}_{{min}}_{{step}}_"
></a-slider>
<div>model3: {{ model3 }}</div>`}}function X(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PageSliderMinMax",
  components: {
    ASlider,
  },
  setup() {
    const model1 = ref(30);
    const model2 = ref(-1);
    const model3 = ref([20, 40]);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var Z={name:`PageSliderMinMax`,components:{ASlider:f,AlohaExample:d},setup(){let e=s(30),t=s(-1),n=s([20,40]),{codeHtml:r}=Y(),{codeJs:i}=X();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}},Q={class:`a_mt_2`},te={class:`a_mt_2`},ne={class:`a_mt_2`};function re(e,t,n,s,d,f){let p=c(`a-slider`),m=c(`aloha-example`);return o(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SLIDER_GROUP_MIN_MAX_STEP_HEADER_`,description:`_A_SLIDER_GROUP_MIN_MAX_STEP_DESCRIPTION_`,props:[`min`,`max`,`step`]},{default:l(()=>[u(p,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,extra:{max:100,min:0,step:.1},max:100,min:0,step:.1,label:`_A_SLIDER_BASIC_LABEL_{{max}}_{{min}}_{{step}}_`},null,8,[`modelValue`]),a(`div`,Q,`model1: `+r(e.model1),1),u(p,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,extra:{max:50,min:-10,step:10},max:50,min:-10,step:10,label:`_A_SLIDER_BASIC_LABEL_{{max}}_{{min}}_{{step}}_`},null,8,[`modelValue`]),a(`div`,te,`model2: `+r(e.model2),1),u(p,{modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,extra:{max:40,min:20,step:4},max:40,min:20,range:!0,step:4,label:`_A_SLIDER_RANGE_LABEL_{{max}}_{{min}}_{{step}}_`},null,8,[`modelValue`]),a(`div`,ne,`model3: `+r(e.model3),1)]),_:1},8,[`code-html`,`code-js`])}var ie=p(Z,[[`render`,re]]);function ae(){return{codeHtml:`<a-slider
  v-model="model1"
  :range="true"
  label="_A_SLIDER_BASIC_LABEL_"
></a-slider>
<div>model1: {{ model1 }}</div>
<a-slider
  v-model="model2"
  :range="true"
  label="_A_SLIDER_BASIC_LABEL_"
></a-slider>
<div>model2: {{ model2 }}</div>
<a-slider
  v-model="model3"
  :range="true"
  label="_A_SLIDER_BASIC_LABEL_"
></a-slider>
<div>model3: {{ model3 }}</div>
<a-slider
  v-model="model4"
  :disabled="true"
  :range="true"
  label="_A_SLIDER_DISABLED_LABEL_"
></a-slider>`}}function oe(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PageSliderRange",
  components: {
    ASlider,
  },
  setup() {
    const model1 = ref([]);
    const model2 = ref([0]);
    const model3 = ref([0, 20]);
    const model4 = ref([4, 50]);
    
    return {
      model1,
      model2,
      model3,
      model4,
    };
  },
};`}}var se={name:`PageSliderRange`,components:{ASlider:f,AlohaExample:d},setup(){let e=s([]),t=s([0]),n=s([0,20]),r=s([4,50]),{codeHtml:i}=ae(),{codeJs:a}=oe();return{codeHtml:i,codeJs:a,model1:e,model2:t,model3:n,model4:r}}},ce={class:`a_mt_2`},le={class:`a_mt_2`},ue={class:`a_mt_2`};function de(e,t,n,s,d,f){let p=c(`a-slider`),m=c(`aloha-example`);return o(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SLIDER_GROUP_RANGE_HEADER_`,description:`_A_SLIDER_GROUP_RANGE_DESCRIPTION_`,props:[`range`]},{default:l(()=>[u(p,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,range:!0,label:`_A_SLIDER_BASIC_LABEL_`},null,8,[`modelValue`]),a(`div`,ce,`model1: `+r(e.model1),1),u(p,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,range:!0,label:`_A_SLIDER_BASIC_LABEL_`},null,8,[`modelValue`]),a(`div`,le,`model2: `+r(e.model2),1),u(p,{modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,range:!0,label:`_A_SLIDER_BASIC_LABEL_`},null,8,[`modelValue`]),a(`div`,ue,`model3: `+r(e.model3),1),u(p,{modelValue:e.model4,"onUpdate:modelValue":t[3]||=t=>e.model4=t,disabled:!0,range:!0,label:`_A_SLIDER_DISABLED_LABEL_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var fe=p(se,[[`render`,de]]);function pe(){return{codeHtml:`<a-slider
  v-model="model1"
  :max="20"
  :min="10"
  :show-stops="false"
  label="_A_SLIDER_LABEL_NOT_SHOW_STOPS_"
></a-slider>
<a-slider
  v-model="model2"
  :max="20"
  :min="10"
  :show-stops="true"
  label="_A_SLIDER_LABEL_SHOW_STOPS_"
></a-slider>`}}function me(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PageSliderStops",
  components: {
    ASlider,
  },
  setup() {
    const model1 = ref(11);
    const model2 = ref(11);
    
    return {
      model1,
      model2
    };
  },
};`}}var he={name:`PageSliderStops`,components:{ASlider:f,AlohaExample:d},setup(){let e=s(11),t=s(11),{codeHtml:n}=pe(),{codeJs:r}=me();return{codeHtml:n,codeJs:r,model1:e,model2:t}}};function ge(e,t,n,r,a,s){let d=c(`a-slider`),f=c(`aloha-example`);return o(),i(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_SHOW_STOPS_HEADER_`,description:`_A_UI_GROUP_SHOW_STOPS_DESCRIPTION_`,props:[`show-stops`]},{default:l(()=>[u(d,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,max:20,min:10,"show-stops":!1,label:`_A_SLIDER_LABEL_NOT_SHOW_STOPS_`},null,8,[`modelValue`]),u(d,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,max:20,min:10,"show-stops":!0,label:`_A_SLIDER_LABEL_SHOW_STOPS_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var _e=p(he,[[`render`,ge]]);function ve(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_3 a_column_6_tablet a_column_12_mobile">
    <a-slider
      v-model="model1"
      :max="20"
      :vertical="true"
      height="200px"
      label="_A_SLIDER_LABEL_NOT_SHOW_STOPS_"
    ></a-slider>
    <div>model1 {{ model1 }}</div>
  </div>
  <div class="a_column a_column_3 a_column_6_tablet a_column_12_mobile">
    <a-slider
      v-model="model2"
      :max="10"
      :show-stops="true"
      :vertical="true"
      height="200px"
      label="_A_SLIDER_LABEL_SHOW_STOPS_"
    ></a-slider>
    <div>model2 {{ model2 }}</div>
  </div>
  <div class="a_column a_column_3 a_column_6_tablet a_column_12_mobile">
    <a-slider
      v-model="model3"
      :extra="{ min: 10, max: 40 }"
      :max="40"
      :min="10"
      :range="true"
      :vertical="true"
      height="200px"
      label="_A_SLIDER_RANGE_LABEL_{{max}}_{{min}}_"
    ></a-slider>
    <div>model3 {{ model3 }}</div>
  </div>
</div>`}}function ye(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASlider,
} from "aloha-vue";
    
export default {
  name: "PageSliderVertical",
  components: {
    ASlider,
  },
  setup() {
    const model1 = ref(0);
    const model2 = ref(0);
    const model3 = ref(0);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var be={name:`PageSliderVertical`,components:{ASlider:f,AlohaExample:d},setup(){let e=s(0),t=s(0),n=s(0),{codeHtml:r}=ve(),{codeJs:i}=ye();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}},$={class:`a_columns a_columns_count_12`},xe={class:`a_column a_column_3 a_column_6_tablet a_column_12_mobile`},Se={class:`a_column a_column_3 a_column_6_tablet a_column_12_mobile`},Ce={class:`a_column a_column_3 a_column_6_tablet a_column_12_mobile`};function we(e,t,n,s,d,f){let p=c(`a-slider`),m=c(`aloha-example`);return o(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_SHOW_STOPS_HEADER_`,description:`_A_UI_GROUP_SHOW_STOPS_DESCRIPTION_`,props:[`vertical`,`height`]},{default:l(()=>[a(`div`,$,[a(`div`,xe,[u(p,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,max:20,vertical:!0,height:`200px`,label:`_A_SLIDER_LABEL_NOT_SHOW_STOPS_`},null,8,[`modelValue`]),a(`div`,null,`model1 `+r(e.model1),1)]),a(`div`,Se,[u(p,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,max:10,"show-stops":!0,vertical:!0,height:`200px`,label:`_A_SLIDER_LABEL_SHOW_STOPS_`},null,8,[`modelValue`]),a(`div`,null,`model2 `+r(e.model2),1)]),a(`div`,Ce,[u(p,{modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,extra:{min:10,max:40},max:40,min:10,range:!0,vertical:!0,height:`200px`,label:`_A_SLIDER_RANGE_LABEL_{{max}}_{{min}}_`},null,8,[`modelValue`]),a(`div`,null,`model3 `+r(e.model3),1)])])]),_:1},8,[`code-html`,`code-js`])}var Te=p(be,[[`render`,we]]);function Ee(){let e=n(()=>h({placeholder:`_A_SLIDER_COMPONENT_NAME_`}));return{pageTitle:n(()=>`ASlider${e.value?` (${e.value})`:``}`)}}var De={name:`PageSlider`,components:{AlohaTranslationVisibilityExample:t,AlohaPage:e,ATranslation:m,PageSliderBasic:x,PageSliderChange:T,PageSliderData:N,PageSliderErrors:R,PageSliderHelpText:U,PageSliderLabelDescription:J,PageSliderMinMax:ie,PageSliderRange:fe,PageSliderStops:_e,PageSliderVertical:Te},setup(){let{pageTitle:e}=Ee();return{pageTitle:e}}};function Oe(e,t,n,r,a,s){let d=c(`a-translation`),f=c(`aloha-translation-visibility-example`),p=c(`page-slider-basic`),m=c(`page-slider-change`),h=c(`page-slider-help-text`),g=c(`page-slider-errors`),_=c(`page-slider-label-description`),v=c(`page-slider-range`),y=c(`page-slider-min-max`),b=c(`page-slider-data`),x=c(`page-slider-stops`),S=c(`page-slider-vertical`),C=c(`aloha-table-css-vars`),w=c(`aloha-page`);return o(),i(w,{"page-title":e.pageTitle},{body:l(()=>[u(d,{tag:`p`,html:`_A_SLIDER_COMPONENT_DESCRIPTION_`}),u(f,{"component-name":`ASlider`,"is-field":!0}),u(p),u(m),u(h),u(g),u(_),u(v),u(y),u(b),u(x),u(S),u(C,{files:`components/ui/ASlider`})]),_:1},8,[`page-title`])}var ke=p(De,[[`render`,Oe]]);export{ke as default};