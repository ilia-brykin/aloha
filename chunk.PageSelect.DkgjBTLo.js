import{t as e}from"./chunk.AlohaPage.DrHhcq4Y.js";import{t}from"./chunk.AlohaTableProps.DtG1mRla.js";import{t as n}from"./chunk.AlohaTranslationVisibilityExample.yEbg9y-8.js";import{Bt as r,Ht as i,Kt as a,Tn as o,Ut as s,Wt as c,Yt as l,dn as u,hn as d,ln as f,sn as p,vn as m}from"./chunk.vendor.DFTxWoSm.js";import{t as h}from"./chunk.AlohaExample.CGh71gou.js";import{t as g}from"./chunk.ASelect.DSbIMBFr.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as v}from"./chunk.AInput.BgZHCT6x.js";import{v as y}from"./chunk.AButton.BDJUg66l.js";import{l as b,t as x}from"./chunk.ATranslation.e1zgJbov.js";function S(){return{codeHtml:`<a-select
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
};`}}var w={name:`PageSelectBasic`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=S(),{codeJs:t}=C();return{codeHtml:e,codeJs:t,data:[{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`}],model:m(void 0)}}},T={class:`a_columns a_columns_count_12`},E={class:`a_column a_column_6 a_columns_count_12_touch`};function D(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`data`,`key-id`,`key-label`,`label`,`type`]},{default:d(()=>[s(`div`,T,[s(`div`,E,[l(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Aloha`,type:`select`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var O=_(w,[[`render`,D]]);function k(){return{codeHtml:`<a-select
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
};`}}var j={name:`PageSelectDataExtra`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=k(),{codeJs:t}=A();return{codeHtml:e,codeJs:t,data:[{label:`Aloha -1`,id:`aloha_-1`,aloha:``},{label:`Aloha 0`,id:`aloha_0`,aloha:``,alohaBR:`Köln`},{label:`Aloha 1`,id:`aloha_1`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 2`,id:`aloha_2`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 3`,id:`aloha_3`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 4`,id:`aloha_4`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 5`,id:`aloha_5`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 6`,id:`aloha_6`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 7`,id:`aloha_7`,aloha:`Alex`,alohaBR:`Düsseldorf`},{label:`Aloha 8`,id:`aloha_8`,aloha:`Alex`,alohaBR:`Düsseldorf`}],dataExtraArrayOfArrays:[[`extra_id_1`,`Extra 1`],[`extra_id_2`,`Extra 2`]],dataExtraArrayOfObjects:[{label:`Extra 1`,id:`extra_id_1`,group:`Recommended`},{label:`Extra 2`,id:`extra_id_2`,group:`Other`},{label:`Extra 3`,id:`extra_id_3`,group:`Other`}],model1:m(void 0),model2:m(void 0)}}},M={class:`a_columns a_columns_count_12`},N={class:`a_column a_column_6 a_columns_count_12_touch`};function P(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_DATA_EXTRA_HEADER_`,description:`_A_UI_GROUP_DATA_EXTRA_DESCRIPTION_`,props:[`data-extra`,`key-group`]},{default:d(()=>[s(`div`,M,[s(`div`,N,[l(f,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,data:e.data,"data-extra":e.dataExtraArrayOfArrays,"key-id":`id`,"key-label":`label`,label:`Data extra (Array of Arrays)`,search:!0},null,8,[`modelValue`,`data`,`data-extra`]),s(`div`,null,`model1: `+o(e.model1),1),l(f,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,data:e.data,"data-extra":e.dataExtraArrayOfObjects,"key-id":`id`,"key-label":`label`,"key-group":`group`,label:`Grouped data extra (Array of Objects)`,search:!0},null,8,[`modelValue`,`data`,`data-extra`]),s(`div`,null,`model2: `+o(e.model2),1)])])]),_:1},8,[`code-html`,`code-js`])}var F=_(j,[[`render`,P]]);function I(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  :error-icon="errorIcon"
  errors="Aloha"
  key-id="id"
  key-label="label"
  label="Select"
  type="select"
></a-select>`}}function L(){return{codeJs:`import {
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
};`}}var ee={name:`PageSelectErrorIcon`,components:{AlohaExample:h,ASelect:g},setup(){let e=m(void 0),t=[{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`}],{codeHtml:n}=I(),{codeJs:r}=L();return{codeHtml:n,codeJs:r,data:t,errorIcon:`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.93 6.588 8.758 10.042a.5.5 0 0 1-.998 0L7.588 6.588a.5.5 0 1 1 .998 0M8 5.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m0 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/></svg>`,model:e}}};function te(e,t,n,r,i,a){let o=u(`a-select`),s=u(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_ERROR_ICON_HEADER_`,description:`_A_UI_GROUP_ERROR_ICON_DESCRIPTION_`,props:[`errors`,`error-icon`]},{default:d(()=>[l(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"error-icon":e.errorIcon,errors:`Aloha`,"key-id":`id`,"key-label":`label`,label:`Select`,type:`select`},null,8,[`modelValue`,`data`,`error-icon`])]),_:1},8,[`code-html`,`code-js`])}var R=_(ee,[[`render`,te]]);function z(){return{codeHtml:`<a-select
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
};`}}var V={name:`PageSelectExclusiveOption`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=z(),{codeJs:t}=B();return{codeHtml:e,codeJs:t,data:[{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`}],exclusiveOptionLabel:`_A_SELECT_EXCLUSIVE_`,exclusiveOptionValue:`aloha_exclusive`,model:m(void 0)}}},H={class:`a_columns a_columns_count_12`},U={class:`a_column a_column_6 a_columns_count_12_touch`};function W(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_EXCLUSIVE_OPTION_HEADER_`,description:`_A_SELECT_EXCLUSIVE_OPTION_DESCRIPTION_`,props:[`exclusive-option-label`,`exclusive-option-value`,`is-exclusive-option-enabled`]},{default:d(()=>[s(`div`,H,[s(`div`,U,[l(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"exclusive-option-label":e.exclusiveOptionLabel,"exclusive-option-value":e.exclusiveOptionValue,"is-exclusive-option-enabled":!0,"key-id":`id`,"key-label":`label`,label:`Aloha 1`,type:`multiselect`},null,8,[`modelValue`,`data`,`exclusive-option-label`,`exclusive-option-value`]),s(`div`,null,`model: `+o(e.model),1),l(f,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,data:e.data,"exclusive-option-label":e.exclusiveOptionLabel,"exclusive-option-value":e.exclusiveOptionValue,"is-deselect-all":!0,"is-exclusive-option-enabled":!0,"is-select-all":!0,search:!0,"key-id":`id`,"key-label":`label`,label:`Aloha 2`,type:`multiselect`},null,8,[`modelValue`,`data`,`exclusive-option-label`,`exclusive-option-value`]),s(`div`,null,`model: `+o(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var G=_(V,[[`render`,W]]);function K(){return{codeHtml:`<a-select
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
};`}}var J={name:`PageSelectGroup`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=K(),{codeJs:t}=q();return{codeHtml:e,codeJs:t,data:[{label:`Aloha 0`,id:`aloha_0`,aloha:``,alohaBR:`Köln`},{label:`Aloha 1`,id:`aloha_1`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 2`,id:`aloha_2`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 3`,id:`aloha_3`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 4`,id:`aloha_4`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 5`,id:`aloha_5`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 6`,id:`aloha_6`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 7`,id:`aloha_7`,aloha:`Alex`,alohaBR:`Düsseldorf`},{label:`Aloha 8`,id:`aloha_8`,aloha:`Alex`,alohaBR:`Düsseldorf`}],model:m(void 0)}}},Y={class:`a_columns a_columns_count_12`},X={class:`a_column a_column_6 a_columns_count_12_touch`};function Z(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_GROUPS_HEADER_`,description:`_A_SELECT_GROUP_GROUPS_DESCRIPTION_`,props:`key-group`},{default:d(()=>[s(`div`,Y,[s(`div`,X,[l(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,"key-group":[`alohaBR`,`aloha`],label:`Aloha`,type:`select`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var Q=_(J,[[`render`,Z]]);function ne(){return{codeHtml:`<a-select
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
};`}}var ie={name:`PageSelectKeyDisabled`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=ne(),{codeJs:t}=re();return{codeHtml:e,codeJs:t,data:[{label:`Aloha -1`,id:`aloha_-1`,aloha:``,disabled:!0},{label:`Aloha 0`,id:`aloha_0`,aloha:``,alohaBR:`Köln`,disabled:!0},{label:`Aloha 1`,id:`aloha_1`,aloha:`Buba`,alohaBR:`Köln`,disabled:!0},{label:`Aloha 2`,id:`aloha_2`,aloha:`Buba`,alohaBR:`Köln`,disabled:!0},{label:`Aloha 3`,id:`aloha_3`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 4`,id:`aloha_4`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 5`,id:`aloha_5`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 6`,id:`aloha_6`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 7`,id:`aloha_7`,aloha:`Alex`,alohaBR:`Düsseldorf`},{label:`Aloha 8`,id:`aloha_8`,aloha:`Alex`,alohaBR:`Düsseldorf`}],model:m(void 0)}}},ae={class:`a_columns a_columns_count_12`},oe={class:`a_column a_column_6 a_columns_count_12_touch`};function se(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_KEY_DISABLED_HEADER_`,description:`_A_SELECT_GROUP_KEY_DISABLED_DESCRIPTION_`,props:`key-disabled`},{default:d(()=>[s(`div`,ae,[s(`div`,oe,[l(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,"key-group":[`alohaBR`,`aloha`],"key-disabled":`disabled`,label:`Aloha group`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.model),1),l(f,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,"key-disabled":`disabled`,label:`Aloha`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var ce=_(ie,[[`render`,se]]);function le(){return{codeHtml:`<a-select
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
};`}}var de={name:`PageSelectLabelDescription`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=le(),{codeJs:t}=ue();return{codeHtml:e,codeJs:t,data:[{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`}],model:m(void 0)}}},fe={class:`a_columns a_columns_count_12`},pe={class:`a_column a_column_6 a_columns_count_12_touch`};function me(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_LABEL_DESCRIPTION_HEADER_`,description:`_A_UI_GROUP_LABEL_DESCRIPTION_DESCRIPTION_`,props:[`label-description`]},{default:d(()=>[s(`div`,fe,[s(`div`,pe,[l(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"label-position":`top`,"key-id":`id`,"key-label":`label`,label:`Select`,"label-description":`Aloha`,type:`select`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var he=_(de,[[`render`,me]]);function ge(){return{codeHtml:`<a-select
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
};`}}var ve={name:`PageSelectLabelNotFound`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=ge(),{codeJs:t}=_e();return{codeHtml:e,codeJs:t,data:[{label:`Aloha 0`,id:`aloha_0`},{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`},{label:`Aloha 6`,id:`aloha_6`},{label:`Aloha 7`,id:`aloha_7`},{label:`Aloha 8`,id:`aloha_8`}],model1:m(`aloha_9`),model2:m([`aloha_8`,`aloha_9`])}}},ye={class:`a_columns a_columns_count_12`},be={class:`a_column a_column_6 a_columns_count_12_touch`};function xe(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_LABEL_NOT_FOUND_HEADER_`,description:`_A_SELECT_GROUP_LABEL_NOT_FOUND_DESCRIPTION_`,props:`labelNotFound`},{default:d(()=>[s(`div`,ye,[s(`div`,be,[l(f,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Select`,"label-not-found":`_A_SELECT_LABEL_NOT_FOUND_`,type:`select`},null,8,[`modelValue`,`data`]),s(`div`,null,`model1: `+o(e.model1),1),l(f,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,data:e.data,"show-not-found":!0,"key-id":`id`,"key-label":`label`,label:`Multiselect`,"label-not-found":`_A_SELECT_LABEL_NOT_FOUND_`,type:`multiselect`},null,8,[`modelValue`,`data`]),s(`div`,null,`model2: `+o(e.model2),1)])])]),_:1},8,[`code-html`,`code-js`])}var Se=_(ve,[[`render`,xe]]);function Ce(){return{codeHtml:`<a-select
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
};`}}var Te={name:`PageSelectLabelPosition`,components:{AlohaExample:h,ASelect:g},setup(){let e=m(`1`),t=[`float`,`inset`,`top`],n=[{id:`1`,label:`Aloha`},{id:`2`,label:`Hola`}],{codeHtml:r}=Ce(),{codeJs:i}=we();return{codeHtml:r,codeJs:i,data:n,labelPositions:t,model:e}}},Ee={class:`a_columns a_columns_count_12`};function De(e,t,n,i,m,h){let g=u(`a-select`),_=u(`aloha-example`);return p(),c(_,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_LABEL_POSITION_HEADER_`,description:`_A_UI_LABEL_POSITION_DESCRIPTION_`,props:[`label-position`]},{default:d(()=>[s(`div`,Ee,[(p(!0),a(r,null,f(e.labelPositions,n=>(p(),a(`div`,{class:`a_column a_column_4 a_columns_count_12_touch`,key:n},[l(g,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`label-position: ${n}`,"label-position":n,data:e.data,"key-id":`id`,"key-label":`label`},null,8,[`modelValue`,`label`,`label-position`,`data`])]))),128))]),s(`div`,null,`model: `+o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Oe=_(Te,[[`render`,De]]);function ke(){return{codeHtml:`<a-select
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
};`}}var je={name:`PageSelectModeOnePerGroup`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=ke(),{codeJs:t}=Ae();return{codeHtml:e,codeJs:t,data:[{label:`_TXT_POSITIVE_`,id:`koeln_true`,group:`Köln`},{label:`_TXT_NEGATIVE_`,id:`koeln_false`,group:`Köln`},{label:`_TXT_NEUTRAL_`,id:`koeln_null`,group:`Köln`},{label:`_TXT_POSITIVE_`,id:`bonn_true`,group:`Bonn`},{label:`_TXT_NEGATIVE_`,id:`bonn_false`,group:`Bonn`},{label:`_TXT_NEUTRAL_`,id:`bonn_null`,group:`Bonn`},{label:`_TXT_POSITIVE_`,id:`duesseldorf_true`,group:`Düsseldorf`},{label:`_TXT_NEGATIVE_`,id:`duesseldorf_false`,group:`Düsseldorf`},{label:`_TXT_NEUTRAL_`,id:`duesseldorf_null`,group:`Düsseldorf`}],model:m(void 0)}}},Me={class:`a_columns a_columns_count_12`},Ne={class:`a_column a_column_6 a_columns_count_12_touch`};function Pe(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_MODE_ONE_PER_GROUP_HEADER_`,description:`_A_SELECT_GROUP_MODE_ONE_PER_GROUP_DESCRIPTION_`,props:`mode='one_per_group'`},{default:d(()=>[s(`div`,Me,[s(`div`,Ne,[l(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"translate-data":!0,"key-group":`group`,"key-id":`id`,"key-label":`label`,label:`Aloha`,mode:`one_per_group`,type:`multiselect`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var Fe=_(je,[[`render`,Pe]]);function Ie(){return{codeHtml:`<a-select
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
};`}}var Re={name:`PageSelectMultiselectCloseable`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=Ie(),{codeJs:t}=Le();return{codeHtml:e,codeJs:t,data:[{value:`berlin`,label:`Berlin`},{value:`hamburg`,label:`Hamburg`},{value:`munich`,label:`München`},{value:`cologne`,label:`Köln`},{value:`frankfurt`,label:`Frankfurt`}],model:m([`berlin`,`cologne`])}}},ze={class:`a_mt_2`};function Be(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_MULTISELECT_CLOSEABLE_HEADER_`,description:`_A_SELECT_GROUP_MULTISELECT_CLOSEABLE_DESCRIPTION_`,props:[`type`,`is-selection-closeable`,`is-select-all`,`is-deselect-all`,`search`]},{default:d(()=>[l(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"is-select-all":!0,"is-deselect-all":!0,search:!0,label:`_A_SELECT_EXAMPLE_CITIES_`,type:`multiselect`},null,8,[`modelValue`,`data`]),s(`div`,ze,`model: `+o(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Ve=_(Re,[[`render`,Be]]);function He(){return{codeHtml:`<a-select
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
};`}}var We={name:`PageSelectReadonly`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=He(),{codeJs:t}=Ue();return{codeHtml:e,codeJs:t,data:[{label:`Aloha -1`,id:`aloha_-1`},{label:`Aloha 0`,id:`aloha_0`},{label:`Aloha 1`,id:`aloha_1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`},{label:`Aloha 6`,id:`aloha_6`},{label:`Aloha 7`,id:`aloha_7`},{label:`Aloha 8`,id:`aloha_8`}],model1:m(`aloha_7`),model2:m([`aloha_6`,`aloha_7`]),model3:m(void 0)}}};function Ge(e,t,n,r,i,a){let o=u(`a-select`),s=u(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_READONLY_HEADER_`,description:`_A_UI_GROUP_READONLY_DESCRIPTION_`,props:[`readonly`,`readonly-default`]},{default:d(()=>[l(o,{"model-value":e.model1,data:e.data,readonly:!0,"key-id":`id`,"key-label":`label`,label:`Select 1`,type:`select`},null,8,[`model-value`,`data`]),l(o,{class:`a_mt_3`,"model-value":e.model2,data:e.data,readonly:!0,"key-id":`id`,"key-label":`label`,label:`Select 2`,type:`multiselect`},null,8,[`model-value`,`data`]),l(o,{class:`a_mt_3`,"model-value":e.model3,data:e.data,readonly:!0,"key-id":`id`,"key-label":`label`,label:`Select 3`,type:`select`},null,8,[`model-value`,`data`]),l(o,{class:`a_mt_3`,"model-value":e.model3,data:e.data,readonly:!0,"key-id":`id`,"key-label":`label`,label:`Select 4`,type:`multiselect`},null,8,[`model-value`,`data`]),l(o,{class:`a_mt_3`,"model-value":e.model3,data:e.data,readonly:!0,"help-text":`Aloha`,"key-id":`id`,"key-label":`label`,label:`Select 5`,"readonly-default":`-`,type:`select`},null,8,[`model-value`,`data`])]),_:1},8,[`code-html`,`code-js`])}var Ke=_(We,[[`render`,Ge]]);function qe(){return{codeHtml:`<a-select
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
*/`}}var Ye={name:`PageSelectRetrieve`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=qe(),{codeJs:t}=Je();return{codeHtml:e,codeJs:t,model1:m(`aloha_10`),model2:m([`aloha_2`,`aloha_10`,`aloha_11`,`aloha_998`,`aloha_999`]),url:`/aloha/assets/mock/select-base.json`,urlRetrieve:`/aloha/assets/mock/select-retrieve.json`}}},Xe={class:`a_columns a_columns_count_12`},Ze={class:`a_column a_column_6 a_columns_count_12_touch`},Qe={class:`a_column a_column_6 a_columns_count_12_touch`};function $e(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_SELECT_GROUP_RETRIEVE_DESCRIPTION_`,header:`_A_SELECT_GROUP_RETRIEVE_HEADER_`},{default:d(()=>[s(`div`,Xe,[s(`div`,Ze,[l(f,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,"show-not-found":!0,"key-id":`id`,"key-label":`label`,label:`Select with retrieve`,"label-not-found":`_A_SELECT_LABEL_NOT_FOUND_`,type:`select`,url:e.url,"url-retrieve":e.urlRetrieve},null,8,[`modelValue`,`url`,`url-retrieve`]),s(`div`,null,`model1: `+o(e.model1),1)]),s(`div`,Qe,[l(f,{modelValue:e.model2,"onUpdate:modelValue":t[1]||=t=>e.model2=t,"show-not-found":!0,"key-id":`id`,"key-label":`label`,label:`Multiselect with retrieve`,"label-not-found":`_A_SELECT_LABEL_NOT_FOUND_`,type:`multiselect`,url:e.url,"url-retrieve":e.urlRetrieve},null,8,[`modelValue`,`url`,`url-retrieve`]),s(`div`,null,`model2: `+o(e.model2),1)])])]),_:1},8,[`code-html`,`code-js`])}var et=_(Ye,[[`render`,$e]]);function tt(){return{codeHtml:`<a-select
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
};`}}var rt={name:`PageSelectSearch`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=tt(),{codeJs:t}=nt();return{codeHtml:e,codeJs:t,data:[{label:`Aloha -1`,id:`aloha_-1`,aloha:``},{label:`Aloha 0`,id:`aloha_0`,aloha:``,alohaBR:`Köln`},{label:`Aloha 1`,id:`aloha_1`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 2`,id:`aloha_2`,aloha:`Buba`,alohaBR:`Köln`},{label:`Aloha 3`,id:`aloha_3`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 4`,id:`aloha_4`,aloha:`Sandra`,alohaBR:`Köln`},{label:`Aloha 5`,id:`aloha_5`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 6`,id:`aloha_6`,aloha:`Coco`,alohaBR:`Düsseldorf`},{label:`Aloha 7`,id:`aloha_7`,aloha:`Alex`,alohaBR:`Düsseldorf`},{label:`Aloha 8`,id:`aloha_8`,aloha:`Alex`,alohaBR:`Düsseldorf`}],model:m(void 0)}}},it={class:`a_columns a_columns_count_12`},at={class:`a_column a_column_6 a_columns_count_12_touch`};function ot(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_SEARCH_HEADER_`,description:`_A_SELECT_GROUP_SEARCH_DESCRIPTION_`,props:`search`},{default:d(()=>[s(`div`,it,[s(`div`,at,[l(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-group":[`alohaBR`,`aloha`],search:!0,"search-in-group":!0,"key-id":`id`,"key-label":`label`,label:`Aloha group`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.model),1),l(f,{class:`a_mt_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,data:e.data,search:!0,"key-id":`id`,"key-label":`label`,label:`Aloha`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var st=_(rt,[[`render`,ot]]);function ct(){return{codeHtml:`<a-select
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
};`}}var ut={name:`PageSelectSearchTextInHtml`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=ct(),{codeJs:t}=lt();return{codeHtml:e,codeJs:t,data:[{label:`<span>Aloha</span> <strong>1</strong>`,title:`Aloha 1`,id:`aloha_0`,aloha:``,alohaBR:`<strong>Köln</strong>`},{label:`<span>Aloha</span> <strong>2</strong>`,title:`Aloha 2`,id:`aloha_1`,aloha:`Buba`,alohaBR:`<strong>Köln</strong>`},{label:`<span>Aloha</span> <strong>3</strong>`,title:`Aloha 3`,id:`aloha_2`,aloha:`Buba`,alohaBR:`<strong>Köln</strong>`},{label:`<span>Aloha</span> <strong>4</strong>`,title:`Aloha 4`,id:`aloha_3`,aloha:`Sandra`,alohaBR:`<strong>Köln</strong>`},{label:`<span>Aloha</span> <strong>5</strong>`,title:`Aloha 5`,id:`aloha_4`,aloha:`Sandra`,alohaBR:`<strong>Köln</strong>`},{label:`<span>Aloha</span> <strong>6</strong>`,title:`Aloha 6`,id:`aloha_5`,aloha:`Coco`,alohaBR:`<strong>Düsseldorf</strong>`},{label:`<span>Aloha</span> <strong>7</strong>`,title:`Aloha 7`,id:`aloha_6`,aloha:`Coco`,alohaBR:`<strong>Düsseldorf</strong>`},{label:`<span>Aloha</span> <strong>8</strong>`,title:`Aloha 8`,id:`aloha_7`,aloha:`Alex`,alohaBR:`<strong>Düsseldorf</strong>`},{label:`<span>Aloha</span> <strong>9</strong>`,title:`Aloha 9`,id:`aloha_8`,aloha:`Alex`,alohaBR:`<strong>Düsseldorf</strong>`}],keyTitleCallback:({item:e})=>`--${e.title}--`,model1:m([`aloha_7`]),model2:m(`aloha_7`)}}},dt={class:`a_columns a_columns_count_12`},ft={class:`a_column a_column_6 a_columns_count_12_touch`};function pt(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_UI_GROUP_SEARCH_TEXT_IN_HTML_HEADER_`,description:`_A_UI_GROUP_SEARCH_TEXT_IN_HTML_DESCRIPTION_`,props:[`search`,`search-text-in-html`,`key-title`,`key-title-callback`]},{default:d(()=>[s(`div`,dt,[s(`div`,ft,[l(f,{modelValue:e.model1,"onUpdate:modelValue":t[0]||=t=>e.model1=t,data:e.data,"key-group":[`alohaBR`,`aloha`],"search-in-group":!0,"search-text-in-html":!0,search:!0,"key-id":`id`,"key-label":`label`,"key-title":`title`,label:`Aloha group 1`,type:`multiselect`},null,8,[`modelValue`,`data`]),l(f,{class:`a_mt_3`,modelValue:e.model1,"onUpdate:modelValue":t[1]||=t=>e.model1=t,data:e.data,"key-title-callback":e.keyTitleCallback,"search-text-in-html":!0,search:!0,"key-id":`id`,"key-label":`label`,label:`Aloha 1`,type:`multiselect`},null,8,[`modelValue`,`data`,`key-title-callback`]),s(`div`,null,`model1: `+o(e.model1),1),l(f,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[2]||=t=>e.model2=t,data:e.data,"key-group":[`alohaBR`,`aloha`],"search-in-group":!0,"search-text-in-html":!0,search:!0,"key-id":`id`,"key-label":`label`,"key-title":`title`,label:`Aloha group 2`,type:`select`},null,8,[`modelValue`,`data`]),l(f,{class:`a_mt_3`,modelValue:e.model2,"onUpdate:modelValue":t[3]||=t=>e.model2=t,data:e.data,"key-title-callback":e.keyTitleCallback,"search-text-in-html":!0,search:!0,"key-id":`id`,"key-label":`label`,label:`Aloha 2`,type:`select`},null,8,[`modelValue`,`data`,`key-title-callback`]),s(`div`,null,`model2: `+o(e.model2),1)])])]),_:1},8,[`code-html`,`code-js`])}var mt=_(ut,[[`render`,pt]]);function ht(){return{codeHtml:`<a-select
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
};`}}var _t={name:`PageSelectShowSelectedFirst`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=ht(),{codeJs:t}=gt(),n=[{id:1,label:`Apple`,group:`Fruit`},{id:2,label:`Banana`,group:`Fruit`},{id:3,label:`Cherry`,group:`Fruit`},{id:4,label:`Orange`,group:`Fruit`},{id:5,label:`Carrot`,group:`Vegetables`},{id:6,label:`Tomato`,group:`Vegetables`},{id:7,label:`Broccoli`,group:`Vegetables`},{id:8,label:`Cucumber`,group:`Vegetables`},{id:9,label:`Milk`,group:`Dairy`},{id:10,label:`Cheese`,group:`Dairy`},{id:11,label:`Yogurt`,group:`Dairy`},{id:12,label:`Butter`,group:`Dairy`},{id:13,label:`Bread`,group:`Bakery`},{id:14,label:`Croissant`,group:`Bakery`},{id:15,label:`Baguette`,group:`Bakery`},{id:16,label:`Pretzel`,group:`Bakery`}],r=m(2),i=m([2,6,10,14]),a=m(7);return{codeHtml:e,codeJs:t,data:n,modelMultiselect:i,modelMultiselectGrouped:m([1,5,9,13]),modelSelect:r,modelSelectGrouped:a}}},vt={class:`a_columns a_columns_count_12`},yt={class:`a_column a_column_6 a_columns_count_12_touch`},bt={class:`a_column a_column_6 a_columns_count_12_touch`},xt={class:`a_column a_column_6 a_columns_count_12_touch`},St={class:`a_column a_column_6 a_columns_count_12_touch`};function Ct(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_SHOW_SELECTED_FIRST_HEADER_`,description:`_A_SELECT_GROUP_SHOW_SELECTED_FIRST_DESCRIPTION_`,props:`show-selected-first`},{default:d(()=>[s(`div`,vt,[s(`div`,yt,[l(f,{modelValue:e.modelSelect,"onUpdate:modelValue":t[0]||=t=>e.modelSelect=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Select`,search:!0,"show-selected-first":!0,type:`select`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.modelSelect),1)]),s(`div`,bt,[l(f,{modelValue:e.modelMultiselect,"onUpdate:modelValue":t[1]||=t=>e.modelMultiselect=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Multiselect`,"is-deselect-all":!0,"is-select-all":!0,search:!0,"show-selected-first":!0,type:`multiselect`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.modelMultiselect),1)]),s(`div`,xt,[l(f,{modelValue:e.modelSelectGrouped,"onUpdate:modelValue":t[2]||=t=>e.modelSelectGrouped=t,data:e.data,"key-group":`group`,"key-id":`id`,"key-label":`label`,label:`Select grouped`,search:!0,"show-selected-first":!0,type:`select`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.modelSelectGrouped),1)]),s(`div`,St,[l(f,{modelValue:e.modelMultiselectGrouped,"onUpdate:modelValue":t[3]||=t=>e.modelMultiselectGrouped=t,data:e.data,"key-group":`group`,"key-id":`id`,"key-label":`label`,label:`Multiselect grouped`,"is-deselect-all":!0,"is-select-all":!0,search:!0,"show-selected-first":!0,type:`multiselect`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.modelMultiselectGrouped),1)])])]),_:1},8,[`code-html`,`code-js`])}var wt=_(_t,[[`render`,Ct]]);function Tt(){return{codeHtml:`<a-select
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
};`}}var Dt={name:`PageSelectTranslateData`,components:{AlohaExample:h,ASelect:g},setup(){let{codeHtml:e}=Tt(),{codeJs:t}=Et();return{codeHtml:e,codeJs:t,data:[{label:`_A_SELECT_ELEMENT_0_`,id:`aloha_0`},{label:`_A_SELECT_ELEMENT_1_`,id:`aloha_1`},{label:`_A_SELECT_ELEMENT_2_`,id:`aloha_2`},{label:`_A_SELECT_ELEMENT_3_`,id:`aloha_3`},{label:`_A_SELECT_ELEMENT_4_`,id:`aloha_4`},{label:`_A_SELECT_ELEMENT_5_`,id:`aloha_5`},{label:`_A_SELECT_ELEMENT_6_`,id:`aloha_6`},{label:`_A_SELECT_ELEMENT_7_`,id:`aloha_7`},{label:`_A_SELECT_ELEMENT_8_`,id:`aloha_8`}],model:m(void 0)}}},Ot={class:`a_columns a_columns_count_12`},kt={class:`a_column a_column_6 a_columns_count_12_touch`};function At(e,t,n,r,i,a){let f=u(`a-select`),m=u(`aloha-example`);return p(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SELECT_GROUP_TRANSLATE_DATA_HEADER_`,description:`_A_SELECT_GROUP_TRANSLATE_DATA_DESCRIPTION_`,props:`translate-data`},{default:d(()=>[s(`div`,Ot,[s(`div`,kt,[l(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Aloha`,search:!0,"translate-data":!0,type:`select`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var jt=_(Dt,[[`render`,At]]);function Mt(){return{codeHtmlBasic:`<a-select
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
  key-id="id"
  key-label="label"
  label="_A_UI_URL_TEMPLATE_OPTIONS_"
  type="select"
/>
<div>model: {{ modelBasic }}</div>`,codeHtmlReactive:`<a-select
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
  label="_A_UI_URL_TEMPLATE_NOTE_"
/>
<a-select
  v-model="modelReactive"
  :url="urlReactive"
  :url-template-data="templateDataReactive"
  key-id="id"
  key-label="label"
  label="_A_UI_URL_TEMPLATE_OPTIONS_"
  type="select"
/>
<div>model: {{ modelReactive }}</div>`}}function Nt(){return{codeJsBasic:`import {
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
};`}}var $={name:`PageSelectUrlTemplate`,components:{AInput:v,ASelect:g,AlohaExample:h},setup(){let{codeHtmlBasic:e,codeHtmlReactive:t}=Mt(),{codeJsBasic:n,codeJsReactive:r}=Nt(),i=[{id:`base`,label:`_A_UI_URL_TEMPLATE_SOURCE_FIRST_`},{id:`retrieve`,label:`_A_UI_URL_TEMPLATE_SOURCE_SECOND_`}],a=m(void 0),o=m({file:`base`});return{codeHtmlBasic:e,codeHtmlReactive:t,codeJsBasic:n,codeJsReactive:r,modelBasic:a,modelReactive:m(void 0),sources:i,templateDataBasic:o,templateDataReactive:m({source:{file:`base`},note:``}),urlBasic:`/aloha/assets/mock/select-{{ file }}.json`,urlReactive:`/aloha/assets/mock/select-{{ source.file }}.json`}}};function Pt(e,t,n,i,c,f){let m=u(`a-select`),h=u(`aloha-example`),g=u(`a-input`);return p(),a(r,null,[l(h,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_UI_URL_TEMPLATE_BASIC_HEADER_`,description:`_A_UI_URL_TEMPLATE_BASIC_DESCRIPTION_`,props:[`url`,`url-template-data`]},{default:d(()=>[l(m,{modelValue:e.templateDataBasic.file,"onUpdate:modelValue":t[0]||=t=>e.templateDataBasic.file=t,data:e.sources,"translate-data":!0,"key-id":`id`,"key-label":`label`,label:`_A_UI_URL_TEMPLATE_SOURCE_`,type:`select`},null,8,[`modelValue`,`data`]),l(m,{modelValue:e.modelBasic,"onUpdate:modelValue":t[1]||=t=>e.modelBasic=t,url:e.urlBasic,"url-template-data":e.templateDataBasic,"key-id":`id`,"key-label":`label`,label:`_A_UI_URL_TEMPLATE_OPTIONS_`,type:`select`},null,8,[`modelValue`,`url`,`url-template-data`]),s(`div`,null,`model: `+o(e.modelBasic),1)]),_:1},8,[`code-html`,`code-js`]),l(h,{"code-html":e.codeHtmlReactive,"code-js":e.codeJsReactive,header:`_A_UI_URL_TEMPLATE_REACTIVE_HEADER_`,description:`_A_UI_URL_TEMPLATE_REACTIVE_DESCRIPTION_`,props:[`url`,`url-template-data`]},{default:d(()=>[l(m,{modelValue:e.templateDataReactive.source.file,"onUpdate:modelValue":t[2]||=t=>e.templateDataReactive.source.file=t,data:e.sources,"translate-data":!0,"key-id":`id`,"key-label":`label`,label:`_A_UI_URL_TEMPLATE_SOURCE_`,type:`select`},null,8,[`modelValue`,`data`]),l(g,{modelValue:e.templateDataReactive.note,"onUpdate:modelValue":t[3]||=t=>e.templateDataReactive.note=t,label:`_A_UI_URL_TEMPLATE_NOTE_`},null,8,[`modelValue`]),l(m,{modelValue:e.modelReactive,"onUpdate:modelValue":t[4]||=t=>e.modelReactive=t,url:e.urlReactive,"url-template-data":e.templateDataReactive,"key-id":`id`,"key-label":`label`,label:`_A_UI_URL_TEMPLATE_OPTIONS_`,type:`select`},null,8,[`modelValue`,`url`,`url-template-data`]),s(`div`,null,`model: `+o(e.modelReactive),1)]),_:1},8,[`code-html`,`code-js`])],64)}var Ft=_($,[[`render`,Pt]]);function It(){return{dataEvents:[{name:`close`,description:`_A_ALERT_EVENTS_CLOSE_DESCRIPTION_`,type:`Function`}]}}function Lt(){return{dataExposes:[{name:`close`,description:`_A_ALERT_EXPOSES_CLOSE_DESCRIPTION_`,type:`Function`},{name:`isHidden`,description:`_A_ALERT_EXPOSES_IS_HIDDEN_DESCRIPTION_`,type:`Boolean`}]}}function Rt(){let e=i(()=>b({placeholder:`_A_SELECT_COMPONENT_NAME_`}));return{pageTitle:i(()=>`ASelect${e.value?` (${e.value})`:``}`)}}function zt(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`is-close-by-button-invisible-in-viewport`,description:`_A_GLOBAL_PROPS_IS_CLOSE_BY_BUTTON_INVISIBLE_IN_VIEWPORT_DESCRIPTION_`,type:`Boolean`,default:`true`,required:!1},{name:`label-position`,description:`_A_UI_PROPS_LABEL_POSITION_DESCRIPTION_`,type:`"float" / "inset" / "top"`,default:`"float"`,required:!1},{name:`merge-data`,description:`_A_UI_PROPS_MERGE_DATA_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`show-selected-first`,description:`_A_SELECT_PROPS_SHOW_SELECTED_FIRST_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`alert-class`,description:`_A_ALERT_PROPS_ALERT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`alert-content-class`,description:`_A_ALERT_PROPS_ALERT_CONTENT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`btn-close-attributes`,description:`_A_ALERT_PROPS_BTN_CLOSE_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`closable`,description:`_A_ALERT_PROPS_CLOSABLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`error-icon`,description:`_A_UI_PROPS_ERROR_ICON_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`show-icon`,description:`_A_ALERT_PROPS_SHOW_ICON_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`html`,description:`_A_ALERT_PROPS_HTML_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon`,description:`_A_ALERT_PROPS_ICON_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon-class`,description:`_A_ALERT_PROPS_ICON_CLASS_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`is-visible`,description:`_A_ALERT_PROPS_IS_VISIBLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`removeAlertOnClose`,description:`_A_ALERT_PROPS_REMOVE_ALERT_ON_CLOSE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`safe-html`,description:`_A_ALERT_PROPS_SAFE_HTML_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`text`,description:`_A_ALERT_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text-close`,description:`_A_ALERT_PROPS_TEXT_CLOSE_DESCRIPTION_`,type:`String`,default:`_A_ALERT_CLOSE_`,required:!1},{name:`type`,description:`_A_ALERT_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`danger`,required:!1},{name:`url-retrieve`,description:`_A_UI_PROPS_URL_RETRIEVE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`url-retrieve-params`,description:`_A_UI_PROPS_URL_RETRIEVE_PARAMS_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`url`,description:`_A_UI_PROPS_URL_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`url-params`,description:`_A_UI_PROPS_URL_PARAMS_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`url-template-data`,description:`_A_UI_PROPS_URL_TEMPLATE_DATA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1}]}}function Bt(){return{dataSlots:[{name:`default`,description:`_A_ALERT_SLOTS_DEFAULT_DESCRIPTION_`}]}}var Vt={name:`PageSelect`,components:{AlohaTranslationVisibilityExample:n,PageSelectMultiselectCloseable:Ve,AIcon:y,AlohaPage:e,AlohaTableProps:t,ASelect:g,ATranslation:x,PageSelectBasic:O,PageSelectLabelPosition:Oe,PageSelectDataExtra:F,PageSelectErrorIcon:R,PageSelectExclusiveOption:G,PageSelectGroup:Q,PageSelectKeyDisabled:ce,PageSelectLabelDescription:he,PageSelectLabelNotFound:Se,PageSelectModeOnePerGroup:Fe,PageSelectReadonly:Ke,PageSelectRetrieve:et,PageSelectUrlTemplate:Ft,PageSelectSearch:st,PageSelectSearchTextInHtml:mt,PageSelectShowSelectedFirst:wt,PageSelectTranslateData:jt},setup(){let{pageTitle:e}=Rt(),{dataProps:t}=zt(),{dataSlots:n}=Bt(),{dataEvents:r}=It(),{dataExposes:i}=Lt();return{dataEvents:r,dataExposes:i,dataProps:t,dataSlots:n,pageTitle:e}},data(){return{model:void 0,modelArr:void 0,modelArr2:void 0,data:[{label:`Aloha 1`,id:`aloha_1`,group:`group 1`},{label:`Aloha 2`,id:`aloha_2`},{label:`Aloha 3`,id:`aloha_3`,group:`group 1`},{label:`Aloha 4`,id:`aloha_4`},{label:`Aloha 5`,id:`aloha_5`,group:`group 2`},{label:`AlohaAlohaAlohaAlohaAlohaAlohaAl ohaAlohaAlohaAlohaAlohaAloha AlohaAlohaAlohaAlohaAlohaAlohaAloha 6`,id:`aloha_6`,group:`group 2`},{label:`AlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAloha 7`,id:`aloha_7`,group:`group 2`},{label:`AlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAlohaAloha 8`,id:`aloha_8`}]}},methods:{getLabel({item:e}){return`callback: ${e.label}`}}},Ht={class:`a_columns a_columns_count_12`},Ut={class:`a_column a_column_6`},Wt=[`innerHTML`],Gt=[`innerHTML`],Kt=[`innerHTML`],qt=[`innerHTML`];function Jt(e,t,n,r,i,f){let m=u(`a-translation`),h=u(`aloha-translation-visibility-example`),g=u(`page-select-basic`),_=u(`page-select-label-position`),v=u(`page-select-label-description`),y=u(`page-select-error-icon`),b=u(`page-select-group`),x=u(`page-select-search`),S=u(`page-select-multiselect-closeable`),C=u(`page-select-search-text-in-html`),w=u(`page-select-show-selected-first`),T=u(`page-select-key-disabled`),E=u(`page-select-translate-data`),D=u(`page-select-data-extra`),O=u(`page-select-exclusive-option`),k=u(`page-select-readonly`),A=u(`page-select-mode-one-per-group`),j=u(`page-select-label-not-found`),M=u(`page-select-retrieve`),N=u(`page-select-url-template`),P=u(`a-select`),F=u(`a-icon`),I=u(`aloha-table-css-vars`),L=u(`aloha-page`);return p(),c(L,{"page-title":e.pageTitle},{body:d(()=>[l(m,{tag:`p`,html:`_A_SELECT_COMPONENT_DESCRIPTION_`}),l(m,{tag:`p`,html:`_A_SELECT_A11Y_DESCRIPTION_`}),l(h,{"component-name":`ASelect`,"is-field":!0}),l(g),l(_),l(v),l(y),l(b),l(x),l(S),l(C),l(w),l(T),l(E),l(D),l(O),l(k),l(A),l(j),l(M),l(N),s(`div`,null,[s(`div`,Ht,[s(`div`,Ut,[l(P,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Test label`,type:`select`,search:!0,"key-group":`group`,"sort-order-group":`desc`,"is-menu-width-as-button":!1,"menu-width-type":`by_content`},null,8,[`modelValue`,`data`]),s(`div`,null,`model: `+o(e.model),1)])]),l(P,{modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,data:e.data,"key-id":`id`,"key-label-callback":e.getLabel,label:`Test label callback`,type:`select`,search:!0,"sort-order":`desc`},null,8,[`modelValue`,`data`,`key-label-callback`]),t[4]||=s(`br`,null,null,-1),l(P,{modelValue:e.modelArr,"onUpdate:modelValue":t[2]||=t=>e.modelArr=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Test label multiselect`,type:`multiselect`,"label-position":`top`,placeholder:`placeholder`,search:!0,"is-select-all":!0,"is-deselect-all":!0,"slot-name":`test`,"max-count-multiselect":2},{test:d(({label:e,labelFiltered:t})=>[l(F,{class:`a_mr_1`,icon:`Cog`}),t?(p(),a(`span`,{key:0,innerHTML:t},null,8,Wt)):(p(),a(`span`,{key:1,innerHTML:e},null,8,Gt))]),_:1},8,[`modelValue`,`data`]),s(`div`,null,`modelArr: `+o(e.modelArr),1),t[5]||=s(`br`,null,null,-1),l(P,{modelValue:e.modelArr2,"onUpdate:modelValue":t[3]||=t=>e.modelArr2=t,data:e.data,"key-id":`id`,"key-label":`label`,label:`Test label multiselect2`,type:`multiselect`,search:!0,"is-select-all":!0,"is-deselect-all":!0,"is-selection-closeable":!1,"slot-name":`aloha`},{aloha:d(({label:e,labelFiltered:t})=>[l(F,{class:`a_mr_1`,icon:`Cog`}),t?(p(),a(`span`,{key:0,innerHTML:t},null,8,Kt)):(p(),a(`span`,{key:1,innerHTML:e},null,8,qt))]),_:1},8,[`modelValue`,`data`]),s(`div`,null,`modelArr2: `+o(e.modelArr2),1)]),l(I,{files:`components/ui/ASelect`})]),_:1},8,[`page-title`])}var Yt=_(Vt,[[`render`,Jt]]);export{Yt as default};