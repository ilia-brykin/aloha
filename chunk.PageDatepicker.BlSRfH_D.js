import{t as e}from"./chunk.AlohaPage.BrNyOHU6.js";import{t}from"./chunk.AlohaTableProps.D9-DDKtY.js";import{t as n}from"./chunk.AlohaTableTranslate.BQqaHkeI.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.1O7IAKE-.js";import{Jt as i,Kt as a,Qt as o,Xt as s,Yt as c,_n as l,hn as u,jn as d,pn as f,tn as p,wn as m,xn as h}from"./chunk.vendor.DfDYYihs.js";import{t as g}from"./chunk.AlohaExample.j9Vizbxj.js";import{J as _}from"./chunk.AFieldset.BsC6a8KH.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as y,t as b}from"./chunk.ATranslation.C7PPB2JP.js";function x(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model1"
      label="_PAGE_DATEPICKER_LBL_INPUT_1_"
    ></a-datepicker>
    <div>model1: {{ model1 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model2"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_INPUT_2_"
    ></a-datepicker>
    <div>model2: {{ model2 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model3"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_INPUT_3_"
    ></a-datepicker>
    <div>model3: {{ model3 }}</div>
  </div>
</div>`}}function S(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepicker,
} from "aloha-vue";
    
export default {
  name: "PageDatepickerBasic",
  components: {
    ADatepicker,
  },
  setup() {
    const model1 = ref("2022-10-18");
    const model2 = ref("2023-12-12");
    const model3 = ref(undefined);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var C={name:`PageDatepickerBasic`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(`2022-10-18`),t=m(`2023-12-12`),n=m(void 0),{codeHtml:r}=x(),{codeJs:i}=S();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}},w={class:`a_columns a_columns_count_12`},T={class:`a_column a_column_6 a_columns_count_12_touch`},E={class:`a_columns a_columns_count_12`},D={class:`a_column a_column_6 a_columns_count_12_touch`},ee={class:`a_columns a_columns_count_12`},te={class:`a_column a_column_6 a_columns_count_12_touch`};function O(e,t,n,r,i,a){let o=l(`a-datepicker`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:h(()=>[c(`div`,w,[c(`div`,T,[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,label:`_PAGE_DATEPICKER_LBL_INPUT_1_`},null,8,[`modelValue`]),c(`div`,null,`model1: `+d(e.model1),1)])]),c(`div`,E,[c(`div`,D,[p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,label:`_PAGE_DATEPICKER_LBL_INPUT_2_`},null,8,[`modelValue`]),c(`div`,null,`model2: `+d(e.model2),1)])]),c(`div`,ee,[c(`div`,te,[p(o,{class:`a_mt_3`,modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,label:`_PAGE_DATEPICKER_LBL_INPUT_3_`},null,8,[`modelValue`]),c(`div`,null,`model3: `+d(e.model3),1)])])]),_:1},8,[`code-html`,`code-js`])}var k=v(C,[[`render`,O]]);function A(){return{codeHtml:`<a-datepicker
  v-model="model"
  :error-icon="errorIcon"
  errors="Aloha"
  label="Datepicker"
></a-datepicker>`}}function j(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepicker,
} from "aloha-vue";
    
export default {
  name: "PageDatepickerErrorIcon",
  components: {
    ADatepicker,
  },
  setup() {
    const model = ref("2022-10-18");
    const errorIcon = "<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"16\\" height=\\"16\\" fill=\\"currentColor\\" viewBox=\\"0 0 16 16\\"><path d=\\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2\\"/></svg>";
    
    return {
      errorIcon,
      model,
    };
  },
};`}}var M={name:`PageDatepickerErrorIcon`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(`2022-10-18`),{codeHtml:t}=A(),{codeJs:n}=j();return{codeHtml:t,codeJs:n,errorIcon:`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/></svg>`,model:e}}};function N(e,t,n,r,i,a){let o=l(`a-datepicker`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERROR_ICON_HEADER_`,description:`_A_UI_GROUP_ERROR_ICON_DESCRIPTION_`,props:[`errors`,`error-icon`]},{default:h(()=>[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"error-icon":e.errorIcon,errors:`Aloha`,label:`Datepicker`},null,8,[`modelValue`,`error-icon`])]),_:1},8,[`code-html`,`code-js`])}var P=v(M,[[`render`,N]]);function F(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model"
      label-position="top"
      label-description="_PAGE_DATEPICKER_TXT_ALOHA_"
      label="_PAGE_DATEPICKER_LBL_TYPE_DATE_"
    ></a-datepicker>
  </div>
</div>
`}}function I(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepicker,
} from "aloha-vue";
    
export default {
  name: "PageDatepickerLabelDescription",
  components: {
    ADatepicker,
  },
  setup() {
    const model = ref(undefined);
    
    return {
      model,
    };
  },
};`}}var L={name:`PageDatepickerLabelDescription`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(void 0),{codeHtml:t}=F(),{codeJs:n}=I();return{codeHtml:t,codeJs:n,model:e}}},R={class:`a_columns a_columns_count_12`},z={class:`a_column a_column_6 a_columns_count_12_touch`};function B(e,t,n,r,i,a){let o=l(`a-datepicker`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`,`label-position`]},{default:h(()=>[c(`div`,R,[c(`div`,z,[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,"label-position":`top`,"label-description":`_PAGE_DATEPICKER_TXT_ALOHA_`,label:`_PAGE_DATEPICKER_LBL_TYPE_DATE_`},null,8,[`modelValue`])])])]),_:1},8,[`code-html`,`code-js`])}var V=v(L,[[`render`,B]]);function H(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div
    v-for="position in labelPositions"
    :key="position"
    class="a_column a_column_4 a_columns_count_12_touch"
  >
    <a-datepicker
      v-model="model"
      :label="\`label-position: \${ position }\`"
      :label-position="position"
    ></a-datepicker>
  </div>
</div>
<div>model: {{ model }}</div>`}}function U(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADatepicker,
} from "aloha-vue";

export default {
  name: "PageDatepickerLabelPosition",
  components: {
    ADatepicker,
  },
  setup() {
    const model = ref("2022-10-18");
    const labelPositions = ["float", "inset", "top"];

    return {
      labelPositions,
      model,
    };
  },
};`}}var W={name:`PageDatepickerLabelPosition`,components:{AlohaExample:g,ADatepicker:_},setup(){let e=m(`2022-10-18`),t=[`float`,`inset`,`top`],{codeHtml:n}=H(),{codeJs:r}=U();return{codeHtml:n,codeJs:r,labelPositions:t,model:e}}},G={class:`a_columns a_columns_count_12`};function K(e,t,n,r,i,m){let g=l(`a-datepicker`),_=l(`aloha-example`);return f(),s(_,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_LABEL_POSITION_HEADER_`,description:`_A_UI_LABEL_POSITION_DESCRIPTION_`,props:[`label-position`]},{default:h(()=>[c(`div`,G,[(f(!0),o(a,null,u(e.labelPositions,n=>(f(),o(`div`,{class:`a_column a_column_4 a_columns_count_12_touch`,key:n},[p(g,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`label-position: ${n}`,"label-position":n},null,8,[`modelValue`,`label`,`label-position`])]))),128))]),c(`div`,null,`model: `+d(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var q=v(W,[[`render`,K]]);function J(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model1"
      :min-date="dateYesterday"
      label="_PAGE_DATEPICKER_LBL_WITH_MIN_DATE_"
      type="date"
    ></a-datepicker>
    <div>model1: {{ model1 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model2"
      :max-date="dateTomorrow"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_WITH_MAX_DATE_"
      type="date"
    ></a-datepicker>
    <div>model2: {{ model2 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model3"
      :max-date="dateTomorrow"
      :min-date="dateTomorrow"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_WITH_MIN_AND_MAX_DATE_"
      type="date"
    ></a-datepicker>
    <div>model3: {{ model3 }}</div>
  </div>
</div>`}}function Y(){return{codeJs:`import {
  computed,
  ref,
} from "vue";

import { 
  ADatepicker,
} from "aloha-vue";
    
export default {
  name: "PageDatepickerMaxMinDate",
  components: {
    ADatepicker,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);
    const model3 = ref(undefined);

    const dateYesterday = computed(() => {
      const date = new Date();
      date.setDate(date.getDate() - 1);

      return date.toISOString();
    });

    const dateTomorrow = computed(() => {
      const date = new Date();
      date.setDate(date.getDate() + 1);

      return date.toISOString();
    });
    
    return {
      dateTomorrow,
      dateYesterday,
      model1,
      model2,
      model3,
    };
  },
};`}}var X={name:`PageDatepickerMaxMinDate`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(void 0),t=m(void 0),n=m(void 0),r=i(()=>{let e=new Date;return e.setDate(e.getDate()-1),e.toISOString()}),a=i(()=>{let e=new Date;return e.setDate(e.getDate()+1),e.toISOString()}),{codeHtml:o}=J(),{codeJs:s}=Y();return{codeHtml:o,codeJs:s,dateTomorrow:a,dateYesterday:r,model1:e,model2:t,model3:n}}},Z={class:`a_columns a_columns_count_12`},Q={class:`a_column a_column_6 a_columns_count_12_touch`},ne={class:`a_columns a_columns_count_12`},re={class:`a_column a_column_6 a_columns_count_12_touch`},ie={class:`a_columns a_columns_count_12`},ae={class:`a_column a_column_6 a_columns_count_12_touch`};function oe(e,t,n,r,i,a){let o=l(`a-datepicker`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_MAX_MIN_DATE_HEADER_`,description:`_PAGE_DATEPICKER_MAX_MIN_DATE_DESCRIPTION_`,props:[`max-date`,`min-date`]},{default:h(()=>[c(`div`,Z,[c(`div`,Q,[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"min-date":e.dateYesterday,label:`_PAGE_DATEPICKER_LBL_WITH_MIN_DATE_`,type:`date`},null,8,[`modelValue`,`min-date`]),c(`div`,null,`model1: `+d(e.model1),1)])]),c(`div`,ne,[c(`div`,re,[p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,"max-date":e.dateTomorrow,label:`_PAGE_DATEPICKER_LBL_WITH_MAX_DATE_`,type:`date`},null,8,[`modelValue`,`max-date`]),c(`div`,null,`model2: `+d(e.model2),1)])]),c(`div`,ie,[c(`div`,ae,[p(o,{class:`a_mt_3`,modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,"max-date":e.dateTomorrow,"min-date":e.dateTomorrow,label:`_PAGE_DATEPICKER_LBL_WITH_MIN_AND_MAX_DATE_`,type:`date`},null,8,[`modelValue`,`max-date`,`min-date`]),c(`div`,null,`model3: `+d(e.model3),1)])])]),_:1},8,[`code-html`,`code-js`])}var se=v(X,[[`render`,oe]]);function ce(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelDate"
      label="_PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_DATE_"
      type="date"
    ></a-datepicker>
    <div>modelDate: {{ modelDate }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelTimeHour"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_TIME_HOUR_"
      time-precision="hour"
      type="time"
    ></a-datepicker>
    <div>modelTimeHour: {{ modelTimeHour }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelTimeMinute"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_TIME_MINUTE_"
      time-precision="minute"
      type="time"
    ></a-datepicker>
    <div>modelTimeMinute: {{ modelTimeMinute }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelDatetimeSecond"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_DATETIME_SECOND_"
      time-precision="second"
      type="datetime"
    ></a-datepicker>
    <div>modelDatetimeSecond: {{ modelDatetimeSecond }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelOverride"
      :placeholders-default="placeholdersCustom"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_OVERRIDE_"
      time-precision="minute"
      type="datetime"
    ></a-datepicker>
    <div>modelOverride: {{ modelOverride }}</div>
  </div>
</div>`}}function le(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADatepicker,
} from "aloha-vue";

export default {
  name: "PageDatepickerPlaceholderDefault",
  components: {
    ADatepicker,
  },
  setup() {
    const modelDate = ref(undefined);
    const modelTimeHour = ref(undefined);
    const modelTimeMinute = ref(undefined);
    const modelDatetimeSecond = ref(undefined);
    const modelOverride = ref(undefined);

    const placeholdersCustom = {
      datetimeMinute: "_PAGE_DATEPICKER_PLACEHOLDER_CUSTOM_DATETIME_MINUTE_",
      timeMinute: "_PAGE_DATEPICKER_PLACEHOLDER_CUSTOM_TIME_MINUTE_",
    };
    
    return {
      modelDate,
      modelTimeHour,
      modelTimeMinute,
      modelDatetimeSecond,
      modelOverride,
      placeholdersCustom,
    };
  },
};`}}var ue={name:`PageDatepickerPlaceholderDefault`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(void 0),t=m(void 0),n=m(void 0),r=m(void 0),i=m(void 0),a={datetimeMinute:`_PAGE_DATEPICKER_PLACEHOLDER_CUSTOM_DATETIME_MINUTE_`,timeMinute:`_PAGE_DATEPICKER_PLACEHOLDER_CUSTOM_TIME_MINUTE_`},{codeHtml:o}=ce(),{codeJs:s}=le();return{codeHtml:o,codeJs:s,modelDate:e,modelTimeHour:t,modelTimeMinute:n,modelDatetimeSecond:r,modelOverride:i,placeholdersCustom:a}}},de={class:`a_columns a_columns_count_12`},fe={class:`a_column a_column_6 a_columns_count_12_touch`},pe={class:`a_columns a_columns_count_12`},me={class:`a_column a_column_6 a_columns_count_12_touch`},he={class:`a_columns a_columns_count_12`},ge={class:`a_column a_column_6 a_columns_count_12_touch`},_e={class:`a_columns a_columns_count_12`},ve={class:`a_column a_column_6 a_columns_count_12_touch`},ye={class:`a_columns a_columns_count_12`},be={class:`a_column a_column_6 a_columns_count_12_touch`};function xe(e,t,n,r,i,a){let o=l(`a-datepicker`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_PLACEHOLDER_DEFAULT_HEADER_`,description:`_PAGE_DATEPICKER_PLACEHOLDER_DEFAULT_DESCRIPTION_`,props:[`placeholder`,`placeholders-default`,`type`,`time-precision`]},{default:h(()=>[c(`div`,de,[c(`div`,fe,[p(o,{modelValue:e.modelDate,"onUpdate:modelValue":t[0]||=t=>e.modelDate=t,label:`_PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_DATE_`,type:`date`},null,8,[`modelValue`]),c(`div`,null,`modelDate: `+d(e.modelDate),1)])]),c(`div`,pe,[c(`div`,me,[p(o,{class:`a_mt_3`,modelValue:e.modelTimeHour,"onUpdate:modelValue":t[1]||=t=>e.modelTimeHour=t,label:`_PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_TIME_HOUR_`,"time-precision":`hour`,type:`time`},null,8,[`modelValue`]),c(`div`,null,`modelTimeHour: `+d(e.modelTimeHour),1)])]),c(`div`,he,[c(`div`,ge,[p(o,{class:`a_mt_3`,modelValue:e.modelTimeMinute,"onUpdate:modelValue":t[2]||=t=>e.modelTimeMinute=t,label:`_PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_TIME_MINUTE_`,"time-precision":`minute`,type:`time`},null,8,[`modelValue`]),c(`div`,null,`modelTimeMinute: `+d(e.modelTimeMinute),1)])]),c(`div`,_e,[c(`div`,ve,[p(o,{class:`a_mt_3`,modelValue:e.modelDatetimeSecond,"onUpdate:modelValue":t[3]||=t=>e.modelDatetimeSecond=t,label:`_PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_DATETIME_SECOND_`,"time-precision":`second`,type:`datetime`},null,8,[`modelValue`]),c(`div`,null,`modelDatetimeSecond: `+d(e.modelDatetimeSecond),1)])]),c(`div`,ye,[c(`div`,be,[p(o,{class:`a_mt_3`,modelValue:e.modelOverride,"onUpdate:modelValue":t[4]||=t=>e.modelOverride=t,"placeholders-default":e.placeholdersCustom,label:`_PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_OVERRIDE_`,"time-precision":`minute`,type:`datetime`},null,8,[`modelValue`,`placeholders-default`]),c(`div`,null,`modelOverride: `+d(e.modelOverride),1)])])]),_:1},8,[`code-html`,`code-js`])}var Se=v(ue,[[`render`,xe]]);function Ce(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model1"
      label="_PAGE_DATEPICKER_LBL_RANGE_DATE_"
      :range="true"
      type="date"
    ></a-datepicker>
    <div>model1: {{ model1 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model2"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_RANGE_DATETIME_"
      :range="true"
      range-separator="–"
      time-precision="minute"
      type="datetime"
    ></a-datepicker>
    <div>model2: {{ model2 }}</div>
  </div>
</div>`}}function we(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADatepicker,
} from "aloha-vue";

export default {
  name: "PageDatepickerRange",
  components: {
    ADatepicker,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(["2026-03-02T09:00", "2026-03-06T17:30"]);

    return {
      model1,
      model2,
    };
  },
};`}}var Te={name:`PageDatepickerRange`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(void 0),t=m([`2026-03-02T09:00`,`2026-03-06T17:30`]),{codeHtml:n}=Ce(),{codeJs:r}=we();return{codeHtml:n,codeJs:r,model1:e,model2:t}}},Ee={class:`a_columns a_columns_count_12`},De={class:`a_column a_column_6 a_columns_count_12_touch`},Oe={class:`a_columns a_columns_count_12`},ke={class:`a_column a_column_6 a_columns_count_12_touch`};function Ae(e,t,n,r,i,a){let o=l(`a-datepicker`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_DESCRIPTION_`,props:[`range`,`range-separator`]},{default:h(()=>[c(`div`,Ee,[c(`div`,De,[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,label:`_PAGE_DATEPICKER_LBL_RANGE_DATE_`,range:!0,type:`date`},null,8,[`modelValue`]),c(`div`,null,`model1: `+d(e.model1),1)])]),c(`div`,Oe,[c(`div`,ke,[p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,label:`_PAGE_DATEPICKER_LBL_RANGE_DATETIME_`,range:!0,"range-separator":`–`,"time-precision":`minute`,type:`datetime`},null,8,[`modelValue`]),c(`div`,null,`model2: `+d(e.model2),1)])])]),_:1},8,[`code-html`,`code-js`])}var je=v(Te,[[`render`,Ae]]);function Me(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model1"
      label="_PAGE_DATEPICKER_LBL_RANGE_SHORTCUTS_DEFAULT_"
      :range="true"
    ></a-datepicker>
    <div>model1: {{ model1 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model2"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_RANGE_SHORTCUTS_CUSTOM_"
      :range="true"
      :shortcuts="shortcuts"
    ></a-datepicker>
    <div>model2: {{ model2 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model3"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_RANGE_SHORTCUTS_NONE_"
      :range="true"
      :shortcuts="false"
    ></a-datepicker>
    <div>model3: {{ model3 }}</div>
  </div>
</div>`}}function Ne(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADatepicker,
} from "aloha-vue";

export default {
  name: "PageDatepickerRangeShortcuts",
  components: {
    ADatepicker,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref(undefined);
    const model3 = ref(undefined);

    const NOW = new Date();
    const YEAR = NOW.getFullYear();
    const MONTH = NOW.getMonth();
    // text is a key of the translation or a text, start and end are the range
    const shortcuts = [
      {
        text: "_PAGE_DATEPICKER_SHORTCUT_THIS_MONTH_",
        start: new Date(YEAR, MONTH, 1),
        end: new Date(YEAR, MONTH + 1, 0),
      },
      {
        text: "_PAGE_DATEPICKER_SHORTCUT_LAST_MONTH_",
        start: new Date(YEAR, MONTH - 1, 1),
        end: new Date(YEAR, MONTH, 0),
      },
      {
        text: "_PAGE_DATEPICKER_SHORTCUT_THIS_YEAR_",
        start: new Date(YEAR, 0, 1),
        end: new Date(YEAR, 11, 31),
      },
    ];

    return {
      model1,
      model2,
      model3,
      shortcuts,
    };
  },
};`}}var Pe={name:`PageDatepickerRangeShortcuts`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(void 0),t=m(void 0),n=m(void 0),r=new Date,i=r.getFullYear(),a=r.getMonth(),o=[{text:`_PAGE_DATEPICKER_SHORTCUT_THIS_MONTH_`,start:new Date(i,a,1),end:new Date(i,a+1,0)},{text:`_PAGE_DATEPICKER_SHORTCUT_LAST_MONTH_`,start:new Date(i,a-1,1),end:new Date(i,a,0)},{text:`_PAGE_DATEPICKER_SHORTCUT_THIS_YEAR_`,start:new Date(i,0,1),end:new Date(i,11,31)}],{codeHtml:s}=Me(),{codeJs:c}=Ne();return{codeHtml:s,codeJs:c,model1:e,model2:t,model3:n,shortcuts:o}}},Fe={class:`a_columns a_columns_count_12`},Ie={class:`a_column a_column_6 a_columns_count_12_touch`},Le={class:`a_columns a_columns_count_12`},Re={class:`a_column a_column_6 a_columns_count_12_touch`},ze={class:`a_columns a_columns_count_12`},Be={class:`a_column a_column_6 a_columns_count_12_touch`};function Ve(e,t,n,r,i,a){let o=l(`a-datepicker`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_RANGE_SHORTCUTS_HEADER_`,description:`_PAGE_DATEPICKER_RANGE_SHORTCUTS_DESCRIPTION_`,props:[`shortcuts`]},{default:h(()=>[c(`div`,Fe,[c(`div`,Ie,[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,label:`_PAGE_DATEPICKER_LBL_RANGE_SHORTCUTS_DEFAULT_`,range:!0},null,8,[`modelValue`]),c(`div`,null,`model1: `+d(e.model1),1)])]),c(`div`,Le,[c(`div`,Re,[p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,label:`_PAGE_DATEPICKER_LBL_RANGE_SHORTCUTS_CUSTOM_`,range:!0,shortcuts:e.shortcuts},null,8,[`modelValue`,`shortcuts`]),c(`div`,null,`model2: `+d(e.model2),1)])]),c(`div`,ze,[c(`div`,Be,[p(o,{class:`a_mt_3`,modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,label:`_PAGE_DATEPICKER_LBL_RANGE_SHORTCUTS_NONE_`,range:!0,shortcuts:!1},null,8,[`modelValue`]),c(`div`,null,`model3: `+d(e.model3),1)])])]),_:1},8,[`code-html`,`code-js`])}var He=v(Pe,[[`render`,Ve]]);function Ue(){return{codeHtml:`<a-datepicker
  :model-value="model1"
  :readonly="true"
  label="_PAGE_DATEPICKER_LBL_INPUT_1_"
></a-datepicker>
<a-datepicker
  :model-value="model2"
  :readonly="true"
  class="a_mt_3"
  label="_PAGE_DATEPICKER_LBL_INPUT_2_"
></a-datepicker>
<a-datepicker
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="_PAGE_DATEPICKER_LBL_INPUT_3_"
></a-datepicker>
<a-datepicker
  :model-value="model3"
  :readonly="true"
  class="a_mt_3"
  label="_PAGE_DATEPICKER_LBL_INPUT_4_"
  readonly-default="-"
  help-text="_PAGE_DATEPICKER_TXT_ALOHA_"
></a-datepicker>`}}function We(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepicker,
} from "aloha-vue";
    
export default {
  name: "PageDatepickerReadonly",
  components: {
    ADatepicker,
  },
  setup() {
    const model1 = ref("2022-10-18");
    const model2 = ref("2023-12-12");
    const model3 = ref(undefined);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var Ge={name:`PageDatepickerReadonly`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(`2022-10-18`),t=m(`2023-12-12`),n=m(void 0),{codeHtml:r}=Ue(),{codeJs:i}=We();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}};function Ke(e,t,n,r,i,a){let o=l(`a-datepicker`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:h(()=>[p(o,{"model-value":e.model1,readonly:!0,label:`_PAGE_DATEPICKER_LBL_INPUT_1_`},null,8,[`model-value`]),p(o,{class:`a_mt_3`,"model-value":e.model2,readonly:!0,label:`_PAGE_DATEPICKER_LBL_INPUT_2_`},null,8,[`model-value`]),p(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`_PAGE_DATEPICKER_LBL_INPUT_3_`},null,8,[`model-value`]),p(o,{class:`a_mt_3`,"model-value":e.model3,readonly:!0,label:`_PAGE_DATEPICKER_LBL_INPUT_4_`,"readonly-default":`-`,"help-text":`_PAGE_DATEPICKER_TXT_ALOHA_`},null,8,[`model-value`])]),_:1},8,[`code-html`,`code-js`])}var qe=v(Ge,[[`render`,Ke]]);function Je(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model1"
      :start-date="dateNextYear"
      label="_PAGE_DATEPICKER_LBL_START_DATE_NEXT_YEAR_"
      type="date"
    ></a-datepicker>
    <div>model1: {{ model1 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model2"
      class="a_mt_3"
      :start-date="dateNextYear"
      label="_PAGE_DATEPICKER_LBL_START_DATE_NEXT_YEAR_AND_MODEL_"
      type="date"
    ></a-datepicker>
    <div>model2: {{ model2 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model3"
      class="a_mt_3"
      :focus-start-date="true"
      :start-date="dateNextYear"
      label="_PAGE_DATEPICKER_LBL_START_DATE_NEXT_YEAR_AND_MODEL_AND_FOCUS_START_DATE_"
      type="date"
    ></a-datepicker>
    <div>model3: {{ model3 }}</div>
  </div>
</div>`}}function Ye(){return{codeJs:`import {
  computed,
  ref,
} from "vue";

import { 
  ADatepicker,
} from "aloha-vue";
    
export default {
  name: "PageDatepickerStartDate",
  components: {
    ADatepicker,
  },
  setup() {
    const model1 = ref(undefined);
    const model2 = ref("2025-05-16");
    const model3 = ref("2025-05-16");

    const dateNextYear = computed(() => {
      const date = new Date();
      date.setFullYear(date.getFullYear() + 1);

      return date.toISOString();
    });
    
    return {
      dateNextYear,
      model1,
      model2,
      model3,
    };
  },
};`}}var Xe={name:`PageDatepickerStartDate`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(void 0),t=m(`2025-05-16`),n=m(`2025-05-16`),r=i(()=>{let e=new Date;return e.setFullYear(e.getFullYear()+1),e.toISOString()}),{codeHtml:a}=Je(),{codeJs:o}=Ye();return{codeHtml:a,codeJs:o,dateNextYear:r,model1:e,model2:t,model3:n}}},Ze={class:`a_columns a_columns_count_12`},Qe={class:`a_column a_column_6 a_columns_count_12_touch`},$e={class:`a_columns a_columns_count_12`},et={class:`a_column a_column_6 a_columns_count_12_touch`},tt={class:`a_columns a_columns_count_12`},nt={class:`a_column a_column_6 a_columns_count_12_touch`};function rt(e,t,n,r,i,a){let o=l(`a-datepicker`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_START_DATE_HEADER_`,description:`_PAGE_DATEPICKER_START_DATE_DESCRIPTION_`,props:[`start-date`,`focus-start-date`]},{default:h(()=>[c(`div`,Ze,[c(`div`,Qe,[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"start-date":e.dateNextYear,label:`_PAGE_DATEPICKER_LBL_START_DATE_NEXT_YEAR_`,type:`date`},null,8,[`modelValue`,`start-date`]),c(`div`,null,`model1: `+d(e.model1),1)])]),c(`div`,$e,[c(`div`,et,[p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,"start-date":e.dateNextYear,label:`_PAGE_DATEPICKER_LBL_START_DATE_NEXT_YEAR_AND_MODEL_`,type:`date`},null,8,[`modelValue`,`start-date`]),c(`div`,null,`model2: `+d(e.model2),1)])]),c(`div`,tt,[c(`div`,nt,[p(o,{class:`a_mt_3`,modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,"focus-start-date":!0,"start-date":e.dateNextYear,label:`_PAGE_DATEPICKER_LBL_START_DATE_NEXT_YEAR_AND_MODEL_AND_FOCUS_START_DATE_`,type:`date`},null,8,[`modelValue`,`start-date`]),c(`div`,null,`model3: `+d(e.model3),1)])])]),_:1},8,[`code-html`,`code-js`])}var it=v(Xe,[[`render`,rt]]);function at(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelDatetimeHour"
      label="_PAGE_DATEPICKER_LBL_TIME_PRECISION_DATETIME_HOUR_"
      time-precision="hour"
      type="datetime"
    ></a-datepicker>
    <div>modelDatetimeHour: {{ modelDatetimeHour }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelDatetimeMinute"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_TIME_PRECISION_DATETIME_MINUTE_"
      time-precision="minute"
      type="datetime"
    ></a-datepicker>
    <div>modelDatetimeMinute: {{ modelDatetimeMinute }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelDatetimeSecond"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_TIME_PRECISION_DATETIME_SECOND_"
      time-precision="second"
      type="datetime"
    ></a-datepicker>
    <div>modelDatetimeSecond: {{ modelDatetimeSecond }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelTimeHour"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_TIME_PRECISION_TIME_HOUR_"
      time-precision="hour"
      type="time"
    ></a-datepicker>
    <div>modelTimeHour: {{ modelTimeHour }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelTimeMinute"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_TIME_PRECISION_TIME_MINUTE_"
      time-precision="minute"
      type="time"
    ></a-datepicker>
    <div>modelTimeMinute: {{ modelTimeMinute }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="modelTimeSecond"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_TIME_PRECISION_TIME_SECOND_"
      time-precision="second"
      type="time"
    ></a-datepicker>
    <div>modelTimeSecond: {{ modelTimeSecond }}</div>
  </div>
</div>`}}function ot(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ADatepicker,
} from "aloha-vue";

export default {
  name: "PageDatepickerTimePrecision",
  components: {
    ADatepicker,
  },
  setup() {
    const modelDatetimeHour = ref(undefined);
    const modelDatetimeMinute = ref(undefined);
    const modelDatetimeSecond = ref(undefined);
    const modelTimeHour = ref(undefined);
    const modelTimeMinute = ref(undefined);
    const modelTimeSecond = ref(undefined);
    
    return {
      modelDatetimeHour,
      modelDatetimeMinute,
      modelDatetimeSecond,
      modelTimeHour,
      modelTimeMinute,
      modelTimeSecond,
    };
  },
};`}}var st={name:`PageDatepickerTimePrecision`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(void 0),t=m(void 0),n=m(void 0),r=m(void 0),i=m(void 0),a=m(void 0),{codeHtml:o}=at(),{codeJs:s}=ot();return{codeHtml:o,codeJs:s,modelDatetimeHour:e,modelDatetimeMinute:t,modelDatetimeSecond:n,modelTimeHour:r,modelTimeMinute:i,modelTimeSecond:a}}},ct={class:`a_columns a_columns_count_12`},lt={class:`a_column a_column_6 a_columns_count_12_touch`},ut={class:`a_columns a_columns_count_12`},dt={class:`a_column a_column_6 a_columns_count_12_touch`},ft={class:`a_columns a_columns_count_12`},pt={class:`a_column a_column_6 a_columns_count_12_touch`},mt={class:`a_columns a_columns_count_12`},ht={class:`a_column a_column_6 a_columns_count_12_touch`},gt={class:`a_columns a_columns_count_12`},_t={class:`a_column a_column_6 a_columns_count_12_touch`},vt={class:`a_columns a_columns_count_12`},yt={class:`a_column a_column_6 a_columns_count_12_touch`};function bt(e,t,n,r,i,a){let o=l(`a-datepicker`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_TIME_PRECISION_HEADER_`,description:`_PAGE_DATEPICKER_TIME_PRECISION_DESCRIPTION_`,props:[`type`,`time-precision`]},{default:h(()=>[c(`div`,ct,[c(`div`,lt,[p(o,{modelValue:e.modelDatetimeHour,"onUpdate:modelValue":t[0]||=t=>e.modelDatetimeHour=t,label:`_PAGE_DATEPICKER_LBL_TIME_PRECISION_DATETIME_HOUR_`,"time-precision":`hour`,type:`datetime`},null,8,[`modelValue`]),c(`div`,null,`modelDatetimeHour: `+d(e.modelDatetimeHour),1)])]),c(`div`,ut,[c(`div`,dt,[p(o,{class:`a_mt_3`,modelValue:e.modelDatetimeMinute,"onUpdate:modelValue":t[1]||=t=>e.modelDatetimeMinute=t,label:`_PAGE_DATEPICKER_LBL_TIME_PRECISION_DATETIME_MINUTE_`,"time-precision":`minute`,type:`datetime`},null,8,[`modelValue`]),c(`div`,null,`modelDatetimeMinute: `+d(e.modelDatetimeMinute),1)])]),c(`div`,ft,[c(`div`,pt,[p(o,{class:`a_mt_3`,modelValue:e.modelDatetimeSecond,"onUpdate:modelValue":t[2]||=t=>e.modelDatetimeSecond=t,label:`_PAGE_DATEPICKER_LBL_TIME_PRECISION_DATETIME_SECOND_`,"time-precision":`second`,type:`datetime`},null,8,[`modelValue`]),c(`div`,null,`modelDatetimeSecond: `+d(e.modelDatetimeSecond),1)])]),c(`div`,mt,[c(`div`,ht,[p(o,{class:`a_mt_3`,modelValue:e.modelTimeHour,"onUpdate:modelValue":t[3]||=t=>e.modelTimeHour=t,label:`_PAGE_DATEPICKER_LBL_TIME_PRECISION_TIME_HOUR_`,"time-precision":`hour`,type:`time`},null,8,[`modelValue`]),c(`div`,null,`modelTimeHour: `+d(e.modelTimeHour),1)])]),c(`div`,gt,[c(`div`,_t,[p(o,{class:`a_mt_3`,modelValue:e.modelTimeMinute,"onUpdate:modelValue":t[4]||=t=>e.modelTimeMinute=t,label:`_PAGE_DATEPICKER_LBL_TIME_PRECISION_TIME_MINUTE_`,"time-precision":`minute`,type:`time`},null,8,[`modelValue`]),c(`div`,null,`modelTimeMinute: `+d(e.modelTimeMinute),1)])]),c(`div`,vt,[c(`div`,yt,[p(o,{class:`a_mt_3`,modelValue:e.modelTimeSecond,"onUpdate:modelValue":t[5]||=t=>e.modelTimeSecond=t,label:`_PAGE_DATEPICKER_LBL_TIME_PRECISION_TIME_SECOND_`,"time-precision":`second`,type:`time`},null,8,[`modelValue`]),c(`div`,null,`modelTimeSecond: `+d(e.modelTimeSecond),1)])])]),_:1},8,[`code-html`,`code-js`])}var xt=v(st,[[`render`,bt]]);function St(){return{codeHtml:`<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model1"
      label="_PAGE_DATEPICKER_LBL_TYPE_DATE_"
      type="date"
    ></a-datepicker>
    <div>model1: {{ model1 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model2"
      class="a_mt_3"
      :minute-step="1"
      format="HH:mm"
      label="_PAGE_DATEPICKER_LBL_TYPE_TIME_"
      type="time"
    ></a-datepicker>
    <div>model2: {{ model2 }}</div>
  </div>
</div>
<div class="a_columns a_columns_count_12">
  <div class="a_column a_column_6 a_columns_count_12_touch">
    <a-datepicker
      v-model="model3"
      class="a_mt_3"
      label="_PAGE_DATEPICKER_LBL_TYPE_DATETIME_"
      type="datetime"
    ></a-datepicker>
    <div>model3: {{ model3 }}</div>
  </div>
</div>`}}function Ct(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ADatepicker,
} from "aloha-vue";
    
export default {
  name: "PageDatepickerType",
  components: {
    ADatepicker,
  },
  setup() {
    const model1 = ref("2025-05-16T06:03:05.000Z");
    const model2 = ref("2025-05-16T06:03:05.000Z");
    const model3 = ref(undefined);
    
    return {
      model1,
      model2,
      model3,
    };
  },
};`}}var wt={name:`PageDatepickerType`,components:{ADatepicker:_,AlohaExample:g},setup(){let e=m(`2025-05-16`),t=m(`2026-03-23T03:05:00.000+01:00`),n=m(void 0),{codeHtml:r}=St(),{codeJs:i}=Ct();return{codeHtml:r,codeJs:i,model1:e,model2:t,model3:n}}},Tt={class:`a_columns a_columns_count_12`},Et={class:`a_column a_column_6 a_columns_count_12_touch`},$={class:`a_columns a_columns_count_12`},Dt={class:`a_column a_column_6 a_columns_count_12_touch`},Ot={class:`a_columns a_columns_count_12`},kt={class:`a_column a_column_6 a_columns_count_12_touch`};function At(e,t,n,r,i,a){let o=l(`a-datepicker`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_PAGE_DATEPICKER_TYPE_HEADER_`,description:`_PAGE_DATEPICKER_TYPE_DESCRIPTION_`,props:[`type`]},{default:h(()=>[c(`div`,Tt,[c(`div`,Et,[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,label:`_PAGE_DATEPICKER_LBL_TYPE_DATE_`,type:`date`},null,8,[`modelValue`]),c(`div`,null,`model1: `+d(e.model1),1)])]),c(`div`,$,[c(`div`,Dt,[p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,"minute-step":1,format:`HH:mm`,label:`_PAGE_DATEPICKER_LBL_TYPE_TIME_`,type:`time`},null,8,[`modelValue`]),c(`div`,null,`model2: `+d(e.model2),1)])]),c(`div`,Ot,[c(`div`,kt,[p(o,{class:`a_mt_3`,modelValue:e.model3,"onUpdate:modelValue":t[2]||=t=>e.model3=t,label:`_PAGE_DATEPICKER_LBL_TYPE_DATETIME_`,type:`datetime`},null,8,[`modelValue`]),c(`div`,null,`model3: `+d(e.model3),1)])])]),_:1},8,[`code-html`,`code-js`])}var jt=v(wt,[[`render`,At]]);function Mt(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_UI_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_UI_EVENTS_BLUR_DESCRIPTION_`,type:`Function`}]}}function Nt(){let e=i(()=>y({placeholder:`_A_DATEPICKER_COMPONENT_NAME_`}));return{pageTitle:i(()=>`ADatepicker${e.value?` (${e.value})`:``}`)}}function Pt(){return{dataProps:[{name:`floating-flip`,description:`_A_GLOBAL_PROPS_FLOATING_FLIP_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true })`,required:!1},{name:`floating-offset`,description:`_A_GLOBAL_PROPS_FLOATING_OFFSET_DESCRIPTION_`,type:`Number / Object`,default:0,required:!1},{name:`floating-shift`,description:`_A_GLOBAL_PROPS_FLOATING_SHIFT_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true, limiter: true })`,required:!1},{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`append-to-body`,description:`_A_DATEPICKER_PROP_APPEND_TO_BODY_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`class`,description:`_A_DATEPICKER_PROP_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`clearable`,description:`_A_DATEPICKER_PROP_CLEARABLE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`confirm`,description:`_A_DATEPICKER_PROP_CONFIRM_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`confirm-text`,description:`_A_DATEPICKER_PROP_CONFIRM_TEXT_DESCRIPTION_`,type:`String`,default:`"OK"`,required:!1},{name:`date-format`,description:`_A_DATEPICKER_PROP_DATE_FORMAT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`locale`,description:`_A_DATEPICKER_PROPS_LOCALE_`,type:`String`,default:void 0,required:!1},{name:`editable`,description:`_A_DATEPICKER_PROP_EDITABLE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`error-icon`,description:`_A_UI_PROPS_ERROR_ICON_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`first-day-of-week`,description:`_A_DATEPICKER_PROP_FIRST_DAY_OF_WEEK_DESCRIPTION_`,type:`Number`,default:1,required:!1},{name:`focus-start-date`,description:`_A_DATEPICKER_PROP_FOCUS_START_DATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`format`,description:`_A_DATEPICKER_PROP_FORMAT_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`format-save`,description:`_A_DATEPICKER_PROP_FORMAT_SAVE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon-day`,description:`_A_DATEPICKER_PROP_ICON_DAY_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`() => uniqueId("a_ui_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`input-attr`,description:`_A_DATEPICKER_PROP_INPUT_ATTR_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`input-class`,description:`_A_UI_PROPS_INPUT_CLASS_DESCRIPTION_`,type:`String / Number / Boolean / Array / Object / Date / Function / Symbol`,default:`"a_datepicker__input"`,required:!1},{name:`input-name`,description:`_A_DATEPICKER_PROP_INPUT_NAME_DESCRIPTION_`,type:`String`,default:`"date"`,required:!1},{name:`is-close-by-button-invisible-in-viewport`,description:`_A_GLOBAL_PROPS_IS_CLOSE_BY_BUTTON_INVISIBLE_IN_VIEWPORT_DESCRIPTION_`,type:`Boolean`,default:`true`,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-label-float`,description:`_A_UI_PROPS_IS_LABEL_FLOAT_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-position`,description:`_A_UI_PROPS_LABEL_POSITION_DESCRIPTION_`,type:`"float" / "inset" / "top"`,default:`"float"`,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`max-date`,description:`_A_DATEPICKER_PROP_MAX_DATE_DESCRIPTION_`,type:`String / Date`,default:void 0,required:!1},{name:`min-date`,description:`_A_DATEPICKER_PROP_MIN_DATE_DESCRIPTION_`,type:`String / Date`,default:void 0,required:!1},{name:`minute-step`,description:`_A_DATEPICKER_PROP_MINUTE_STEP_DESCRIPTION_`,type:`Number`,default:0,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`model-undefined`,description:`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,type:`String / Number / Object / Array / Boolean`,default:void 0,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`String / Number / Boolean / Array / Object / Date / Function / Symbol`,default:void 0,required:!1},{name:`placeholder`,description:`_A_UI_PROPS_PLACEHOLDER_DESCRIPTION_`,type:`String`,default:null,required:!1},{name:`placeholders-default`,description:`_A_DATEPICKER_PROP_PLACEHOLDERS_DEFAULT_DESCRIPTION_`,type:`Object`,default:`() => ({ date: '_A_DATEPICKER_PLACEHOLDER_DATE_', dateRange: '_A_DATEPICKER_PLACEHOLDER_DATE_RANGE_', timeHour: '_A_DATEPICKER_PLACEHOLDER_TIME_HOUR_', timeMinute: '_A_DATEPICKER_PLACEHOLDER_TIME_MINUTE_', timeSecond: '_A_DATEPICKER_PLACEHOLDER_TIME_SECOND_', datetimeHour: '_A_DATEPICKER_PLACEHOLDER_DATETIME_HOUR_', datetimeMinute: '_A_DATEPICKER_PLACEHOLDER_DATETIME_MINUTE_', datetimeSecond: '_A_DATEPICKER_PLACEHOLDER_DATETIME_SECOND_' })`,required:!1},{name:`placement`,description:`_A_DATEPICKER_PROP_PLACEMENT_DESCRIPTION_`,type:`String`,default:`"bottom-start"`,required:!1},{name:`popup-style`,description:`_A_DATEPICKER_PROP_POPUP_STYLE_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`range`,description:`_A_DATEPICKER_PROP_RANGE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`range-separator`,description:`_A_DATEPICKER_PROP_RANGE_SEPARATOR_DESCRIPTION_`,type:`String`,default:`"~"`,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:`""`,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`shortcuts`,description:`_A_DATEPICKER_PROP_SHORTCUTS_DESCRIPTION_`,type:`Boolean / Array`,default:!0,required:!1},{name:`start-date`,description:`_A_DATEPICKER_PROP_START_DATE_DESCRIPTION_`,type:`String / Date`,default:void 0,required:!1},{name:`time-precision`,description:`_A_DATEPICKER_PROP_TIME_PRECISION_DESCRIPTION_`,type:`String`,default:`"minute"`,required:!1},{name:`type`,description:`_A_DATEPICKER_PROP_TYPE_DESCRIPTION_`,type:`String`,default:`"date"`,required:!1},{name:`value-type`,description:`_A_DATEPICKER_PROP_VALUE_TYPE_DESCRIPTION_`,type:`String / Object`,default:`"format"`,required:!1},{name:`width`,description:`_A_DATEPICKER_PROP_WIDTH_DESCRIPTION_`,type:`String / Number`,default:null,required:!1}]}}function Ft(){return{dataTranslate:`_A_INPUT_SHOW_PASSWORD_._A_INPUT_HIDE_PASSWORD_._A_DATEPICKER_COMPONENT_NAME_._A_DATEPICKER_COMPONENT_DESCRIPTION_._A_DATEPICKER_PROP_APPEND_TO_BODY_DESCRIPTION_._A_DATEPICKER_PROP_CLASS_DESCRIPTION_._A_DATEPICKER_PROP_CLEARABLE_DESCRIPTION_._A_DATEPICKER_PROP_CONFIRM_DESCRIPTION_._A_DATEPICKER_PROP_CONFIRM_TEXT_DESCRIPTION_._A_DATEPICKER_PROP_DATE_FORMAT_DESCRIPTION_._A_DATEPICKER_PROP_EDITABLE_DESCRIPTION_._A_DATEPICKER_PROP_FIRST_DAY_OF_WEEK_DESCRIPTION_._A_DATEPICKER_PROP_FOCUS_START_DATE_DESCRIPTION_._A_DATEPICKER_PROP_FORMAT_DESCRIPTION_._A_DATEPICKER_PROP_FORMAT_SAVE_DESCRIPTION_._A_DATEPICKER_PROP_ICON_DAY_DESCRIPTION_._A_DATEPICKER_PROP_INPUT_ATTR_DESCRIPTION_._A_DATEPICKER_PROP_INPUT_NAME_DESCRIPTION_._A_DATEPICKER_PROP_MAX_DATE_DESCRIPTION_._A_DATEPICKER_PROP_MIN_DATE_DESCRIPTION_._A_DATEPICKER_PROP_MINUTE_STEP_DESCRIPTION_._A_DATEPICKER_PROP_PLACEMENT_DESCRIPTION_._A_DATEPICKER_PROP_PLACEHOLDERS_DEFAULT_DESCRIPTION_._A_DATEPICKER_PROP_POPUP_STYLE_DESCRIPTION_._A_DATEPICKER_PROP_RANGE_DESCRIPTION_._A_DATEPICKER_PROP_RANGE_SEPARATOR_DESCRIPTION_._A_DATEPICKER_PROP_SHORTCUTS_DESCRIPTION_._A_DATEPICKER_PROP_START_DATE_DESCRIPTION_._A_DATEPICKER_PROP_TIME_PRECISION_DESCRIPTION_._A_DATEPICKER_PROP_TYPE_DESCRIPTION_._A_DATEPICKER_PROP_VALUE_TYPE_DESCRIPTION_._A_DATEPICKER_PROP_WIDTH_DESCRIPTION_._PAGE_DATEPICKER_START_DATE_HEADER_._PAGE_DATEPICKER_START_DATE_DESCRIPTION_._PAGE_DATEPICKER_LBL_START_DATE_NEXT_YEAR_._PAGE_DATEPICKER_LBL_START_DATE_NEXT_YEAR_AND_MODEL_._PAGE_DATEPICKER_LBL_START_DATE_NEXT_YEAR_AND_MODEL_AND_FOCUS_START_DATE_._PAGE_DATEPICKER_MAX_MIN_DATE_HEADER_._PAGE_DATEPICKER_MAX_MIN_DATE_DESCRIPTION_._PAGE_DATEPICKER_LBL_WITH_MIN_DATE_._PAGE_DATEPICKER_LBL_WITH_MAX_DATE_._PAGE_DATEPICKER_LBL_WITH_MIN_AND_MAX_DATE_._PAGE_DATEPICKER_PLACEHOLDER_DEFAULT_HEADER_._PAGE_DATEPICKER_PLACEHOLDER_DEFAULT_DESCRIPTION_._PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_DATE_._PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_TIME_HOUR_._PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_TIME_MINUTE_._PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_DATETIME_SECOND_._PAGE_DATEPICKER_LBL_PLACEHOLDER_DEFAULT_OVERRIDE_._PAGE_DATEPICKER_TYPE_HEADER_._PAGE_DATEPICKER_TYPE_DESCRIPTION_._PAGE_DATEPICKER_LBL_TYPE_DATE_._PAGE_DATEPICKER_LBL_TYPE_TIME_._PAGE_DATEPICKER_LBL_TYPE_DATETIME_._PAGE_DATEPICKER_TIME_PRECISION_HEADER_._PAGE_DATEPICKER_TIME_PRECISION_DESCRIPTION_._PAGE_DATEPICKER_LBL_TIME_PRECISION_DATETIME_HOUR_._PAGE_DATEPICKER_LBL_TIME_PRECISION_DATETIME_MINUTE_._PAGE_DATEPICKER_LBL_TIME_PRECISION_DATETIME_SECOND_._PAGE_DATEPICKER_LBL_TIME_PRECISION_TIME_HOUR_._PAGE_DATEPICKER_LBL_TIME_PRECISION_TIME_MINUTE_._PAGE_DATEPICKER_LBL_TIME_PRECISION_TIME_SECOND_._PAGE_DATEPICKER_LBL_INPUT_1_._PAGE_DATEPICKER_LBL_INPUT_2_._PAGE_DATEPICKER_LBL_INPUT_3_._PAGE_DATEPICKER_LBL_INPUT_4_._PAGE_DATEPICKER_TXT_ALOHA_`.split(`.`)}}var It={name:`PageDatepicker`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:b,PageDatepickerBasic:k,PageDatepickerLabelPosition:q,PageDatepickerErrorIcon:P,PageDatepickerLabelDescription:V,PageDatepickerMaxMinDate:se,PageDatepickerPlaceholderDefault:Se,PageDatepickerRange:je,PageDatepickerRangeShortcuts:He,PageDatepickerReadonly:qe,PageDatepickerStartDate:it,PageDatepickerTimePrecision:xt,PageDatepickerType:jt},setup(){let{pageTitle:e}=Nt(),{dataProps:t}=Pt(),{dataTranslate:n}=Ft(),{dataEvents:r}=Mt();return{dataEvents:r,dataProps:t,dataTranslate:n,pageTitle:e}}};function Lt(e,t,n,r,i,a){let o=l(`a-translation`),c=l(`page-datepicker-basic`),u=l(`page-datepicker-label-position`),d=l(`page-datepicker-error-icon`),m=l(`page-datepicker-label-description`),g=l(`page-datepicker-readonly`),_=l(`page-datepicker-placeholder-default`),v=l(`page-datepicker-max-min-date`),y=l(`page-datepicker-start-date`),b=l(`page-datepicker-time-precision`),x=l(`page-datepicker-type`),S=l(`page-datepicker-range`),C=l(`page-datepicker-range-shortcuts`),w=l(`aloha-translation-visibility-example`),T=l(`aloha-table-props`),E=l(`aloha-table-css-vars`),D=l(`aloha-page`);return f(),s(D,{"page-title":e.pageTitle},{body:h(()=>[p(o,{tag:`p`,html:`_A_DATEPICKER_COMPONENT_DESCRIPTION_`}),p(c),p(u),p(d),p(m),p(g),p(_),p(v),p(y),p(b),p(x),p(S),p(C),p(w,{"component-name":`ADatepicker`,"is-field":!0}),p(T,{data:e.dataProps},null,8,[`data`]),p(E,{files:`components/ui/ADatepicker`})]),_:1},8,[`page-title`])}var Rt=v(It,[[`render`,Lt]]);export{Rt as default};