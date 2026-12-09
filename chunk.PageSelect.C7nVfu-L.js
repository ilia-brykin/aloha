import{t as e}from"./chunk.AlohaPage.Ce-4LVHX.js";import{t}from"./chunk.AlohaTableProps.DxXgzrvQ.js";import{t as n}from"./chunk.AlohaTableTranslate.CP-09ccb.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.DM0p29Hd.js";import{Jt as i,Kt as a,Qt as o,Xt as s,Yt as c,_n as l,hn as u,jn as d,pn as f,tn as p,wn as m,xn as h}from"./chunk.vendor.DfDYYihs.js";import{t as g}from"./chunk.AlohaExample.j9Vizbxj.js";import{t as _}from"./chunk.ASelect.C9apIa8W.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as y}from"./chunk.AInput.CGvn2B5o.js";import{l as b,t as x}from"./chunk.ATranslation.C7PPB2JP.js";function S(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  key-id="id"
  key-label="label"
  label="Aloha"
  type="select"
></a-select>
<div>model: {{ model }}</div>`}}function C(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectBasic",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha 1",
        id: "aloha_1",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var w={name:`PageSelectBasic`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=S(),{codeJs:t}=C();return{codeHtml:e,codeJs:t,data:[{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`}],model:m(void 0)}}},T={class:`a_columns a_columns_count_12`},E={class:`a_column a_column_6 a_columns_count_12_touch`};function D(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`data`,`key-id`,`key-label`,`label`,`type`]},{default:h(()=>[c(`div`,T,[c(`div`,E,[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Aloha`,type:`select`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var O=v(w,[[`render`,D]]);function k(){return{codeHtml:`<a-select
  v-model="model1"
  :data="data"
  :data-extra="dataExtraArrayOfArrays"
  key-id="id"
  key-label="label"
  label="Data extra (Array of Arrays)"
  :search="true"
></a-select>
<div>model1: {{ model1 }}</div>
<a-select
  v-model="model2"
  class="a_mt_3"
  :data="data"
  :data-extra="dataExtraArrayOfObjects"
  key-id="id"
  key-label="label"
  key-group="group"
  label="Grouped data extra (Array of Objects)"
  :search="true"
></a-select>
<div>model2: {{ model2 }}</div>`}}function A(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectDataExtra",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha -1",
        id: "aloha_-1",
        aloha: "",
      },
      {
        label: "Aloha 0",
        id: "aloha_0",
        aloha: "",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
    ];
    const dataExtraArrayOfArrays = [
      ["extra_id_1", "Extra 1"],
      ["extra_id_2", "Extra 2"],
    ];
    const dataExtraArrayOfObjects = [
      {
        label: "Extra 1",
        id: "extra_id_1",
        group: "Recommended",
      },
      {
        label: "Extra 2",
        id: "extra_id_2",
        group: "Other",
      },
      {
        label: "Extra 3",
        id: "extra_id_3",
        group: "Other",
      },
    ];
    const model1 = ref(undefined);
    const model2 = ref(undefined);

    return {
      data,
      dataExtraArrayOfArrays,
      dataExtraArrayOfObjects,
      model1,
      model2,
    };
  },
};`}}var j={name:`PageSelectDataExtra`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=k(),{codeJs:t}=A();return{codeHtml:e,codeJs:t,data:[{label:`Aloha -1`,id:`aloha_-1`,aloha:``},{label:`Aloha 0`,id:`aloha_0`,aloha:``,alohaBR:`Köln`},{label:`Aloha 1`,id:`aloha_1`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 2`,id:`aloha_2`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 3`,id:`aloha_3`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 4`,id:`aloha_4`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 5`,id:`aloha_5`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 6`,id:`aloha_6`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 7`,id:`aloha_7`,aloha:`Alex`,alohaBR:`Düsseldorf`},{label:`Aloha 8`,id:`aloha_8`,aloha:`Alex`,alohaBR:`Düsseldorf`}],dataExtraArrayOfArrays:[[`extra_id_1`,`Extra 1`],[`extra_id_2`,`Extra 2`]],dataExtraArrayOfObjects:[{label:`Extra 1`,id:`extra_id_1`,group:`Recommended`},{label:`Extra 2`,id:`extra_id_2`,group:`Other`},{label:`Extra 3`,id:`extra_id_3`,group:`Other`}],model1:m(void 0),model2:m(void 0)}}},M={class:`a_columns a_columns_count_12`},N={class:`a_column a_column_6 a_columns_count_12_touch`};function P(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_DATA_EXTRA_HEADER_`,description:`_A_UI_GROUP_DATA_EXTRA_DESCRIPTION_`,props:[`data-extra`,`key-group`]},{default:h(()=>[c(`div`,M,[c(`div`,N,[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,data:e.data,"data-extra":e.dataExtraArrayOfArrays,"key-id":`id`,"key-label":`label`,label:`Data extra (Array of Arrays)`,search:!0},null,8,[`modelValue`,`data`,`data-extra`]),c(`div`,null,`model1: `+d(e.model1),1),p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,data:e.data,"data-extra":e.dataExtraArrayOfObjects,"key-id":`id`,"key-label":`label`,"key-group":`group`,label:`Grouped data extra (Array of Objects)`,search:!0},null,8,[`modelValue`,`data`,`data-extra`]),c(`div`,null,`model2: `+d(e.model2),1)])])]),_:1},8,[`code-html`,`code-js`])}var F=v(j,[[`render`,P]]);function ee(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  :error-icon="errorIcon"
  errors="Aloha"
  key-id="id"
  key-label="label"
  label="Select"
  type="select"
></a-select>`}}function te(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  name: "PageSelectErrorIcon",
  components: {
    ASelect,
  },
  setup() {
    const model = ref(undefined);
    const errorIcon = "<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"16\\" height=\\"16\\" fill=\\"currentColor\\" viewBox=\\"0 0 16 16\\"><path d=\\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2\\"/></svg>";
    const data = [
      {
        label: "Aloha 1",
        id: "aloha_1",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
      },
    ];

    return {
      data,
      errorIcon,
      model,
    };
  },
};`}}var I={name:`PageSelectErrorIcon`,components:{AlohaExample:g,ASelect:_},setup(){let e=m(void 0),t=[{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`}],{codeHtml:n}=ee(),{codeJs:r}=te();return{codeHtml:n,codeJs:r,data:t,errorIcon:`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/></svg>`,model:e}}};function L(e,t,n,r,i,a){let o=l(`a-select`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERROR_ICON_HEADER_`,description:`_A_UI_GROUP_ERROR_ICON_DESCRIPTION_`,props:[`errors`,`error-icon`]},{default:h(()=>[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"error-icon":e.errorIcon,errors:`Aloha`,"key-id":`id`,"key-label":`label`,label:`Select`,type:`select`},null,8,[`modelValue`,`data`,`error-icon`])]),_:1},8,[`code-html`,`code-js`])}var R=v(I,[[`render`,L]]);function z(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  :exclusive-option-label="exclusiveOptionLabel"
  :exclusive-option-value="exclusiveOptionValue"
  :is-exclusive-option-enabled="true"
  key-id="id"
  key-label="label"
  label="Aloha 1"
  type="multiselect"
></a-select>
<div>model: {{ model }}</div>
<a-select
  v-model="model"
  :data="data"
  :exclusive-option-label="exclusiveOptionLabel"
  :exclusive-option-value="exclusiveOptionValue"
  :is-deselect-all="true"
  :is-exclusive-option-enabled="true"
  :is-select-all="true"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Aloha 2"
  type="multiselect"
></a-select>
<div>model: {{ model }}</div>`}}function B(){return{codeJs:`import {
  ref,
} from "vue";
import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectExclusiveOption",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha 1",
        id: "aloha_1",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
      },
    ];
    const exclusiveOptionLabel = '_A_SELECT_EXCLUSIVE_';    
    const exclusiveOptionValue = 'aloha_exclusive';
    const model = ref(undefined);

    return {
      codeHtml,
      codeJs,
      data,
      exclusiveOptionLabel,
      exclusiveOptionValue,
      model,
    };
  },
};`}}var V={name:`PageSelectExclusiveOption`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=z(),{codeJs:t}=B();return{codeHtml:e,codeJs:t,data:[{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`}],exclusiveOptionLabel:`_A_SELECT_EXCLUSIVE_`,exclusiveOptionValue:`aloha_exclusive`,model:m(void 0)}}},H={class:`a_columns a_columns_count_12`},U={class:`a_column a_column_6 a_columns_count_12_touch`};function W(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_EXCLUSIVE_OPTION_HEADER_`,description:`_A_SELECT_EXCLUSIVE_OPTION_DESCRIPTION_`,props:[`exclusive-option-label`,`exclusive-option-value`,`is-exclusive-option-enabled`]},{default:h(()=>[c(`div`,H,[c(`div`,U,[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"exclusive-option-label":e.exclusiveOptionLabel,"exclusive-option-value":e.exclusiveOptionValue,"is-exclusive-option-enabled":!0,"key-id":`id`,"key-label":`label`,label:`Aloha 1`,type:`multiselect`},null,8,[`modelValue`,`data`,`exclusive-option-label`,`exclusive-option-value`]),c(`div`,null,`model: `+d(e.model),1),p(o,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,data:e.data,"exclusive-option-label":e.exclusiveOptionLabel,"exclusive-option-value":e.exclusiveOptionValue,"is-deselect-all":!0,"is-exclusive-option-enabled":!0,"is-select-all":!0,search:!0,"key-id":`id`,"key-label":`label`,label:`Aloha 2`,type:`multiselect`},null,8,[`modelValue`,`data`,`exclusive-option-label`,`exclusive-option-value`]),c(`div`,null,`model: `+d(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var G=v(V,[[`render`,W]]);function K(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  key-id="id"
  key-label="label"
  :key-group="['alohaBR', 'aloha']"
  label="Aloha"
  type="select"
></a-select>
<div>model: {{ model }}</div>`}}function q(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectGroup",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha 0",
        id: "aloha_0",
        aloha: "",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var J={name:`PageSelectGroup`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=K(),{codeJs:t}=q();return{codeHtml:e,codeJs:t,data:[{label:`Aloha 0`,id:`aloha_0`,aloha:``,alohaBR:`Köln`},{label:`Aloha 1`,id:`aloha_1`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 2`,id:`aloha_2`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 3`,id:`aloha_3`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 4`,id:`aloha_4`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 5`,id:`aloha_5`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 6`,id:`aloha_6`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 7`,id:`aloha_7`,aloha:`Alex`,alohaBR:`Düsseldorf`},{label:`Aloha 8`,id:`aloha_8`,aloha:`Alex`,alohaBR:`Düsseldorf`}],model:m(void 0)}}},Y={class:`a_columns a_columns_count_12`},X={class:`a_column a_column_6 a_columns_count_12_touch`};function Z(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_GROUPS_HEADER_`,description:`_A_SELECT_GROUP_GROUPS_DESCRIPTION_`,props:`key-group`},{default:h(()=>[c(`div`,Y,[c(`div`,X,[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,"key-group":[`alohaBR`,`aloha`],label:`Aloha`,type:`select`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var Q=v(J,[[`render`,Z]]);function ne(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  key-id="id"
  key-label="label"
  :key-group="['alohaBR', 'aloha']"
  key-disabled="disabled"
  label="Aloha group"
></a-select>
<div>model: {{ model }}</div>
<a-select
  v-model="model"
  class="a_mt_3"
  :data="data"
  key-id="id"
  key-label="label"
  key-disabled="disabled"
  label="Aloha"
></a-select>
<div>model: {{ model }}</div>`}}function re(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectKeyDisabled",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha -1",
        id: "aloha_-1",
        aloha: "",
        disabled: true,
      },
      {
        label: "Aloha 0",
        id: "aloha_0",
        aloha: "",
        alohaBR: "Köln",
        disabled: true,
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "Köln",
        disabled: true,
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "Köln",
        disabled: true,
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var ie={name:`PageSelectKeyDisabled`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=ne(),{codeJs:t}=re();return{codeHtml:e,codeJs:t,data:[{label:`Aloha -1`,id:`aloha_-1`,aloha:``,disabled:!0},{label:`Aloha 0`,id:`aloha_0`,aloha:``,alohaBR:`Köln`,disabled:!0},{label:`Aloha 1`,id:`aloha_1`,aloha:`Buba`,alohaBR:`Köln`,disabled:!0},{label:`Aloha 2`,id:`aloha_2`,aloha:`Buba`,alohaBR:`Köln`,disabled:!0},{label:`Aloha 3`,id:`aloha_3`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 4`,id:`aloha_4`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 5`,id:`aloha_5`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 6`,id:`aloha_6`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 7`,id:`aloha_7`,aloha:`Alex`,alohaBR:`Düsseldorf`},{label:`Aloha 8`,id:`aloha_8`,aloha:`Alex`,alohaBR:`Düsseldorf`}],model:m(void 0)}}},ae={class:`a_columns a_columns_count_12`},oe={class:`a_column a_column_6 a_columns_count_12_touch`};function se(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_KEY_DISABLED_HEADER_`,description:`_A_SELECT_GROUP_KEY_DISABLED_DESCRIPTION_`,props:`key-disabled`},{default:h(()=>[c(`div`,ae,[c(`div`,oe,[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,"key-group":[`alohaBR`,`aloha`],"key-disabled":`disabled`,label:`Aloha group`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.model),1),p(o,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,"key-disabled":`disabled`,label:`Aloha`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var ce=v(ie,[[`render`,se]]);function le(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  label-position="top"
  key-id="id"
  key-label="label"
  label="Select"
  label-description="Aloha"
  type="select"
></a-select>
<div>model: {{ model }}</div>`}}function ue(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectLabelDescription",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha 1",
        id: "aloha_1",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var de={name:`PageSelectLabelDescription`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=le(),{codeJs:t}=ue();return{codeHtml:e,codeJs:t,data:[{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`}],model:m(void 0)}}},fe={class:`a_columns a_columns_count_12`},pe={class:`a_column a_column_6 a_columns_count_12_touch`};function me(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:h(()=>[c(`div`,fe,[c(`div`,pe,[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"label-position":`top`,"key-id":`id`,"key-label":`label`,label:`Select`,"label-description":`Aloha`,type:`select`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var he=v(de,[[`render`,me]]);function ge(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  :key-group="['alohaBR', 'aloha']"
  :search="true"
  :search-in-group="true"
  key-id="id"
  key-label="label"
  label="Aloha group"
></a-select>
<div>model: {{ model }}</div>
<a-select
  v-model="model"
  :data="data"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Aloha"
></a-select>
<div>model: {{ model }}</div>`}}function _e(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectLabelNotFound",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha -1",
        id: "aloha_-1",
        aloha: "",
      },
      {
        label: "Aloha 0",
        id: "aloha_0",
        aloha: "",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var ve={name:`PageSelectLabelNotFound`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=ge(),{codeJs:t}=_e();return{codeHtml:e,codeJs:t,data:[{label:`Aloha 0`,id:`aloha_0`},{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`},{label:`Aloha 6`,id:`aloha_6`},{label:`Aloha 7`,id:`aloha_7`},{label:`Aloha 8`,id:`aloha_8`}],model1:m(`aloha_9`),model2:m([`aloha_8`,`aloha_9`])}}},ye={class:`a_columns a_columns_count_12`},be={class:`a_column a_column_6 a_columns_count_12_touch`};function xe(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_LABEL_NOT_FOUND_HEADER_`,description:`_A_SELECT_GROUP_LABEL_NOT_FOUND_DESCRIPTION_`,props:`labelNotFound`},{default:h(()=>[c(`div`,ye,[c(`div`,be,[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Select`,"label-not-found":`_A_SELECT_LABEL_NOT_FOUND_`,type:`select`},null,8,[`modelValue`,`data`]),c(`div`,null,`model1: `+d(e.model1),1),p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,data:e.data,"show-not-found":!0,"key-id":`id`,"key-label":`label`,label:`Multiselect`,"label-not-found":`_A_SELECT_LABEL_NOT_FOUND_`,type:`multiselect`},null,8,[`modelValue`,`data`]),c(`div`,null,`model2: `+d(e.model2),1)])])]),_:1},8,[`code-html`,`code-js`])}var Se=v(ve,[[`render`,xe]]);function Ce(){return{codeHtml:`<a-select
  v-model="model"
  label="label-position: float"
  label-position="float"
  :data="data"
  key-id="id"
  key-label="label"
></a-select>
<a-select
  v-model="model"
  label="label-position: inset"
  label-position="inset"
  :data="data"
  key-id="id"
  key-label="label"
></a-select>
<a-select
  v-model="model"
  label="label-position: top"
  label-position="top"
  :data="data"
  key-id="id"
  key-label="label"
></a-select>
<div>model: {{ model }}</div>`}}function we(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  name: "PageSelectLabelPosition",
  components: {
    ASelect,
  },
  setup() {
    const model = ref("1");
    const data = [
      {
        id: "1",
        label: "Aloha",
      },
      {
        id: "2",
        label: "Hola",
      },
    ];

    return {
      data,
      model,
    };
  },
};`}}var Te={name:`PageSelectLabelPosition`,components:{AlohaExample:g,ASelect:_},setup(){let e=m(`1`),t=[`float`,`inset`,`top`],n=[{id:`1`,label:`Aloha`},{id:`2`,label:`Hola`}],{codeHtml:r}=Ce(),{codeJs:i}=we();return{codeHtml:r,codeJs:i,data:n,labelPositions:t,model:e}}},Ee={class:`a_columns a_columns_count_12`};function De(e,t,n,r,i,m){let g=l(`a-select`),_=l(`aloha-example`);return f(),s(_,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_LABEL_POSITION_HEADER_`,description:`_A_UI_LABEL_POSITION_DESCRIPTION_`,props:[`label-position`]},{default:h(()=>[c(`div`,Ee,[(f(!0),o(a,null,u(e.labelPositions,n=>(f(),o(`div`,{class:`a_column a_column_4 a_columns_count_12_touch`,key:n},[p(g,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`label-position: ${n}`,"label-position":n,data:e.data,"key-id":`id`,"key-label":`label`},null,8,[`modelValue`,`label`,`label-position`,`data`])]))),128))]),c(`div`,null,`model: `+d(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Oe=v(Te,[[`render`,De]]);function ke(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  :translate-data="true"
  key-group="group"
  key-id="id"
  key-label="label"
  label="Aloha"
  mode="one_per_group"
  type="multiselect"
></a-select>
<div>model: {{ model }}</div>`}}function Ae(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectModeOnePerGroup",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "_TXT_POSITIVE_",
        id: "koeln_true",
        group: "Köln",
      },
      {
        label: "_TXT_NEGATIVE_",
        id: "koeln_false",
        group: "Köln",
      },
      {
        label: "_TXT_NEUTRAL_",
        id: "koeln_null",
        group: "Köln",
      },
      {
        label: "_TXT_POSITIVE_",
        id: "bonn_true",
        group: "Bonn",
      },
      {
        label: "_TXT_NEGATIVE_",
        id: "bonn_false",
        group: "Bonn",
      },
      {
        label: "_TXT_NEUTRAL_",
        id: "bonn_null",
        group: "Bonn",
      },
      {
        label: "_TXT_POSITIVE_",
        id: "duesseldorf_true",
        group: "Düsseldorf",
      },
      {
        label: "_TXT_NEGATIVE_",
        id: "duesseldorf_false",
        group: "Düsseldorf",
      },
      {
        label: "_TXT_NEUTRAL_",
        id: "duesseldorf_null",
        group: "Düsseldorf",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var je={name:`PageSelectModeOnePerGroup`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=ke(),{codeJs:t}=Ae();return{codeHtml:e,codeJs:t,data:[{label:`_TXT_POSITIVE_`,id:`koeln_true`,group:`Köln`},{label:`_TXT_NEGATIVE_`,id:`koeln_false`,group:`Köln`},{label:`_TXT_NEUTRAL_`,id:`koeln_null`,group:`Köln`},{label:`_TXT_POSITIVE_`,id:`bonn_true`,group:`Bonn`},{label:`_TXT_NEGATIVE_`,id:`bonn_false`,group:`Bonn`},{label:`_TXT_NEUTRAL_`,id:`bonn_null`,group:`Bonn`},{label:`_TXT_POSITIVE_`,id:`duesseldorf_true`,group:`Düsseldorf`},{label:`_TXT_NEGATIVE_`,id:`duesseldorf_false`,group:`Düsseldorf`},{label:`_TXT_NEUTRAL_`,id:`duesseldorf_null`,group:`Düsseldorf`}],model:m(void 0)}}},Me={class:`a_columns a_columns_count_12`},Ne={class:`a_column a_column_6 a_columns_count_12_touch`};function Pe(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_MODE_ONE_PER_GROUP_HEADER_`,description:`_A_SELECT_GROUP_MODE_ONE_PER_GROUP_DESCRIPTION_`,props:`mode='one_per_group'`},{default:h(()=>[c(`div`,Me,[c(`div`,Ne,[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"translate-data":!0,"key-group":`group`,"key-id":`id`,"key-label":`label`,label:`Aloha`,mode:`one_per_group`,type:`multiselect`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var Fe=v(je,[[`render`,Pe]]);function Ie(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  :is-select-all="true"
  :is-deselect-all="true"
  :search="true"
  label="_A_SELECT_EXAMPLE_CITIES_"
  type="multiselect"
/>
<div class="a_mt_2">model: {{ model }}</div>`}}function Le(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  components: {
    ASelect,
  },
  setup() {
    const data = [
      { value: "berlin", label: "Berlin" },
      { value: "hamburg", label: "Hamburg" },
      { value: "munich", label: "München" },
      { value: "cologne", label: "Köln" },
      { value: "frankfurt", label: "Frankfurt" },
    ];
    const model = ref(["berlin", "cologne"]);

    return {
      data,
      model,
    };
  },
};`}}var Re={name:`PageSelectMultiselectCloseable`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=Ie(),{codeJs:t}=Le();return{codeHtml:e,codeJs:t,data:[{value:`berlin`,label:`Berlin`},{value:`hamburg`,label:`Hamburg`},{value:`munich`,label:`München`},{value:`cologne`,label:`Köln`},{value:`frankfurt`,label:`Frankfurt`}],model:m([`berlin`,`cologne`])}}},ze={class:`a_mt_2`};function Be(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_MULTISELECT_CLOSEABLE_HEADER_`,description:`_A_SELECT_GROUP_MULTISELECT_CLOSEABLE_DESCRIPTION_`,props:[`type`,`is-selection-closeable`,`is-select-all`,`is-deselect-all`,`search`]},{default:h(()=>[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"is-select-all":!0,"is-deselect-all":!0,search:!0,label:`_A_SELECT_EXAMPLE_CITIES_`,type:`multiselect`},null,8,[`modelValue`,`data`]),c(`div`,ze,`model: `+d(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Ve=v(Re,[[`render`,Be]]);function He(){return{codeHtml:`<a-select
  :model-value="model1"
  :data="data"
  :readonly="true"
  key-id="id"
  key-label="label"
  label="Select 1"
  type="select"
></a-select>
<a-select
  :model-value="model2"
  :data="data"
  :readonly="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Select 2"
  type="multiselect"
></a-select>
<a-select
  :model-value="model3"
  :data="data"
  :readonly="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Select 3"
  type="select"
></a-select>
<a-select
  :model-value="model3"
  :data="data"
  :readonly="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Select 4"
  type="multiselect"
></a-select>
<a-select
  :model-value="model3"
  :data="data"
  :readonly="true"
  class="a_mt_3"
  help-text="Aloha"
  key-id="id"
  key-label="label"
  label="Select 5"
  readonly-default="-"
  type="select"
></a-select>`}}function Ue(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectReadonly",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha -1",
        id: "aloha_-1",
      },
      {
        label: "Aloha 0",
        id: "aloha_0",
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
      },
    ];
    const model1 = ref("aloha_7");
    const model2 = ref(["aloha_6", "aloha_7"]);
    const model3 = ref(undefined);

    return {
      data,
      model1,
      model2,
      model3,
    };
  },
};`}}var We={name:`PageSelectReadonly`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=He(),{codeJs:t}=Ue();return{codeHtml:e,codeJs:t,data:[{label:`Aloha -1`,id:`aloha_-1`},{label:`Aloha 0`,id:`aloha_0`},{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`},{label:`Aloha 6`,id:`aloha_6`},{label:`Aloha 7`,id:`aloha_7`},{label:`Aloha 8`,id:`aloha_8`}],model1:m(`aloha_7`),model2:m([`aloha_6`,`aloha_7`]),model3:m(void 0)}}};function Ge(e,t,n,r,i,a){let o=l(`a-select`),c=l(`aloha-example`);return f(),s(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:h(()=>[p(o,{"model-value":e.model1,data:e.data,readonly:!0,"key-id":`id`,"key-label":`label`,label:`Select 1`,type:`select`},null,8,[`model-value`,`data`]),p(o,{class:`a_mt_3`,"model-value":e.model2,data:e.data,readonly:!0,"key-id":`id`,"key-label":`label`,label:`Select 2`,type:`multiselect`},null,8,[`model-value`,`data`]),p(o,{class:`a_mt_3`,"model-value":e.model3,data:e.data,readonly:!0,"key-id":`id`,"key-label":`label`,label:`Select 3`,type:`select`},null,8,[`model-value`,`data`]),p(o,{class:`a_mt_3`,"model-value":e.model3,data:e.data,readonly:!0,"key-id":`id`,"key-label":`label`,label:`Select 4`,type:`multiselect`},null,8,[`model-value`,`data`]),p(o,{class:`a_mt_3`,"model-value":e.model3,data:e.data,readonly:!0,"help-text":`Aloha`,"key-id":`id`,"key-label":`label`,label:`Select 5`,"readonly-default":`-`,type:`select`},null,8,[`model-value`,`data`])]),_:1},8,[`code-html`,`code-js`])}var Ke=v(We,[[`render`,Ge]]);function qe(){return{codeHtml:`<a-select
  v-model="model1"
  :show-not-found="true"
  key-id="id"
  key-label="label"
  label="Select with retrieve"
  label-not-found="_A_SELECT_LABEL_NOT_FOUND_"
  type="select"
  :url="url"
  :url-retrieve="urlRetrieve"
/>
<div>model1: {{ model1 }}</div>

<a-select
  v-model="model2"
  :show-not-found="true"
  key-id="id"
  key-label="label"
  label="Multiselect with retrieve"
  label-not-found="_A_SELECT_LABEL_NOT_FOUND_"
  type="multiselect"
  :url="url"
  :url-retrieve="urlRetrieve"
/>
<div>model2: {{ model2 }}</div>`}}function Je(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  name: "PageSelectRetrieve",
  components: {
    ASelect,
  },
  setup() {
    const model1 = ref("aloha_10");
    const model2 = ref(["aloha_2", "aloha_10", "aloha_11", "aloha_998", "aloha_999"]);
    const url = \`\${ import.meta.env.BASE_URL }assets/mock/select-base.json\`;
    const urlRetrieve = \`\${ import.meta.env.BASE_URL }assets/mock/select-retrieve.json\`;

    return {
      model1,
      model2,
      url,
      urlRetrieve,
    };
  },
};

/*
app.use(ADataRetrievePlugin, {
  callbacks: {
    retrieve: async ({ modelArray = [], url = "" }) => {
      const response = await fetch(url);
      const data = await response.json();

      return data.filter(item => modelArray.includes(item.id));
    },
  },
});
*/`}}var Ye={name:`PageSelectRetrieve`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=qe(),{codeJs:t}=Je();return{codeHtml:e,codeJs:t,model1:m(`aloha_10`),model2:m([`aloha_2`,`aloha_10`,`aloha_11`,`aloha_998`,`aloha_999`]),url:`/aloha/assets/mock/select-base.json`,urlRetrieve:`/aloha/assets/mock/select-retrieve.json`}}},Xe={class:`a_columns a_columns_count_12`},Ze={class:`a_column a_column_6 a_columns_count_12_touch`},Qe={class:`a_column a_column_6 a_columns_count_12_touch`};function $e(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_SELECT_GROUP_RETRIEVE_DESCRIPTION_`,header:`_A_SELECT_GROUP_RETRIEVE_HEADER_`},{default:h(()=>[c(`div`,Xe,[c(`div`,Ze,[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"show-not-found":!0,"key-id":`id`,"key-label":`label`,label:`Select with retrieve`,"label-not-found":`_A_SELECT_LABEL_NOT_FOUND_`,type:`select`,url:e.url,"url-retrieve":e.urlRetrieve},null,8,[`modelValue`,`url`,`url-retrieve`]),c(`div`,null,`model1: `+d(e.model1),1)]),c(`div`,Qe,[p(o,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,"show-not-found":!0,"key-id":`id`,"key-label":`label`,label:`Multiselect with retrieve`,"label-not-found":`_A_SELECT_LABEL_NOT_FOUND_`,type:`multiselect`,url:e.url,"url-retrieve":e.urlRetrieve},null,8,[`modelValue`,`url`,`url-retrieve`]),c(`div`,null,`model2: `+d(e.model2),1)])])]),_:1},8,[`code-html`,`code-js`])}var et=v(Ye,[[`render`,$e]]);function tt(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  :key-group="['alohaBR', 'aloha']"
  :search="true"
  :search-in-group="true"
  key-id="id"
  key-label="label"
  label="Aloha group"
></a-select>
<div>model: {{ model }}</div>
<a-select
  v-model="model"
  :data="data"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Aloha"
></a-select>
<div>model: {{ model }}</div>`}}function nt(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectSearch",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "Aloha -1",
        id: "aloha_-1",
        aloha: "",
      },
      {
        label: "Aloha 0",
        id: "aloha_0",
        aloha: "",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 1",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 2",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 3",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 4",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "Köln",
      },
      {
        label: "Aloha 5",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 6",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 7",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
      {
        label: "Aloha 8",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "Düsseldorf",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var rt={name:`PageSelectSearch`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=tt(),{codeJs:t}=nt();return{codeHtml:e,codeJs:t,data:[{label:`Aloha -1`,id:`aloha_-1`,aloha:``},{label:`Aloha 0`,id:`aloha_0`,aloha:``,alohaBR:`Köln`},{label:`Aloha 1`,id:`aloha_1`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 2`,id:`aloha_2`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 3`,id:`aloha_3`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 4`,id:`aloha_4`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 5`,id:`aloha_5`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 6`,id:`aloha_6`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 7`,id:`aloha_7`,aloha:`Alex`,alohaBR:`Düsseldorf`},{label:`Aloha 8`,id:`aloha_8`,aloha:`Alex`,alohaBR:`Düsseldorf`}],model:m(void 0)}}},it={class:`a_columns a_columns_count_12`},at={class:`a_column a_column_6 a_columns_count_12_touch`};function ot(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_SEARCH_HEADER_`,description:`_A_SELECT_GROUP_SEARCH_DESCRIPTION_`,props:`search`},{default:h(()=>[c(`div`,it,[c(`div`,at,[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-group":[`alohaBR`,`aloha`],search:!0,"search-in-group":!0,"key-id":`id`,"key-label":`label`,label:`Aloha group`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.model),1),p(o,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,data:e.data,search:!0,"key-id":`id`,"key-label":`label`,label:`Aloha`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var st=v(rt,[[`render`,ot]]);function ct(){return{codeHtml:`<a-select
  v-model="model1"
  :data="data"
  :key-group="['alohaBR', 'aloha']"
  :search-in-group="true"
  :search-text-in-html="true"
  :search="true"
  key-id="id"
  key-label="label"
  key-title="title"
  label="Aloha group 1"
  type="multiselect"
></a-select>
<a-select
  v-model="model1"
  :data="data"
  :key-title-callback="keyTitleCallback"
  :search-text-in-html="true"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Aloha 1"
  type="multiselect"
></a-select>
<div>model1: {{ model1 }}</div>
<a-select
  v-model="model2"
  :data="data"
  :key-group="['alohaBR', 'aloha']"
  :search-in-group="true"
  :search-text-in-html="true"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  key-title="title"
  label="Aloha group 2"
  type="select"
></a-select>
<a-select
  v-model="model2"
  :data="data"
  :key-title-callback="keyTitleCallback"
  :search-text-in-html="true"
  :search="true"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="Aloha 2"
  type="select"
></a-select>
<div>model2: {{ model2 }}</div>`}}function lt(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectSearchTextInHtml",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "<span>Aloha</span> <strong>1</strong>",
        title: "Aloha 1",
        id: "aloha_0",
        aloha: "",
        alohaBR: "<strong>Köln</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>2</strong>",
        title: "Aloha 2",
        id: "aloha_1",
        aloha: "Buba",
        alohaBR: "<strong>Köln</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>3</strong>",
        title: "Aloha 3",
        id: "aloha_2",
        aloha: "Buba",
        alohaBR: "<strong>Köln</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>4</strong>",
        title: "Aloha 4",
        id: "aloha_3",
        aloha: "Sandra",
        alohaBR: "<strong>Köln</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>5</strong>",
        title: "Aloha 5",
        id: "aloha_4",
        aloha: "Sandra",
        alohaBR: "<strong>Köln</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>6</strong>",
        title: "Aloha 6",
        id: "aloha_5",
        aloha: "Coco",
        alohaBR: "<strong>Düsseldorf</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>7</strong>",
        title: "Aloha 7",
        id: "aloha_6",
        aloha: "Coco",
        alohaBR: "<strong>Düsseldorf</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>8</strong>",
        title: "Aloha 8",
        id: "aloha_7",
        aloha: "Alex",
        alohaBR: "<strong>Düsseldorf</strong>",
      },
      {
        label: "<span>Aloha</span> <strong>9</strong>",
        title: "Aloha 9",
        id: "aloha_8",
        aloha: "Alex",
        alohaBR: "<strong>Düsseldorf</strong>",
      },
    ];
    const model1 = ref(["aloha_7"]);
    const model2 = ref("aloha_7");

    const keyTitleCallback = ({ item }) => {
      return \`--\${ item.title }--\`;
    };

    return {
      data,
      keyTitleCallback,
      model1,
      model2,
    };
  },
};`}}var ut={name:`PageSelectSearchTextInHtml`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=ct(),{codeJs:t}=lt();return{codeHtml:e,codeJs:t,data:[{label:`<span>Aloha</span> <strong>1</strong>`,title:`Aloha 1`,id:`aloha_0`,aloha:``,alohaBR:`<strong>Köln</strong>`},{label:`<span>Aloha</span> <strong>2</strong>`,title:`Aloha 2`,id:`aloha_1`,aloha:`Buba`,alohaBR:`<strong>Köln</strong>`},{label:`<span>Aloha</span> <strong>3</strong>`,title:`Aloha 3`,id:`aloha_2`,aloha:`Buba`,alohaBR:`<strong>Köln</strong>`},{label:`<span>Aloha</span> <strong>4</strong>`,title:`Aloha 4`,id:`aloha_3`,aloha:`Sandra`,alohaBR:`<strong>Köln</strong>`},{label:`<span>Aloha</span> <strong>5</strong>`,title:`Aloha 5`,id:`aloha_4`,aloha:`Sandra`,alohaBR:`<strong>Köln</strong>`},{label:`<span>Aloha</span> <strong>6</strong>`,title:`Aloha 6`,id:`aloha_5`,aloha:`Coco`,alohaBR:`<strong>Düsseldorf</strong>`},{label:`<span>Aloha</span> <strong>7</strong>`,title:`Aloha 7`,id:`aloha_6`,aloha:`Coco`,alohaBR:`<strong>Düsseldorf</strong>`},{label:`<span>Aloha</span> <strong>8</strong>`,title:`Aloha 8`,id:`aloha_7`,aloha:`Alex`,alohaBR:`<strong>Düsseldorf</strong>`},{label:`<span>Aloha</span> <strong>9</strong>`,title:`Aloha 9`,id:`aloha_8`,aloha:`Alex`,alohaBR:`<strong>Düsseldorf</strong>`}],keyTitleCallback:({item:e})=>`--${e.title}--`,model1:m([`aloha_7`]),model2:m(`aloha_7`)}}},dt={class:`a_columns a_columns_count_12`},ft={class:`a_column a_column_6 a_columns_count_12_touch`};function pt(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_SEARCH_TEXT_IN_HTML_HEADER_`,description:`_A_UI_GROUP_SEARCH_TEXT_IN_HTML_DESCRIPTION_`,props:[`search`,`search-text-in-html`,`key-title`,`key-title-callback`]},{default:h(()=>[c(`div`,dt,[c(`div`,ft,[p(o,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,data:e.data,"key-group":[`alohaBR`,`aloha`],"search-in-group":!0,"search-text-in-html":!0,search:!0,"key-id":`id`,"key-label":`label`,"key-title":`title`,label:`Aloha group 1`,type:`multiselect`},null,8,[`modelValue`,`data`]),p(o,{class:`a_mt_3`,modelValue:e.model1,"onUpdate:modelValue":t[1]||=t=>e.model1=t,data:e.data,"key-title-callback":e.keyTitleCallback,"search-text-in-html":!0,search:!0,"key-id":`id`,"key-label":`label`,label:`Aloha 1`,type:`multiselect`},null,8,[`modelValue`,`data`,`key-title-callback`]),c(`div`,null,`model1: `+d(e.model1),1),p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[2]||=t=>e.model2=t,data:e.data,"key-group":[`alohaBR`,`aloha`],"search-in-group":!0,"search-text-in-html":!0,search:!0,"key-id":`id`,"key-label":`label`,"key-title":`title`,label:`Aloha group 2`,type:`select`},null,8,[`modelValue`,`data`]),p(o,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[3]||=t=>e.model2=t,data:e.data,"key-title-callback":e.keyTitleCallback,"search-text-in-html":!0,search:!0,"key-id":`id`,"key-label":`label`,label:`Aloha 2`,type:`select`},null,8,[`modelValue`,`data`,`key-title-callback`]),c(`div`,null,`model2: `+d(e.model2),1)])])]),_:1},8,[`code-html`,`code-js`])}var mt=v(ut,[[`render`,pt]]);function ht(){return{codeHtml:`<a-select
  v-model="modelSelect"
  :data="data"
  key-id="id"
  key-label="label"
  label="Select"
  :search="true"
  :show-selected-first="true"
  type="select"
></a-select>

<a-select
  v-model="modelMultiselect"
  :data="data"
  key-id="id"
  key-label="label"
  label="Multiselect"
  :is-deselect-all="true"
  :is-select-all="true"
  :search="true"
  :show-selected-first="true"
  type="multiselect"
></a-select>

<a-select
  v-model="modelSelectGrouped"
  :data="data"
  key-group="group"
  key-id="id"
  key-label="label"
  label="Select grouped"
  :search="true"
  :show-selected-first="true"
  type="select"
></a-select>

<a-select
  v-model="modelMultiselectGrouped"
  :data="data"
  key-group="group"
  key-id="id"
  key-label="label"
  label="Multiselect grouped"
  :is-deselect-all="true"
  :is-select-all="true"
  :search="true"
  :show-selected-first="true"
  type="multiselect"
></a-select>`}}function gt(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  components: {
    ASelect,
  },
  setup() {
    const data = [
      { id: 1, label: "Apple", group: "Fruit" },
      { id: 2, label: "Banana", group: "Fruit" },
      { id: 3, label: "Cherry", group: "Fruit" },
      { id: 4, label: "Orange", group: "Fruit" },
      { id: 5, label: "Carrot", group: "Vegetables" },
      { id: 6, label: "Tomato", group: "Vegetables" },
      { id: 7, label: "Broccoli", group: "Vegetables" },
      { id: 8, label: "Cucumber", group: "Vegetables" },
      { id: 9, label: "Milk", group: "Dairy" },
      { id: 10, label: "Cheese", group: "Dairy" },
      { id: 11, label: "Yogurt", group: "Dairy" },
      { id: 12, label: "Butter", group: "Dairy" },
      { id: 13, label: "Bread", group: "Bakery" },
      { id: 14, label: "Croissant", group: "Bakery" },
      { id: 15, label: "Baguette", group: "Bakery" },
      { id: 16, label: "Pretzel", group: "Bakery" },
    ];
    const modelSelect = ref(2);
    const modelMultiselect = ref([2, 6, 10, 14]);
    const modelSelectGrouped = ref(7);
    const modelMultiselectGrouped = ref([1, 5, 9, 13]);

    return {
      data,
      modelMultiselect,
      modelMultiselectGrouped,
      modelSelect,
      modelSelectGrouped,
    };
  },
};`}}var _t={name:`PageSelectShowSelectedFirst`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=ht(),{codeJs:t}=gt(),n=[{id:1,label:`Apple`,group:`Fruit`},{id:2,label:`Banana`,group:`Fruit`},{id:3,label:`Cherry`,group:`Fruit`},{id:4,label:`Orange`,group:`Fruit`},{id:5,label:`Carrot`,group:`Vegetables`},{id:6,label:`Tomato`,group:`Vegetables`},{id:7,label:`Broccoli`,group:`Vegetables`},{id:8,label:`Cucumber`,group:`Vegetables`},{id:9,label:`Milk`,group:`Dairy`},{id:10,label:`Cheese`,group:`Dairy`},{id:11,label:`Yogurt`,group:`Dairy`},{id:12,label:`Butter`,group:`Dairy`},{id:13,label:`Bread`,group:`Bakery`},{id:14,label:`Croissant`,group:`Bakery`},{id:15,label:`Baguette`,group:`Bakery`},{id:16,label:`Pretzel`,group:`Bakery`}],r=m(2),i=m([2,6,10,14]),a=m(7);return{codeHtml:e,codeJs:t,data:n,modelMultiselect:i,modelMultiselectGrouped:m([1,5,9,13]),modelSelect:r,modelSelectGrouped:a}}},vt={class:`a_columns a_columns_count_12`},yt={class:`a_column a_column_6 a_columns_count_12_touch`},bt={class:`a_column a_column_6 a_columns_count_12_touch`},xt={class:`a_column a_column_6 a_columns_count_12_touch`},St={class:`a_column a_column_6 a_columns_count_12_touch`};function Ct(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_SHOW_SELECTED_FIRST_HEADER_`,description:`_A_SELECT_GROUP_SHOW_SELECTED_FIRST_DESCRIPTION_`,props:`show-selected-first`},{default:h(()=>[c(`div`,vt,[c(`div`,yt,[p(o,{modelValue:e.modelSelect,"onUpdate:modelValue":t[0]||=t=>e.modelSelect=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Select`,search:!0,"show-selected-first":!0,type:`select`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.modelSelect),1)]),c(`div`,bt,[p(o,{modelValue:e.modelMultiselect,"onUpdate:modelValue":t[1]||=t=>e.modelMultiselect=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Multiselect`,"is-deselect-all":!0,"is-select-all":!0,search:!0,"show-selected-first":!0,type:`multiselect`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.modelMultiselect),1)]),c(`div`,xt,[p(o,{modelValue:e.modelSelectGrouped,"onUpdate:modelValue":t[2]||=t=>e.modelSelectGrouped=t,data:e.data,"key-group":`group`,"key-id":`id`,"key-label":`label`,label:`Select grouped`,search:!0,"show-selected-first":!0,type:`select`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.modelSelectGrouped),1)]),c(`div`,St,[p(o,{modelValue:e.modelMultiselectGrouped,"onUpdate:modelValue":t[3]||=t=>e.modelMultiselectGrouped=t,data:e.data,"key-group":`group`,"key-id":`id`,"key-label":`label`,label:`Multiselect grouped`,"is-deselect-all":!0,"is-select-all":!0,search:!0,"show-selected-first":!0,type:`multiselect`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.modelMultiselectGrouped),1)])])]),_:1},8,[`code-html`,`code-js`])}var wt=v(_t,[[`render`,Ct]]);function Tt(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  key-id="id"
  key-label="label"
  label="Aloha"
  :search="true"
  :translate-data="true"
  type="select"
></a-select>
<div>model: {{ model }}</div>`}}function Et(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
} from "aloha-vue";
    
export default {
  name: "PageSelectTranslateData",
  components: {
    ASelect,
  },
  setup() {
    const data = [
      {
        label: "_A_SELECT_ELEMENT_0_",
        id: "aloha_0",
      },
      {
        label: "_A_SELECT_ELEMENT_1_",
        id: "aloha_1",
      },
      {
        label: "_A_SELECT_ELEMENT_2_",
        id: "aloha_2",
      },
      {
        label: "_A_SELECT_ELEMENT_3_",
        id: "aloha_3",
      },
      {
        label: "_A_SELECT_ELEMENT_4_",
        id: "aloha_4",
      },
      {
        label: "_A_SELECT_ELEMENT_5_",
        id: "aloha_5",
      },
      {
        label: "_A_SELECT_ELEMENT_6_",
        id: "aloha_6",
      },
      {
        label: "_A_SELECT_ELEMENT_7_",
        id: "aloha_7",
      },
      {
        label: "_A_SELECT_ELEMENT_8_",
        id: "aloha_8",
      },
    ];
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var Dt={name:`PageSelectTranslateData`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=Tt(),{codeJs:t}=Et();return{codeHtml:e,codeJs:t,data:[{label:`_A_SELECT_ELEMENT_0_`,id:`aloha_0`},{label:`_A_SELECT_ELEMENT_1_`,id:`aloha_1`},{label:`_A_SELECT_ELEMENT_2_`,id:`aloha_2`},{label:`_A_SELECT_ELEMENT_3_`,id:`aloha_3`},{label:`_A_SELECT_ELEMENT_4_`,id:`aloha_4`},{label:`_A_SELECT_ELEMENT_5_`,id:`aloha_5`},{label:`_A_SELECT_ELEMENT_6_`,id:`aloha_6`},{label:`_A_SELECT_ELEMENT_7_`,id:`aloha_7`},{label:`_A_SELECT_ELEMENT_8_`,id:`aloha_8`}],model:m(void 0)}}},Ot={class:`a_columns a_columns_count_12`},kt={class:`a_column a_column_6 a_columns_count_12_touch`};function At(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_TRANSLATE_DATA_HEADER_`,description:`_A_SELECT_GROUP_TRANSLATE_DATA_DESCRIPTION_`,props:`translate-data`},{default:h(()=>[c(`div`,Ot,[c(`div`,kt,[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Aloha`,search:!0,"translate-data":!0,type:`select`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var jt=v(Dt,[[`render`,At]]);function Mt(){return{codeHtmlBasic:`<a-select
  v-model="templateDataBasic.file"
  :data="sources"
  :translate-data="true"
  key-id="id"
  key-label="label"
  label="_A_UI_URL_TEMPLATE_SOURCE_"
  type="select"
/>
<a-select
  v-model="modelBasic"
  :url="urlBasic"
  :url-template-data="templateDataBasic"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="_A_UI_URL_TEMPLATE_OPTIONS_"
  type="select"
/>
<div class="a_mt_3">model: {{ modelBasic }}</div>`,codeHtmlReactive:`<a-select
  v-model="templateDataReactive.source.file"
  :data="sources"
  :translate-data="true"
  key-id="id"
  key-label="label"
  label="_A_UI_URL_TEMPLATE_SOURCE_"
  type="select"
/>
<a-input
  v-model="templateDataReactive.note"
  class="a_mt_3"
  label="_A_UI_URL_TEMPLATE_NOTE_"
/>
<a-select
  v-model="modelReactive"
  :url="urlReactive"
  :url-template-data="templateDataReactive"
  class="a_mt_3"
  key-id="id"
  key-label="label"
  label="_A_UI_URL_TEMPLATE_OPTIONS_"
  type="select"
/>
<div class="a_mt_3">model: {{ modelReactive }}</div>`}}function Nt(){return{codeJsBasic:`import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  components: {
    ASelect,
  },
  setup() {
    const sources = [
      { id: "base", label: "_A_UI_URL_TEMPLATE_SOURCE_FIRST_" },
      { id: "retrieve", label: "_A_UI_URL_TEMPLATE_SOURCE_SECOND_" },
    ];
    const modelBasic = ref(undefined);
    const templateDataBasic = ref({ file: "base" });
    const urlBasic = \`\${ import.meta.env.BASE_URL }assets/mock/select-{{ file }}.json\`;

    return {
      modelBasic,
      sources,
      templateDataBasic,
      urlBasic,
    };
  },
};`,codeJsReactive:`import {
  ref,
} from "vue";

import {
  AInput,
  ASelect,
} from "aloha-vue";

export default {
  components: {
    AInput,
    ASelect,
  },
  setup() {
    const sources = [
      { id: "base", label: "_A_UI_URL_TEMPLATE_SOURCE_FIRST_" },
      { id: "retrieve", label: "_A_UI_URL_TEMPLATE_SOURCE_SECOND_" },
    ];
    const modelReactive = ref(undefined);
    const templateDataReactive = ref({ source: { file: "base" }, note: "" });
    const urlReactive = \`\${ import.meta.env.BASE_URL }assets/mock/select-{{ source.file }}.json\`;

    return {
      modelReactive,
      sources,
      templateDataReactive,
      urlReactive,
    };
  },
};`}}var Pt={name:`PageSelectUrlTemplate`,components:{AInput:y,ASelect:_,AlohaExample:g},setup(){let{codeHtmlBasic:e,codeHtmlReactive:t}=Mt(),{codeJsBasic:n,codeJsReactive:r}=Nt(),i=[{id:`base`,label:`_A_UI_URL_TEMPLATE_SOURCE_FIRST_`},{id:`retrieve`,label:`_A_UI_URL_TEMPLATE_SOURCE_SECOND_`}],a=m(void 0),o=m({file:`base`});return{codeHtmlBasic:e,codeHtmlReactive:t,codeJsBasic:n,codeJsReactive:r,modelBasic:a,modelReactive:m(void 0),sources:i,templateDataBasic:o,templateDataReactive:m({source:{file:`base`},note:``}),urlBasic:`/aloha/assets/mock/select-{{ file }}.json`,urlReactive:`/aloha/assets/mock/select-{{ source.file }}.json`}}},Ft={class:`a_mt_3`},It={class:`a_mt_3`};function Lt(e,t,n,r,i,s){let u=l(`a-select`),m=l(`aloha-example`),g=l(`a-input`);return f(),o(a,null,[p(m,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_UI_URL_TEMPLATE_BASIC_HEADER_`,description:`_A_UI_URL_TEMPLATE_BASIC_DESCRIPTION_`,props:[`url`,`url-template-data`]},{default:h(()=>[p(u,{modelValue:e.templateDataBasic.file,"onUpdate:modelValue":t[0]||=t=>e.templateDataBasic.file=t,data:e.sources,"translate-data":!0,"key-id":`id`,"key-label":`label`,label:`_A_UI_URL_TEMPLATE_SOURCE_`,type:`select`},null,8,[`modelValue`,`data`]),p(u,{class:`a_mt_3`,modelValue:e.modelBasic,"onUpdate:modelValue":t[1]||=t=>e.modelBasic=t,url:e.urlBasic,"url-template-data":e.templateDataBasic,"key-id":`id`,"key-label":`label`,label:`_A_UI_URL_TEMPLATE_OPTIONS_`,type:`select`},null,8,[`modelValue`,`url`,`url-template-data`]),c(`div`,Ft,`model: `+d(e.modelBasic),1)]),_:1},8,[`code-html`,`code-js`]),p(m,{"code-html":e.codeHtmlReactive,"code-js":e.codeJsReactive,header:`_A_UI_URL_TEMPLATE_REACTIVE_HEADER_`,description:`_A_UI_URL_TEMPLATE_REACTIVE_DESCRIPTION_`,props:[`url`,`url-template-data`]},{default:h(()=>[p(u,{modelValue:e.templateDataReactive.source.file,"onUpdate:modelValue":t[2]||=t=>e.templateDataReactive.source.file=t,data:e.sources,"translate-data":!0,"key-id":`id`,"key-label":`label`,label:`_A_UI_URL_TEMPLATE_SOURCE_`,type:`select`},null,8,[`modelValue`,`data`]),p(g,{class:`a_mt_3`,modelValue:e.templateDataReactive.note,"onUpdate:modelValue":t[3]||=t=>e.templateDataReactive.note=t,label:`_A_UI_URL_TEMPLATE_NOTE_`},null,8,[`modelValue`]),p(u,{class:`a_mt_3`,modelValue:e.modelReactive,"onUpdate:modelValue":t[4]||=t=>e.modelReactive=t,url:e.urlReactive,"url-template-data":e.templateDataReactive,"key-id":`id`,"key-label":`label`,label:`_A_UI_URL_TEMPLATE_OPTIONS_`,type:`select`},null,8,[`modelValue`,`url`,`url-template-data`]),c(`div`,It,`model: `+d(e.modelReactive),1)]),_:1},8,[`code-html`,`code-js`])],64)}var Rt=v(Pt,[[`render`,Lt]]);function zt(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  :is-virtual="true"
  :search="true"
  key-id="id"
  key-label="label"
  label="1 000 000"
></a-select>
<div>model: {{ model }}</div>`}}function Bt(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASelect,
} from "aloha-vue";

export default {
  name: "PageSelectVirtual",
  components: {
    ASelect,
  },
  setup() {
    const data = Array.from({ length: 1000000 }, (_, index) => ({
      id: \`option_\${ index }\`,
      label: \`Option \${ index + 1 }\`,
    }));
    const model = ref(undefined);

    return {
      data,
      model,
    };
  },
};`}}var $={name:`PageSelectVirtual`,components:{AlohaExample:g,ASelect:_},setup(){let{codeHtml:e}=zt(),{codeJs:t}=Bt();return{codeHtml:e,codeJs:t,data:Array.from({length:1e6},(e,t)=>({id:`option_${t}`,label:`Option ${t+1}`})),model:m(void 0)}}},Vt={class:`a_columns a_columns_count_12`},Ht={class:`a_column a_column_6 a_columns_count_12_touch`};function Ut(e,t,n,r,i,a){let o=l(`a-select`),u=l(`aloha-example`);return f(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_VIRTUAL_HEADER_`,description:`_A_SELECT_GROUP_VIRTUAL_DESCRIPTION_`,props:[`is-virtual`,`virtual-item-size`,`virtual-min-items`,`virtual-overscan`]},{default:h(()=>[c(`div`,Vt,[c(`div`,Ht,[p(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"is-virtual":!0,search:!0,"key-id":`id`,"key-label":`label`,label:`1 000 000`},null,8,[`modelValue`,`data`]),c(`div`,null,`model: `+d(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var Wt=v($,[[`render`,Ut]]);function Gt(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_UI_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_UI_EVENTS_BLUR_DESCRIPTION_`,type:`Function`},{name:`open`,description:`_A_SELECT_EVENTS_OPEN_DESCRIPTION_`,type:`Function`},{name:`on-search-outside`,description:`_A_UI_EVENTS_ON_SEARCH_OUTSIDE_DESCRIPTION_`,type:`Function`},{name:`update-data`,description:`_A_UI_EVENTS_UPDATE_DATA_DESCRIPTION_`,type:`Function`}]}}function Kt(){let e=i(()=>b({placeholder:`_A_SELECT_COMPONENT_NAME_`}));return{pageTitle:i(()=>`ASelect${e.value?` (${e.value})`:``}`)}}function qt(){return{dataProps:[{name:`floating-flip`,description:`_A_GLOBAL_PROPS_FLOATING_FLIP_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true })`,required:!1},{name:`floating-offset`,description:`_A_GLOBAL_PROPS_FLOATING_OFFSET_DESCRIPTION_`,type:`Number / Object`,default:0,required:!1},{name:`floating-shift`,description:`_A_GLOBAL_PROPS_FLOATING_SHIFT_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true, limiter: true })`,required:!1},{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`api-save-id`,description:`_A_UI_PROPS_API_SAVE_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`autocomplete`,description:`_A_UI_PROPS_AUTOCOMPLETE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`button-class`,description:`_A_SELECT_PROPS_BUTTON_CLASS_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`button-class-default`,description:`_A_SELECT_PROPS_BUTTON_CLASS_DEFAULT_DESCRIPTION_`,type:`String / Object`,default:`a_form_control a_select_toggle`,required:!1},{name:`caret-icon`,description:`_A_SELECT_PROPS_CARET_ICON_DESCRIPTION_`,type:`String / Object`,default:`ChevronDown`,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`class`,description:`_A_SELECT_PROPS_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`class-menu-search`,description:`_A_SELECT_PROPS_CLASS_MENU_SEARCH_DESCRIPTION_`,type:`String / Object`,default:`a_select_menu_with_search`,required:!1},{name:`count-multiselect`,description:`_A_SELECT_PROPS_COUNT_MULTISELECT_DESCRIPTION_`,type:`Number`,default:4,required:!1},{name:`data`,description:`_A_UI_PROPS_DATA_DESCRIPTION_`,type:`Array`,default:void 0,required:!1},{name:`data-extra`,description:`_A_UI_PROPS_DATA_EXTRA_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`deselectable`,description:`_A_SELECT_PROPS_DESELECTABLE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`error-icon`,description:`_A_UI_PROPS_ERROR_ICON_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`errors-class`,description:`_A_SELECT_PROPS_ERRORS_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`exceeded-items-deletable`,description:`_A_SELECT_PROPS_EXCEEDED_ITEMS_DELETABLE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`exclusive-option-label`,description:`_A_SELECT_PROPS_EXCLUSIVE_OPTION_LABEL_DESCRIPTION_`,type:`String`,default:`_A_SELECT_EXCLUSIVE_`,required:!1},{name:`exclusive-option-value`,description:`_A_SELECT_PROPS_EXCLUSIVE_OPTION_VALUE_DESCRIPTION_`,type:`String / Number / Boolean`,default:`_exclusive_`,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`has-caret`,description:`_A_SELECT_PROPS_HAS_CARET_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`() => uniqueId("a_ui_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`in-body`,description:`_A_SELECT_PROPS_IN_BODY_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-close-by-button-invisible-in-viewport`,description:`_A_GLOBAL_PROPS_IS_CLOSE_BY_BUTTON_INVISIBLE_IN_VIEWPORT_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-close-by-click`,description:`_A_SELECT_PROPS_IS_CLOSE_BY_CLICK_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-data-simple-array`,description:`_A_UI_PROPS_IS_DATA_SIMPLE_ARRAY_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-virtual`,description:`_A_SELECT_PROPS_IS_VIRTUAL_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`virtual-item-size`,description:`_A_SELECT_PROPS_VIRTUAL_ITEM_SIZE_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`virtual-min-items`,description:`_A_SELECT_PROPS_VIRTUAL_MIN_ITEMS_DESCRIPTION_`,type:`Number`,default:100,required:!1},{name:`virtual-overscan`,description:`_A_SELECT_PROPS_VIRTUAL_OVERSCAN_DESCRIPTION_`,type:`Number`,default:5,required:!1},{name:`is-deselect-all`,description:`_A_UI_PROPS_IS_DESELECT_ALL_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-exclusive-option-enabled`,description:`_A_SELECT_PROPS_IS_EXCLUSIVE_OPTION_ENABLED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-label-float`,description:`_A_SELECT_PROPS_IS_LABEL_FLOAT_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-select-all`,description:`_A_UI_PROPS_IS_SELECT_ALL_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-selection-closeable`,description:`_A_SELECT_PROPS_IS_SELECTION_CLOSEABLE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`key-disabled`,description:`_A_UI_PROPS_KEY_DISABLED_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`key-disabled-callback`,description:`_A_UI_PROPS_KEY_DISABLED_CALLBACK_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`key-group`,description:`_A_UI_PROPS_KEY_GROUP_DESCRIPTION_`,type:`String / Number / Array`,default:void 0,required:!1},{name:`key-group-label-callback`,description:`_A_UI_PROPS_KEY_GROUP_LABEL_CALLBACK_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`key-id`,description:`_A_UI_PROPS_KEY_ID_DESCRIPTION_`,type:`String`,default:`value`,required:!1},{name:`key-label`,description:`_A_UI_PROPS_KEY_LABEL_DESCRIPTION_`,type:`String`,default:`label`,required:!1},{name:`key-label-callback`,description:`_A_UI_PROPS_KEY_LABEL_CALLBACK_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`key-title`,description:`_A_UI_PROPS_KEY_TITLE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`key-title-callback`,description:`_A_UI_PROPS_KEY_TITLE_CALLBACK_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-not-found`,description:`_A_SELECT_PROPS_LABEL_NOT_FOUND_DESCRIPTION_`,type:`String`,default:`_A_SELECT_LABEL_NOT_FOUND_`,required:!1},{name:`label-position`,description:`_A_UI_PROPS_LABEL_POSITION_DESCRIPTION_`,type:`"float" / "inset" / "top"`,default:`"float"`,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`loading`,description:`_A_UI_PROPS_LOADING_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`max-count-multiselect`,description:`_A_SELECT_PROPS_MAX_COUNT_MULTISELECT_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`menu-width-type`,description:`_A_SELECT_PROPS_MENU_WIDTH_TYPE_DESCRIPTION_`,type:`"as_button" / "by_content"`,default:`"as_button"`,required:!1},{name:`merge-data`,description:`_A_UI_PROPS_MERGE_DATA_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`mode`,description:`_A_SELECT_PROPS_MODE_DESCRIPTION_`,type:`"default" / "one_per_group"`,default:`"default"`,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`model-undefined`,description:`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,type:`Any`,default:null,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`String / Number / Boolean / Array`,default:void 0,required:!1},{name:`options`,description:`_A_UI_PROPS_OPTIONS_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`placeholder`,description:`_A_SELECT_PROPS_PLACEHOLDER_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`placement`,description:`_A_SELECT_PROPS_PLACEMENT_DESCRIPTION_`,type:`String`,default:`"bottom-end"`,required:!1},{name:`popper-container-id`,description:`_A_SELECT_PROPS_POPPER_CONTAINER_ID_DESCRIPTION_`,type:`String`,default:`a_select_container`,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:``,required:!1},{name:`readonly-value-parent-class`,description:`_A_SELECT_PROPS_READONLY_VALUE_PARENT_CLASS_DESCRIPTION_`,type:`String / Object / Array`,default:void 0,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`search`,description:`_A_UI_PROPS_SEARCH_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`search-api`,description:`_A_UI_PROPS_SEARCH_API_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`search-api-key`,description:`_A_UI_PROPS_SEARCH_API_KEY_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`search-in-group`,description:`_A_UI_PROPS_SEARCH_IN_GROUP_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`search-outside`,description:`_A_UI_PROPS_SEARCH_OUTSIDE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`search-text-in-html`,description:`_A_UI_PROPS_SEARCH_SEARCH_TEXT_IN_HTML_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`search-timeout`,description:`_A_UI_PROPS_SEARCH_TIMEOUT_DESCRIPTION_`,type:`Number`,default:0,required:!1},{name:`select-menu-class`,description:`_A_SELECT_PROPS_SELECT_MENU_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`show-not-found`,description:`_A_SELECT_PROPS_SHOW_NOT_FOUND_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`show-selected-first`,description:`_A_SELECT_PROPS_SHOW_SELECTED_FIRST_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`slot-name`,description:`_A_UI_PROPS_SLOT_NAME_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`sort-order`,description:`_A_UI_PROPS_SORT_ORDER_DESCRIPTION_`,type:`"asc" / "desc"`,default:void 0,required:!1},{name:`sort-order-group`,description:`_A_UI_PROPS_SORT_ORDER_GROUP_DESCRIPTION_`,type:`"asc" / "desc"`,default:void 0,required:!1},{name:`text-deselect-all`,description:`_A_CHECKBOX_PROPS_TEXT_DESELECT_ALL_DESCRIPTION_`,type:`String`,default:`_A_SELECT_DESELECT_ALL_`,required:!1},{name:`text-select-all`,description:`_A_CHECKBOX_PROPS_TEXT_SELECT_ALL_DESCRIPTION_`,type:`String`,default:`_A_SELECT_SELECT_ALL_`,required:!1},{name:`translate-data`,description:`_A_UI_PROPS_TRANSLATE_DATA_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`translate-group`,description:`_A_SELECT_PROPS_TRANSLATE_GROUP_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`type`,description:`_A_SELECT_PROPS_TYPE_DESCRIPTION_`,type:`"select" / "multiselect"`,default:`"select"`,required:!1},{name:`url`,description:`_A_UI_PROPS_URL_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`url-params`,description:`_A_UI_PROPS_URL_PARAMS_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`url-retrieve`,description:`_A_UI_PROPS_URL_RETRIEVE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`url-retrieve-params`,description:`_A_UI_PROPS_URL_RETRIEVE_PARAMS_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`url-template-data`,description:`_A_UI_PROPS_URL_TEMPLATE_DATA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1}]}}function Jt(){return{dataTranslate:[`_A_SELECT_DESELECT_ALL_`,`_A_SELECT_EXCLUSIVE_`,`_A_SELECT_GROUP_INVALID_ENTRIES_`,`_A_SELECT_HAS_NOT_ELEMENTS_WITH_SEARCH_`,`_A_SELECT_LABEL_NOT_FOUND_`,`_A_SELECT_MORE_SELECTED_{{count}}_`,`_A_SELECT_REMOVE_`,`_A_SELECT_REMOVE_{{label}}_`,`_A_SELECT_SEARCH_`,`_A_SELECT_SEARCH_NO_RESULTS_`,`_A_SELECT_SEARCH_RESULTS_{{count}}_`,`_A_SELECT_SELECT_ALL_`,`_A_SELECT_SELECTED_{{count}}_`]}}var Yt={name:`PageSelect`,components:{AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,AlohaTranslationVisibilityExample:r,ATranslation:x,PageSelectBasic:O,PageSelectDataExtra:F,PageSelectErrorIcon:R,PageSelectExclusiveOption:G,PageSelectGroup:Q,PageSelectKeyDisabled:ce,PageSelectLabelDescription:he,PageSelectLabelNotFound:Se,PageSelectLabelPosition:Oe,PageSelectModeOnePerGroup:Fe,PageSelectMultiselectCloseable:Ve,PageSelectReadonly:Ke,PageSelectRetrieve:et,PageSelectVirtual:Wt,PageSelectSearch:st,PageSelectSearchTextInHtml:mt,PageSelectShowSelectedFirst:wt,PageSelectTranslateData:jt,PageSelectUrlTemplate:Rt},setup(){let{pageTitle:e}=Kt(),{dataProps:t}=qt(),{dataEvents:n}=Gt(),{dataTranslate:r}=Jt();return{dataEvents:n,dataProps:t,dataTranslate:r,pageTitle:e}}};function Xt(e,t,n,r,i,a){let o=l(`a-translation`),c=l(`page-select-basic`),u=l(`page-select-label-position`),d=l(`page-select-label-description`),m=l(`page-select-error-icon`),g=l(`page-select-group`),_=l(`page-select-search`),v=l(`page-select-multiselect-closeable`),y=l(`page-select-search-text-in-html`),b=l(`page-select-show-selected-first`),x=l(`page-select-virtual`),S=l(`page-select-key-disabled`),C=l(`page-select-translate-data`),w=l(`page-select-data-extra`),T=l(`page-select-exclusive-option`),E=l(`page-select-readonly`),D=l(`page-select-mode-one-per-group`),O=l(`page-select-label-not-found`),k=l(`page-select-retrieve`),A=l(`page-select-url-template`),j=l(`aloha-translation-visibility-example`),M=l(`aloha-table-props`),N=l(`aloha-table-translate`),P=l(`aloha-table-css-vars`),F=l(`aloha-page`);return f(),s(F,{"page-title":e.pageTitle},{body:h(()=>[p(o,{tag:`p`,html:`_A_SELECT_COMPONENT_DESCRIPTION_`}),p(o,{tag:`p`,html:`_A_SELECT_A11Y_DESCRIPTION_`}),p(c),p(u),p(d),p(m),p(g),p(_),p(v),p(y),p(b),p(x),p(S),p(C),p(w),p(T),p(E),p(D),p(O),p(k),p(A),p(j,{"component-name":`ASelect`,"is-field":!0}),p(M,{data:e.dataProps},null,8,[`data`]),p(M,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),p(N,{data:e.dataTranslate},null,8,[`data`]),p(P,{files:`components/ui/ASelect`})]),_:1},8,[`page-title`])}var Zt=v(Yt,[[`render`,Xt]]);export{Zt as default};