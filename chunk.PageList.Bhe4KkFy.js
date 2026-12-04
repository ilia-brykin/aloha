import{t as e}from"./chunk.AlohaPage.Bpg6sI1Z.js";import{t}from"./chunk.AlohaTableProps.Lnek62uV.js";import{t as n}from"./chunk.AlohaExample.Cjbw2qbP.js";import{t as r}from"./chunk.AList.BfoS5g6M.js";import{Ht as i,Tn as a,Ut as o,Wt as s,Yt as c,dn as l,hn as u,rn as d,sn as f,vn as p}from"./chunk.vendor.DFTxWoSm.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as h}from"./chunk.ASwitch.B169qZyJ.js";import{g}from"./chunk.AFieldset.ELEtIj51.js";import{l as _,t as v}from"./chunk.ATranslation.e1zgJbov.js";function y(){return{codeHtml:`<a-list
  :data="items"
  key-label="label"
></a-list>`}}function b(){return{codeJs:`import { 
  AList,
} from "aloha-vue";
    
export default {
  name: "PageListBasic",
  components: {
    AList,
  },
  setup() {
    const items = [
      {
        label: "label 1",
      },
      {
        label: "label 2",
      },
      {
        label: "label 3",
      },
      {
        label: "label 4",
      },
    ];

    return {
      items,
    };
  },
};`}}var x={name:`PageListClassGroup`,components:{AList:r,AlohaExample:n},setup(){let{codeHtml:e}=y(),{codeJs:t}=b();return{codeHtml:e,codeJs:t,items:[{label:`label 1`},{label:`label 2`},{label:`label 3`},{label:`label 4`}]}}};function S(e,t,n,r,i,a){let o=l(`a-list`),d=l(`aloha-example`);return f(),s(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`data`,`label`]},{default:u(()=>[c(o,{data:e.items,"key-label":`label`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var C=m(x,[[`render`,S]]);function w(){return{codeHtml:`<a-list
  :data="items"
  key-label="label"
  class-main="a_list_group" 
  class-item="a_list_group__item"
></a-list>
<a-list
  class="a_mt_5"
  :data="items"
  key-label="label"
  class-main="a_list_group a_list_group_gap"
  class-item="a_list_group__item"
></a-list>
<a-list
  class="a_mt_5"
  :data="items"
  key-label="label"
  class-main="a_list_group a_list_group_edge"
  class-item="a_list_group__item"
></a-list>`}}function T(){return{codeJs:`import { 
  AList,
} from "aloha-vue";
    
export default {
  name: "PageListClassGroup",
  components: {
    AList,
  },
  setup() {
    const items = [
      {
        label: "label 1",
      },
      {
        label: "label 2",
      },
      {
        label: "label 3",
      },
      {
        label: "label 4",
      },
    ];

    return {
      items,
    };
  },
};`}}var E={name:`PageListClassGroup`,components:{AList:r,AlohaExample:n},setup(){let{codeHtml:e}=w(),{codeJs:t}=T();return{codeHtml:e,codeJs:t,items:[{label:`label 1`},{label:`label 2`},{label:`label 3`},{label:`label 4`}]}}};function ee(e,t,n,r,i,a){let o=l(`a-list`),d=l(`aloha-example`);return f(),s(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LIST_GROUP_CLASS_GROUP_HEADER_`,description:`_A_LIST_GROUP_CLASS_GROUP_DESCRIPTION_`,props:[`class-main`,`class-item`]},{default:u(()=>[c(o,{data:e.items,"key-label":`label`,"class-main":`a_list_group`,"class-item":`a_list_group__item`},null,8,[`data`]),c(o,{class:`a_mt_5`,data:e.items,"key-label":`label`,"class-main":`a_list_group a_list_group_gap`,"class-item":`a_list_group__item`},null,8,[`data`]),c(o,{class:`a_mt_5`,data:e.items,"key-label":`label`,"class-main":`a_list_group a_list_group_edge`,"class-item":`a_list_group__item`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var te=m(E,[[`render`,ee]]);function D(){return{codeHtml:`<a-list
  :data="items1"
  :is-data-simple-array="true"
></a-list>
<a-list
  class="a_mt_4"
  :data="items2"
  :is-data-simple-array="true"
></a-list>`}}function O(){return{codeJs:`import { 
  AList,
} from "aloha-vue";
    
export default {
  name: "PageListIsDataSimpleArray",
  components: {
    AList,
  },
  setup() {
    const items1 = [
      "label 1",
      "label 2",
      "label 3",
      "label 4",
    ];
    const items2 = [
      "Level 1",
      [
        "Level 2",
        [
          "Level 2.1",
          "Level 2.2",
        ],
      ],
      [
        "Level 3",
        [
          "Level 3.1",
          [
            "Level 3.2",
            [
              "Level 3.2.1",
              "Level 3.2.2",
            ],
          ],
        ],
      ],
    ];

    return {
      items1,
      items2,
    };
  },
};`}}var k={name:`PageListIsDataSimpleArray`,components:{AList:r,AlohaExample:n},setup(){let{codeHtml:e}=D(),{codeJs:t}=O();return{codeHtml:e,codeJs:t,items1:[`label 1`,`label 2`,`label 3`,`label 4`],items2:[`Level 1`,[`Level 2`,[`Level 2.1`,`Level 2.2`]],[`Level 3`,[`Level 3.1`,[`Level 3.2`,[`Level 3.2.1`,`Level 3.2.2`]]]]]}}},A={class:`a_columns a_columns_count_12`},j={class:`a_column a_column_4 a_column_12_tablet`};function M(e,t,n,r,i,a){let d=l(`a-list`),p=l(`aloha-example`);return f(),s(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LIST_GROUP_IS_DATA_SIMPLE_ARRAY_HEADER_`,description:`_A_LIST_GROUP_IS_DATA_SIMPLE_ARRAY_DESCRIPTION_`,props:[`is-data-simple-array`]},{default:u(()=>[o(`div`,A,[o(`div`,j,[c(d,{data:e.items1,"is-data-simple-array":!0},null,8,[`data`]),c(d,{class:`a_mt_4`,data:e.items2,"is-data-simple-array":!0},null,8,[`data`])])])]),_:1},8,[`code-html`,`code-js`])}var N=m(k,[[`render`,M]]);function P(){return{codeHtml:`<a-switch
  v-model="modelIsHtml"
  label="_A_LIST_IS_HTML_LABEL_"
></a-switch>

<a-list
  :data="items"
  key-label="label"
  :is-html="modelIsHtml"
></a-list>
<div class="a_mt_4"></div>
<a-list
  :data="itemsWithChildren"
  key-label="label"
  key-children="children"
  :is-html="modelIsHtml"
></a-list>
<div class="a_mt_4"></div>
<a-list
  :data="itemsArrays"
  key-label="label"
  :is-data-simple-array="true"
  :is-html="modelIsHtml"
></a-list>`}}function F(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AList,
  ASwitch, 
} from "aloha-vue";
    
export default {
  name: "PageListIsHtml",
  components: {
    AList,
    ASwitch,
  },
  setup() {
    const items = [
      {
        label: "label 1",
      },
      {
        label: "label 2",
      },
      {
        label: "label 3",
      },
      {
        label: "label 4",
      },
    ];
    const itemsWithChildren = [
      {
        label: "Level 1",
        children: [
          {
            label: "Level 1.1",
            children: [
              {
                label: "Level 1.1.1",
              },
              {
                label: "Level 1.1.2",
              },
            ],
          },
          {
            label: "Level 1.2",
            children: [
              {
                label: "Level 1.2.1",
              },
            ],
          },
        ],
      },
      {
        label: "Level 2",
        children: [
          {
            label: "Level 2.1",
          },
          {
            label: "Level 2.2",
          },
        ],
      },
    ];
    const itemsArrays = [
      "Level 1",
      [
        "Level 2",
        [
          "Level 2.1",
          "Level 2.2",
        ],
      ],
      [
        "Level 3",
        [
          "Level 3.1",
          [
            "Level 3.2",
            [
              "Level 3.2.1",
              "Level 3.2.2",
            ],
          ],
        ],
      ],
    ];
    const modelIsHtml = ref(false);

    return {
      items,
      itemsWithChildren,
      itemsArrays,
      modelIsHtml,
    };
  },
};`}}var I={name:`PageListIsHtml`,components:{AList:r,AlohaExample:n,ASwitch:h},setup(){let{codeHtml:e}=P(),{codeJs:t}=F();return{codeHtml:e,codeJs:t,items:[{label:`label 1`},{label:`label 2`},{label:`label 3`},{label:`label 4`}],itemsArrays:[`Level 1`,[`Level 2`,[`Level 2.1`,`Level 2.2`]],[`Level 3`,[`Level 3.1`,[`Level 3.2`,[`Level 3.2.1`,`Level 3.2.2`]]]]],itemsWithChildren:[{label:`Level 1`,children:[{label:`Level 1.1`,children:[{label:`Level 1.1.1`},{label:`Level 1.1.2`}]},{label:`Level 1.2`,children:[{label:`Level 1.2.1`}]}]},{label:`Level 2`,children:[{label:`Level 2.1`},{label:`Level 2.2`}]}],modelIsHtml:p(!1)}}},L={class:`a_columns a_columns_count_12`},R={class:`a_column a_column_4 a_column_12_tablet`};function z(e,t,n,r,i,a){let d=l(`a-switch`),p=l(`a-list`),m=l(`aloha-example`);return f(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LIST_GROUP_IS_HTML_HEADER_`,description:`_A_LIST_GROUP_IS_HTML_DESCRIPTION_`,props:[`is-html`]},{default:u(()=>[o(`div`,L,[o(`div`,R,[c(d,{modelValue:e.modelIsHtml,"onUpdate:modelValue":t[0]||=t=>e.modelIsHtml=t,label:`is-html`},null,8,[`modelValue`]),c(p,{data:e.items,"key-label":`label`,"is-html":e.modelIsHtml},null,8,[`data`,`is-html`]),t[1]||=o(`div`,{class:`a_mt_4`},null,-1),c(p,{data:e.itemsWithChildren,"key-label":`label`,"key-children":`children`,"is-html":e.modelIsHtml},null,8,[`data`,`is-html`]),t[2]||=o(`div`,{class:`a_mt_4`},null,-1),c(p,{data:e.itemsArrays,"key-label":`label`,"is-data-simple-array":!0,"is-html":e.modelIsHtml},null,8,[`data`,`is-html`])])])]),_:1},8,[`code-html`,`code-js`])}var B=m(I,[[`render`,z]]);function V(){return{codeHtml:`<a-list
  :data="items"
  key-label="label"
  key-children="children"
></a-list>`}}function H(){return{codeJs:`import { 
  AList,
} from "aloha-vue";
    
export default {
  name: "PageListKeyChildren",
  components: {
    AList,
  },
  setup() {
    const items = [
      {
        label: "Parent 1",
        children: [
          {
            label: "Child 1" 
          },
          {
            label: "Child 2"
          }
        ],
      },
      {
        label: "Parent 2",
        children: [
          {
            label: "Child 3" 
          },
          {
            label: "Child 4"
          }
        ],
      }
    ];

    return {
      items,
    };
  },
};`}}var U={name:`PageListKeyChildren`,components:{AList:r,AlohaExample:n},setup(){let{codeHtml:e}=V(),{codeJs:t}=H();return{codeHtml:e,codeJs:t,items:[{label:`Parent 1`,children:[{label:`Child 1`},{label:`Child 2`}]},{label:`Parent 2`,children:[{label:`Child 3`},{label:`Child 4`}]}]}}};function W(e,t,n,r,i,a){let o=l(`a-list`),d=l(`aloha-example`);return f(),s(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LIST_KEY_CHILDREN_HEADER_`,description:`_A_LIST_KEY_CHILDREN_DESCRIPTION_`,props:[`key-children`]},{default:u(()=>[c(o,{data:e.items,"key-label":`label`,"key-children":`children`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var G=m(U,[[`render`,W]]);function K(){return{codeHtml:`<a-list
  :data="items1"
  key-label="label"
  key-id="id"
></a-list>
<a-list
  class="a_mt_4"
  :data="items2"
  key-label="label"
  key-id="label"
></a-list>`}}function q(){return{codeJs:`import { 
  AList,
} from "aloha-vue";
    
export default {
  name: "PageListKeyId",
  components: {
    AList,
  },
  setup() {
    const items1 = [
      {
        label: "Lorem",
        id: "1",
      },
      {
        label: "ipsum",
        id: "2",
      },
      {
        label: "dolor",
        id: "3",
      },
      {
        label: "Lorem",
        id: "4",
      },
    ];
    const items2 = [
      {
        label: "Item 1",
      },
      {
        label: "Item 2",
      },
      {
        label: "Item 3",
      },
      {
        label: "Item 4",
      },
    ];

    return {
      items1,
      items2,
    };
  },
};`}}var J={name:`PageListKeyId`,components:{AList:r,AlohaExample:n},setup(){let{codeHtml:e}=K(),{codeJs:t}=q();return{codeHtml:e,codeJs:t,items1:[{label:`Lorem`,id:`1`},{label:`ipsum`,id:`2`},{label:`dolor`,id:`3`},{label:`Lorem`,id:`4`}],items2:[{label:`Item 1`},{label:`Item 2`},{label:`Item 3`},{label:`Item 4`}]}}};function Y(e,t,n,r,i,a){let o=l(`a-list`),d=l(`aloha-example`);return f(),s(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LIST_KEY_ID_HEADER_`,description:`_A_LIST_KEY_ID_DESCRIPTION_`,props:[`key-id`]},{default:u(()=>[c(o,{data:e.items1,"key-label":`label`,"key-id":`id`},null,8,[`data`]),c(o,{class:`a_mt_4`,data:e.items2,"key-label":`label`,"key-id":`label`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var X=m(J,[[`render`,Y]]);function Z(){return{codeHtml:`<a-list
  :data="items"
  :key-label-callback="keyLabelCallback"
></a-list>`}}function Q(){return{codeJs:`import { 
  AList,
} from "aloha-vue";
    
export default {
  name: "PageListKeyLabelCallback",
  components: {
    AList,
  },
  setup() {
    const items = [
      {
        label: "label 1",
      },
      {
        label: "label 2",
      },
      {
        label: "label 3",
      },
      {
        label: "label 4",
      },
    ];

    return {
      items,
    };
  },
};`}}var ne={name:`PageListKeyLabelCallback`,components:{AList:r,AlohaExample:n},setup(){let{codeHtml:e}=Z(),{codeJs:t}=Q();return{codeHtml:e,codeJs:t,items:[{label:`Item 1`},{label:`Item 2`},{label:`Item 3`},{label:`Item 4`}],keyLabelCallback:({item:e,itemIndex:t})=>`${e.label} - Index: ${t}`}}};function re(e,t,n,r,i,a){let o=l(`a-list`),d=l(`aloha-example`);return f(),s(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LIST_KEY_LABEL_CALLBACK_HEADER_`,description:`_A_LIST_KEY_LABEL_CALLBACK_DESCRIPTION_`,props:[`key-label-callback`]},{default:u(()=>[c(o,{data:e.items,"key-label-callback":e.keyLabelCallback},null,8,[`data`,`key-label-callback`])]),_:1},8,[`code-html`,`code-js`])}var ie=m(ne,[[`render`,re]]);function ae(){return{codeHtml:`<a-list
  :data="items"
  :is-data-simple-array="true"
  :is-html="false"
  separator=", "
></a-list>
<div class="a_mt_4"></div>
<a-list
  :data="items"
  :is-data-simple-array="true"
  :is-html="false"
  separator=" + "
></a-list>
<div class="a_mt_5"></div>
<a-list
  :data="items"
  :is-data-simple-array="true"
  :is-html="true"
  separator=","
></a-list>
<div class="a_mt_4"></div>
<a-list
  :data="items"
  :is-data-simple-array="true"
  :is-html="true"
  separator=";"
></a-list>`}}function oe(){return{codeJs:`import { 
  AList,
} from "aloha-vue";
    
export default {
  name: "PageListSeparator",
  components: {
    AList,
  },
  setup() {
    const items = [
      "label 1",
      "label 2",
      "label 3",
      "label 4",
    ];

    return {
      items,
    };
  },
};`}}var se={name:`PageListSeparator`,components:{AList:r,AlohaExample:n},setup(){let{codeHtml:e}=ae(),{codeJs:t}=oe();return{codeHtml:e,codeJs:t,items:[`label 1`,`label 2`,`label 3`,`label 4`]}}},ce={class:`a_columns a_columns_count_12`},le={class:`a_column a_column_4 a_column_12_tablet`};function ue(e,t,n,r,i,a){let d=l(`a-list`),p=l(`aloha-example`);return f(),s(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LIST_GROUP_SEPARATOR_HEADER_`,description:`_A_LIST_GROUP_SEPARATOR_DESCRIPTION_`,props:[`separator`]},{default:u(()=>[o(`div`,ce,[o(`div`,le,[c(d,{data:e.items,"is-data-simple-array":!0,"is-html":!1,separator:`, `},null,8,[`data`]),t[0]||=o(`div`,{class:`a_mt_4`},null,-1),c(d,{data:e.items,"is-data-simple-array":!0,"is-html":!1,separator:` + `},null,8,[`data`]),t[1]||=o(`div`,{class:`a_mt_5`},null,-1),c(d,{data:e.items,"is-data-simple-array":!0,"is-html":!0,separator:`,`},null,8,[`data`]),t[2]||=o(`div`,{class:`a_mt_4`},null,-1),c(d,{data:e.items,"is-data-simple-array":!0,"is-html":!0,separator:`;`},null,8,[`data`])])])]),_:1},8,[`code-html`,`code-js`])}var de=m(se,[[`render`,ue]]);function fe(){return{codeHtml:`<a-list
  :data="items"
  :is-data-simple-array="true"
  :is-html="true"
  separator-html="<div aria-hidden='true'>-------------</div>"
></a-list>
<div class="a_mt_4"></div>
<a-list
  :data="items"
  :is-data-simple-array="true"
  :is-html="true"
  separator-html="<hr>"
></a-list>`}}function pe(){return{codeJs:`import { 
  AList,
} from "aloha-vue";
    
export default {
  name: "PageListSeparatorHtml",
  components: {
    AList,
  },
  setup() {
    const items = [
      "label 1",
      "label 2",
      "label 3",
      "label 4",
    ];

    return {
      items,
    };
  },
};`}}var me={name:`PageListSeparatorHtml`,components:{AList:r,AlohaExample:n},setup(){let{codeHtml:e}=fe(),{codeJs:t}=pe();return{codeHtml:e,codeJs:t,items:[`label 1`,`label 2`,`label 3`,`label 4`]}}},he={class:`a_columns a_columns_count_12`},ge={class:`a_column a_column_4 a_column_12_tablet`};function _e(e,t,n,r,i,a){let d=l(`a-list`),p=l(`aloha-example`);return f(),s(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LIST_GROUP_SEPARATOR_HTML_HEADER_`,description:`_A_LIST_GROUP_SEPARATOR_HTML_DESCRIPTION_`,props:[`separator-html`]},{default:u(()=>[o(`div`,he,[o(`div`,ge,[c(d,{data:e.items,"is-data-simple-array":!0,"is-html":!0,"separator-html":`<div aria-hidden='true'>-------------</div>`},null,8,[`data`]),t[0]||=o(`div`,{class:`a_mt_4`},null,-1),c(d,{data:e.items,"is-data-simple-array":!0,"is-html":!0,"separator-html":`<hr>`},null,8,[`data`])])])]),_:1},8,[`code-html`,`code-js`])}var ve=m(me,[[`render`,_e]]);function ye(){return{codeHtml:`<a-button class="a_btn a_btn_secondary a_mb_3" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="load"></a-button>
<a-list :data="data" :loading="loading" :skeleton="true" key-label="label"></a-list>`}}function be(){return{codeJs:`import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AList,
} from "aloha-vue";

export default {
  name: "PageListSkeleton",
  components: {
    AList,
  },
  setup() {
    const loading = ref(false);
    let timer;

    const load = () => {
      loading.value = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        loading.value = false;
      }, 5000);
    };

    onBeforeUnmount(() => {
      clearTimeout(timer);
    });
    const data = [
      { label: "Aloha 1" },
      { label: "Aloha 2" },
      { label: "Aloha 3" },
    ];

    return {
      data,
      load,
      loading,
    };
  },
};`}}var xe={name:`PageListSkeleton`,components:{AList:r,AlohaExample:n},setup(){let e=p(!1),t,n=()=>{e.value=!0,clearTimeout(t),t=setTimeout(()=>{e.value=!1},5e3)};d(()=>{clearTimeout(t)});let r=[{label:`Aloha 1`},{label:`Aloha 2`},{label:`Aloha 3`}],{codeHtml:i}=ye(),{codeJs:a}=be();return{codeHtml:i,codeJs:a,data:r,load:n,loading:e}}};function Se(e,t,n,r,i,a){let o=l(`a-button`),d=l(`a-list`),p=l(`aloha-example`);return f(),s(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SKELETON_EXAMPLE_HEADER_`,description:`_A_SKELETON_EXAMPLE_DESCRIPTION_`,props:[`loading`,`skeleton`]},{default:u(()=>[c(o,{class:`a_btn a_btn_secondary a_mb_3`,text:`_A_SKELETON_EXAMPLE_BTN_LOAD_`,disabled:e.loading,onClick:e.load},null,8,[`disabled`,`onClick`]),c(d,{data:e.data,loading:e.loading,skeleton:!0,"key-label":`label`},null,8,[`data`,`loading`])]),_:1},8,[`code-html`,`code-js`])}var Ce=m(xe,[[`render`,Se]]);function we(){return{codeHtml:`<a-radio
  v-model="modelTag"
  class="a_mb_4"
  :data="['ol', 'ul']"
  :is-data-simple-array="true"
></a-radio>

<a-list
  :data="items"
  key-label="label"
  :tag="modelTag"
></a-list>`}}function Te(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AList,
  ARadio,
} from "aloha-vue";
    
export default {
  name: "PageListTag",
  components: {
    AList,
    ARadio,
  },
  setup() {
    const items = [
      {
        label: "label 1",
      },
      {
        label: "label 2",
      },
      {
        label: "label 3",
      },
      {
        label: "label 4",
      },
    ];
    const modelTag = ref("ol");

    return {
      items,
      modelTag,
    };
  },
};`}}var Ee={name:`PageListTag`,components:{AList:r,AlohaExample:n,ARadio:g},setup(){let{codeHtml:e}=we(),{codeJs:t}=Te();return{codeHtml:e,codeJs:t,items:[{label:`label 1`},{label:`label 2`},{label:`label 3`},{label:`label 4`}],modelTag:p(`ol`)}}},De={class:`a_columns a_columns_count_12`},$={class:`a_column a_column_4 a_column_12_tablet`};function Oe(e,t,n,r,i,a){let d=l(`a-radio`),p=l(`a-list`),m=l(`aloha-example`);return f(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LIST_GROUP_TAG_HEADER_`,description:`_A_LIST_GROUP_TAG_DESCRIPTION_`,props:[`tag`]},{default:u(()=>[o(`div`,De,[o(`div`,$,[c(d,{class:`a_mb_4`,modelValue:e.modelTag,"onUpdate:modelValue":t[0]||=t=>e.modelTag=t,data:[`ol`,`ul`],"is-data-simple-array":!0},null,8,[`modelValue`]),c(p,{data:e.items,"key-label":`label`,tag:e.modelTag},null,8,[`data`,`tag`])])])]),_:1},8,[`code-html`,`code-js`])}var ke=m(Ee,[[`render`,Oe]]);function Ae(){return{codeHtml:`<a-list
  :data="items"
  key-children="items"
>
  <template
    v-slot:listItem="{ item, itemIndex }"
  >
    <pre>{{ item.label }}</pre>
  </template>
</a-list>`}}function je(){return{codeJs:`import { 
  AList,
} from "aloha-vue";
    
export default {
  name: "PageListWithSlot",
  components: {
    AList,
  },
  setup() {
    const items = [
      {
        label: "label 1",
        items: [
          {
            label: "label 1.1",
            items: [
              {
                label: "label 1.1.1",
              },
              {
                label: "label 1.1.2",
              },
              {
                label: "label 1.1.3",
              },
            ],
          },
          {
            label: "label 1.2",
          },
          {
            label: "label 1.3",
            items: [
              {
                label: "label 1.3.1",
              },
              {
                label: "label 1.3.2",
              },
              {
                label: "label 1.3.3",
              },
            ],
          },
        ],
      },
      {
        label: "level 2",
      },
      {
        label: "level 3",
      },
    ];

    return {
      items,
    };
  },
};`}}var Me={name:`PageListWithSlot`,components:{AList:r,AlohaExample:n},setup(){let{codeHtml:e}=Ae(),{codeJs:t}=je();return{codeHtml:e,codeJs:t,items:[{label:`label 1`,items:[{label:`label 1.1`,items:[{label:`label 1.1.1`},{label:`label 1.1.2`},{label:`label 1.1.3`}]},{label:`label 1.2`},{label:`label 1.3`,items:[{label:`label 1.3.1`},{label:`label 1.3.2`},{label:`label 1.3.3`}]}]},{label:`level 2`},{label:`level 3`}]}}};function Ne(e,t,n,r,i,d){let p=l(`a-list`),m=l(`aloha-example`);return f(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LIST_WITH_SLOT_HEADER_`,description:`_A_LIST_WITH_SLOT_DESCRIPTION_`,slot:`listItem`},{default:u(()=>[c(p,{data:e.items,"key-children":`items`},{listItem:u(({item:e,itemIndex:t})=>[o(`pre`,null,`+ `+a(e.label),1)]),_:1},8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var Pe=m(Me,[[`render`,Ne]]);function Fe(){let e=i(()=>_({placeholder:`_A_LIST_COMPONENT_NAME_`}));return{pageTitle:i(()=>`AList${e.value?` (${e.value})`:``}`)}}function Ie(){return{dataProps:[{name:`class-item`,description:`_A_LIST_CLASS_ITEM_PROP_DESCRIPTION_`,type:`String / Object / Array`,default:void 0,required:!1},{name:`class-main`,description:`_A_LIST_CLASS_MAIN_PROP_DESCRIPTION_`,type:`String / Object / Array`,default:void 0,required:!1},{name:`data`,description:`_A_LIST_DATA_PROP_DESCRIPTION_`,type:`Array`,default:`[]`,required:!1},{name:`is-data-simple-array`,description:`_A_LIST_IS_DATA_SIMPLE_ARRAY_PROP_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`is-html`,description:`_A_LIST_IS_HTML_PROP_DESCRIPTION_`,type:`Boolean`,default:`true`,required:!1},{name:`key-children`,description:`_A_LIST_KEY_CHILDREN_PROP_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`key-id`,description:`_A_LIST_KEY_ID_PROP_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`key-label`,description:`_A_LIST_KEY_LABEL_PROP_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`key-label-callback`,description:`_A_LIST_KEY_LABEL_CALLBACK_PROP_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`label-tag`,description:`_A_LIST_LABEL_TAG_PROP_DESCRIPTION_`,type:`String`,default:`span`,required:!1},{name:`list-item-tag`,description:`_A_LIST_LIST_ITEM_TAG_PROP_DESCRIPTION_`,type:`String`,default:`li`,required:!1},{name:`loading`,description:`_ALOHA_PROP_LOADING_SKELETON_`,type:`Boolean`,default:`false`,required:!1,since:`3.0.0`},{name:`separator`,description:`_A_LIST_SEPARATOR_PROP_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`separator-html`,description:`_A_LIST_SEPARATOR_HTML_PROP_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`tag`,description:`_A_LIST_TAG_PROP_DESCRIPTION_`,type:`String`,default:`ul`,required:!1}]}}function Le(){return{dataSlots:[{name:`listItem`,description:`_A_LIST_SLOT_DESCRIPTION_`}]}}var Re={name:`PageList`,components:{AlohaPage:e,PageListSkeleton:Ce,AlohaTableProps:t,ATranslation:v,PageListBasic:C,PageListClassGroup:te,PageListIsDataSimpleArray:N,PageListIsHtml:B,PageListKeyChildren:G,PageListKeyId:X,PageListKeyLabelCallback:ie,PageListSeparator:de,PageListSeparatorHtml:ve,PageListTag:ke,PageListWithSlot:Pe},setup(){let{pageTitle:e}=Fe(),{dataProps:t}=Ie(),{dataSlots:n}=Le();return{dataProps:t,dataSlots:n,pageTitle:e}}};function ze(e,t,n,r,i,a){let o=l(`a-translation`),d=l(`page-list-basic`),p=l(`page-list-tag`),m=l(`page-list-key-children`),h=l(`page-list-is-data-simple-array`),g=l(`page-list-is-html`),_=l(`page-list-separator`),v=l(`page-list-separator-html`),y=l(`page-list-class-group`),b=l(`page-list-key-label-callback`),x=l(`page-list-key-id`),S=l(`page-list-with-slot`),C=l(`page-list-skeleton`),w=l(`aloha-table-props`),T=l(`aloha-table-css-vars`),E=l(`aloha-page`);return f(),s(E,{"page-title":e.pageTitle},{body:u(()=>[c(o,{tag:`p`,html:`_A_LIST_COMPONENT_DESCRIPTION_`}),c(d),c(p),c(m),c(h),c(g),c(_),c(v),c(y),c(b),c(x),c(S),c(C),c(w,{data:e.dataProps},null,8,[`data`]),c(w,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),c(T,{files:[`utils/list_group`,`utils/list`,`components/ADivider`]})]),_:1},8,[`page-title`])}var Be=m(Re,[[`render`,ze]]);export{Be as default};