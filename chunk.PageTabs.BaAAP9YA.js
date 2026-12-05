import{t as e}from"./chunk.AlohaPage.DdBDTudM.js";import{t}from"./chunk.AlohaTableProps.rpn0AEcI.js";import{t as n}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as r}from"./chunk.ATabs.CBBwbFuC.js";import{Jt as i,Xt as a,Yt as o,_n as s,jn as c,ln as l,pn as u,tn as d,wn as f,xn as p}from"./chunk.vendor.DfDYYihs.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{r as h,s as g,t as _}from"./chunk.AButton.D4_DFHdM.js";import{o as v}from"./chunk.AFieldset.sUjnRhFC.js";import{q as y}from"./chunk.vendor-lodash.6GKqynKW.js";import{l as b,t as x}from"./chunk.ATranslation.D4jANxcB.js";function S(){return{codeHtml:`<a-tabs
  :data="data"
  activation="manual"
/>`}}function C(){return{codeJs:`import {
  ATabs,
} from "aloha-vue";

export default {
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];

    return {
      data,
    };
  },
};`}}var w={name:`PageTabsActivation`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],{codeHtml:t}=S(),{codeJs:n}=C();return{codeHtml:t,codeJs:n,data:e}}};function T(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_ACTIVATION_HEADER_`,description:`_A_TABS_GROUP_ACTIVATION_DESCRIPTION_`,props:[`activation`]},{default:p(()=>[d(c,{data:e.data,activation:`manual`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var E=m(w,[[`render`,T]]);function D(){return{codeHtml:`<a-tabs
  :data="data1"
  active-tab-id="3"
  key-id="id"
></a-tabs>
<a-tabs
  :active-tab-id="2"
  :data="data2"
  class="a_mt_3"
></a-tabs>`}}function O(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsActiveTabId",
  components: {
    ATabs,
  },
  setup() {
    const data1 = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
        id: "1",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
        id: "2",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
        id: "3",
      },
      {
        label: "_A_TABS_TAB_4_",
        content: "_A_TABS_CONTENT_4_",
        id: "4",
      },
    ];
    
    const data2 = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
      {
        label: "_A_TABS_TAB_4_",
        content: "_A_TABS_CONTENT_4_",
      },
    ];
    
    return {
      data1,
      data2,
    };
  },
};`}}var k={name:`PageTabsActiveTabId`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`,id:`1`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`,id:`2`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`,id:`3`},{label:`_A_TABS_TAB_4_`,content:`_A_TABS_CONTENT_4_`,id:`4`}],t=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`},{label:`_A_TABS_TAB_4_`,content:`_A_TABS_CONTENT_4_`}],{codeHtml:n}=D(),{codeJs:r}=O();return{codeHtml:n,codeJs:r,data1:e,data2:t}}};function A(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_ACTIVE_TAB_ID_HEADER_`,description:`_A_TABS_GROUP_ACTIVE_TAB_ID_DESCRIPTION_`,props:[`active-tab-id`]},{default:p(()=>[d(c,{data:e.data1,"active-tab-id":`3`,"key-id":`id`},null,8,[`data`]),d(c,{class:`a_mt_3`,"active-tab-id":2,data:e.data2},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var j=m(k,[[`render`,A]]);function M(){return{codeHtml:`<a-tabs
  :data="data"
  aria-label="_A_TABS_EXAMPLE_ARIA_LABEL_"
  key-id="id"
/>`}}function N(){return{codeJs:`import {
  ATabs,
} from "aloha-vue";

export default {
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        id: "tab1",
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        id: "tab2",
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        id: "tab3",
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];

    return {
      data,
    };
  },
};`}}var P={name:`PageTabsAriaLabel`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{id:`tab1`,label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{id:`tab2`,label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{id:`tab3`,label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],{codeHtml:t}=M(),{codeJs:n}=N();return{codeHtml:t,codeJs:n,data:e}}};function F(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_ARIA_LABEL_HEADER_`,description:`_A_TABS_GROUP_ARIA_LABEL_DESCRIPTION_`,props:[`aria-label`,`aria-labelledby`]},{default:p(()=>[d(c,{data:e.data,"aria-label":`_A_TABS_EXAMPLE_ARIA_LABEL_`,"key-id":`id`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var ee=m(P,[[`render`,F]]);function te(){return{codeHtml:`<a-tabs
  :data="data"
></a-tabs>`}}function I(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsBasic",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var L={name:`PageTabsBasic`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],{codeHtml:t}=te(),{codeJs:n}=I();return{codeHtml:t,codeJs:n,data:e}}};function R(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_TABS_BASIC_DESCRIPTION_`,props:[`data`]},{default:p(()=>[d(c,{data:e.data},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var z=m(L,[[`render`,R]]);function B(){return{codeHtml:`<a-form
  v-model="model"
  :data="dataForm"
>
  <template
    v-slot:deleteButton
  >
    <div>
      <a-element
        :disabled="!model.deleteTab"
        class="a_btn a_btn_primary"
        text="_A_GLOBAL_DELETE_"
        type="button"
        @click="deleteTab"
      ></a-element>
    </div>
  </template>
  
  <template
    v-slot:deleteButton
  >
    <div>
      <a-element
        :disabled="!model.addTab"
        class="a_btn a_btn_primary"
        text="_A_GLOBAL_ADD_"
        type="button"
        @click="deleteTab"
      ></a-element>
    </div>
  </template>
</a-form>
<a-tabs
  :data="data"
  :disabled="model.disabled"
  :is-boxed="model.isBoxed"
  :is-title-html="model.isTitleHtml"
  :is-vertical="model.isVertical"
  :title-placement="model.titlePlacement"
  key-content="label"
  key-title="label"
></a-tabs>`}}function V(){return{codeJs:`import {
  computed,
  ref,
} from "vue";

import { 
  AElement,
  AForm,
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsComplex",
  components: {
    AElement,
    AForm,
    ATabs,
  },
  setup() {
    const data = ref([
      {
        id: 1,
        label: "Lorem",
      },
      {
        id: 2,
        label: "ipsum",
      },
      {
        id: 3,
        label: "dolor",
      },
      {
        id: 4,
        label: "sit",
      },
      {
        id: 5,
        label: "amet",
      },
      {
        id: 6,
        label: "consectetur",
      },
      {
        id: 7,
        label: "adipisicing",
      },
      {
        id: 8,
        label: "elit",
      },
      {
        id: 9,
        label: "Maxime",
      },
      {
        id: 10,
        label: "mollitia",
      },
      {
        id: 11,
        label: "molestiae",
      },
      {
        id: 12,
        label: "quas",
      },
      {
        id: 13,
        label: "vel",
      },
      {
        id: 14,
        label: "sint",
      },
    ]);
    const model = ref({
      disabled: false,
      isBoxed: false,
      isTitleHtml: false,
      isVertical: false,
      titlePlacement: "top",
    });

    const dataForm = computed(() => {
      return [
        {
          id: "disabled",
          label: "_A_TABS_LABEL_DISABLED_",
          type: "switch",
          classColumn: "a_column a_column_6 a_column_12_touch",
        },
        {
          id: "isBoxed",
          label: "_A_TABS_LABEL_IS_BOXED_",
          type: "switch",
          classColumn: "a_column a_column_6 a_column_12_touch",
        },
        {
          id: "isTitleHtml",
          label: "_A_TABS_LABEL_IS_TITLE_HTML_",
          type: "switch",
          classColumn: "a_column a_column_6 a_column_12_touch",
        },
        {
          id: "isVertical",
          label: "_A_TABS_LABEL_IS_VERTICAL_",
          type: "switch",
          classColumn: "a_column a_column_6 a_column_12_touch",
        },
        {
          id: "titlePlacement",
          label: "_A_TABS_LABEL_TITLE_PLACEMENT_",
          type: "select",
          data: placements,
          isDataSimpleArray: true,
          deselectable: false,
          labelPosition: "top",
        },
        {
          id: "deleteTabs",
          label: "_A_TABS_LABEL_DELETE_TABS_",
          type: "fieldset",
          classColumn: "a_column a_column_6 a_column_12_touch",
          children: [
            {
              id: "deleteTab",
              label: "_A_TABS_TAB_",
              type: "select",
              data: data.value,
              labelPosition: "top",
              keyLabel: "label",
              keyId: "id",
              search: true,
            },
            {
              type: "template",
              slotName: "deleteButton",
            },
          ],
        },
        {
          id: "addTabs",
          label: "_A_TABS_LABEL_ADD_TABS_",
          type: "fieldset",
          classColumn: "a_column a_column_6 a_column_12_touch",
          children: [
            {
              id: "addTab",
              label: "_A_TABS_TAB_",
              type: "text",
              labelPosition: "top",
            },
            {
              type: "template",
              slotName: "addButton",
            },
          ],
        },
      ];
    });

    const deleteTab = () => {
      const TAB_INDEX = findIndex(data.value, ["id", model.value.deleteTab]);
      if (TAB_INDEX !== -1) {
        data.value.splice(TAB_INDEX, 1);
      }
      model.value.deleteTab = undefined;
    };

    const addTab = () => {
      const LAST_ID = data.value[data.value.length - 1]?.id || 0;
      data.value.push({
        label: model.value.addTab,
        id: LAST_ID + 1,
      });

      model.value.addTab = undefined;
    };
    
    return {
      addTab,
      data,
      dataForm,
      deleteTab,
      model,
    };
  },
};`}}var H={name:`PageTabsComplex`,components:{AElement:h,AForm:v,AlohaExample:n,ATabs:r},setup(){let e=f([{id:1,label:`Lorem`},{id:2,label:`ipsum`},{id:3,label:`dolor`},{id:4,label:`sit`},{id:5,label:`amet`},{id:6,label:`consectetur`},{id:7,label:`adipisicing`},{id:8,label:`elit`},{id:9,label:`Maxime`},{id:10,label:`mollitia`},{id:11,label:`molestiae`},{id:12,label:`quas`},{id:13,label:`vel`},{id:14,label:`sint`}]),t=f({disabled:!1,isBoxed:!1,isTitleHtml:!1,isVertical:!1,titlePlacement:`top`}),n=i(()=>[{id:`disabled`,label:`_A_TABS_LABEL_DISABLED_`,type:`switch`,classColumn:`a_column a_column_6 a_column_12_touch`},{id:`isBoxed`,label:`_A_TABS_LABEL_IS_BOXED_`,type:`switch`,classColumn:`a_column a_column_6 a_column_12_touch`},{id:`isTitleHtml`,label:`_A_TABS_LABEL_IS_TITLE_HTML_`,type:`switch`,classColumn:`a_column a_column_6 a_column_12_touch`},{id:`isVertical`,label:`_A_TABS_LABEL_IS_VERTICAL_`,type:`switch`,classColumn:`a_column a_column_6 a_column_12_touch`},{id:`titlePlacement`,label:`_A_TABS_LABEL_TITLE_PLACEMENT_`,type:`select`,data:g,isDataSimpleArray:!0,deselectable:!1,labelPosition:`top`},{id:`deleteTabs`,label:`_A_TABS_LABEL_DELETE_TABS_`,type:`fieldset`,classColumn:`a_column a_column_6 a_column_12_touch`,children:[{id:`deleteTab`,label:`_A_TABS_TAB_`,type:`select`,data:e.value,labelPosition:`top`,keyLabel:`label`,keyId:`id`,search:!0},{type:`template`,slotName:`deleteButton`}]},{id:`addTabs`,label:`_A_TABS_LABEL_ADD_TABS_`,type:`fieldset`,classColumn:`a_column a_column_6 a_column_12_touch`,children:[{id:`addTab`,label:`_A_TABS_TAB_`,type:`text`,labelPosition:`top`},{type:`template`,slotName:`addButton`}]}]),r=()=>{let n=y(e.value,[`id`,t.value.deleteTab]);n!==-1&&e.value.splice(n,1),t.value.deleteTab=void 0},a=()=>{let n=e.value[e.value.length-1]?.id||0;e.value.push({label:t.value.addTab,id:n+1}),t.value.addTab=void 0},{codeHtml:o}=B(),{codeJs:s}=V();return{addTab:a,codeHtml:o,codeJs:s,data:e,dataForm:n,deleteTab:r,model:t}}};function U(e,t,n,r,i,c){let l=s(`a-element`),f=s(`a-form`),m=s(`a-tabs`),h=s(`aloha-example`);return u(),a(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_COMPLEX_HEADER_`,description:`_A_TABS_GROUP_COMPLEX_DESCRIPTION_`},{default:p(()=>[d(f,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.dataForm},{deleteButton:p(()=>[o(`div`,null,[d(l,{class:`a_btn a_btn_primary`,disabled:!e.model.deleteTab,text:`_A_GLOBAL_DELETE_`,type:`button`,onClick:e.deleteTab},null,8,[`disabled`,`onClick`])])]),addButton:p(()=>[o(`div`,null,[d(l,{class:`a_btn a_btn_primary`,disabled:!e.model.addTab,text:`_A_GLOBAL_ADD_`,type:`button`,onClick:e.addTab},null,8,[`disabled`,`onClick`])])]),_:1},8,[`modelValue`,`data`]),d(m,{data:e.data,disabled:e.model.disabled,"is-boxed":e.model.isBoxed,"is-title-html":e.model.isTitleHtml,"is-vertical":e.model.isVertical,"title-placement":e.model.titlePlacement,"key-content":`label`,"key-title":`label`},null,8,[`data`,`disabled`,`is-boxed`,`is-title-html`,`is-vertical`,`title-placement`])]),_:1},8,[`code-html`,`code-js`])}var W=m(H,[[`render`,U]]);function G(){return{codeHtml:`<a-tabs
  :data="data"
  :disabled="true"
></a-tabs>`}}function K(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsDisabled",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var q={name:`PageTabsDisabled`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],{codeHtml:t}=G(),{codeJs:n}=K();return{codeHtml:t,codeJs:n,data:e}}};function J(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_DISABLED_HEADER_`,description:`_A_TABS_GROUP_DISABLED_DESCRIPTION_`,props:[`disabled`]},{default:p(()=>[d(c,{data:e.data,disabled:!0},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var Y=m(q,[[`render`,J]]);function X(){return{codeHtml:`<a-tabs
  :data="data"
  key-id="slotTab"
>
  <template
    v-slot:tab1="{ activeTabId, contentId, index, isActive, parentId, tab, tabId }"
  >
    <a-translation
      class="a_mr_2"
      tag="span"
      text="_A_TABS_TAB_"
    ></a-translation>
    <span>{{ index + 1 }}</span>
  </template>
  
  <template
    v-slot:tab2="{ activeTabId, contentId, index, isActive, parentId, tab, tabId }"
  >
    <a-translation
      class="a_mr_2"
      tag="span"
      text="_A_TABS_TAB_"
    ></a-translation>
    <span>{{ index + 1 }}</span>
  </template>
  
  <template
    v-slot:tab3="{ activeTabId, contentId, index, isActive, parentId, tab, tabId }"
  >
    <a-translation
      class="a_mr_2"
      tag="span"
      text="_A_TABS_TAB_"
    ></a-translation>
    <span>{{ index + 1 }}</span>
  </template>
  
  <template
    v-slot:content1="{ activeTabId, contentId, index, isActive, parentId, tab, tabId }"
  >
    <span>{{ tabId }}</span>
  </template>
  
  <template
    v-slot:content2="{ activeTabId, contentId, index, isActive, parentId, tab, tabId }"
  >
    <span>{{ tabId }}</span>
  </template>
  
  <template
    v-slot:content3="{ activeTabId, contentId, index, isActive, parentId, tab, tabId }"
  >
    <span>{{ tabId }}</span>
  </template>
</a-tabs>`}}function Z(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
import ATranslation from "aloha-vue/src/ATranslation/ATranslation";
    
export default {
  name: "PageTabsDynamicSlots",
  components: {
    ATabs,
    ATranslation,
  },
  setup() {
    const data = [
      {
        slotTab: "tab1",
        slotContent: "content1",
      },
      {
        slotTab: "tab2",
        slotContent: "content2",
      },
      {
        slotTab: "tab3",
        slotContent: "content3",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var Q={name:`PageTabsDynamicSlots`,components:{AlohaExample:n,ATabs:r,ATranslation:x},setup(){let e=[{slotTab:`tab1`,slotContent:`content1`},{slotTab:`tab2`,slotContent:`content2`},{slotTab:`tab3`,slotContent:`content3`}],{codeHtml:t}=X(),{codeJs:n}=Z();return{codeHtml:t,codeJs:n,data:e}}};function ne(e,t,n,r,i,l){let f=s(`a-translation`),m=s(`a-tabs`),h=s(`aloha-example`);return u(),a(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_DYNAMIC_SLOTS_HEADER_`,description:`_A_TABS_GROUP_DYNAMIC_SLOTS_DESCRIPTION_`,props:[`data`],slots:[`slotTab`,`slotContent`]},{default:p(()=>[d(m,{data:e.data,"key-id":`slotTab`},{tab1:p(({activeTabId:e,contentId:t,index:n,isActive:r,parentId:i,tab:a,tabId:s})=>[d(f,{class:`a_mr_2`,tag:`span`,text:`_A_TABS_TAB_`}),o(`span`,null,c(n+1),1)]),tab2:p(({activeTabId:e,contentId:t,index:n,isActive:r,parentId:i,tab:a,tabId:s})=>[d(f,{class:`a_mr_2`,tag:`span`,text:`_A_TABS_TAB_`}),o(`span`,null,c(n+1),1)]),tab3:p(({activeTabId:e,contentId:t,index:n,isActive:r,parentId:i,tab:a,tabId:s})=>[d(f,{class:`a_mr_2`,tag:`span`,text:`_A_TABS_TAB_`}),o(`span`,null,c(n+1),1)]),content1:p(({activeTabId:e,contentId:t,index:n,isActive:r,parentId:i,tab:a,tabId:s})=>[o(`span`,null,c(s),1)]),content2:p(({activeTabId:e,contentId:t,index:n,isActive:r,parentId:i,tab:a,tabId:s})=>[o(`span`,null,c(s),1)]),content3:p(({activeTabId:e,contentId:t,index:n,isActive:r,parentId:i,tab:a,tabId:s})=>[o(`span`,null,c(s),1)]),_:1},8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var re=m(Q,[[`render`,ne]]);function ie(){return{codeHtml:`<a-tabs
  :data="data"
  :is-boxed="true"
></a-tabs>
<a-tabs
  :data="data"
  :is-boxed="false"
  class="a_mt_3"
></a-tabs>`}}function ae(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsIsBoxed",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var oe={name:`PageTabsIsBoxed`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],{codeHtml:t}=ie(),{codeJs:n}=ae();return{codeHtml:t,codeJs:n,data:e}}};function se(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_IS_BOXED_HEADER_`,description:`_A_TABS_GROUP_IS_BOXED_DESCRIPTION_`,props:[`is-boxed`]},{default:p(()=>[d(c,{data:e.data,"is-boxed":!0},null,8,[`data`]),d(c,{class:`a_mt_3`,data:e.data,"is-boxed":!1},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var ce=m(oe,[[`render`,se]]);function le(){return{codeHtml:`<a-tabs
  :data="data"
  :active-tab-id="activeTabId"
  :is-change-outside="true"
  key-id="id"
  @change="changeTab"
></a-tabs>`}}function ue(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsIsChangeOutside",
  components: {
    ATabs,
  },
  setup() {
    const activeTabId = ref("1");
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
        id: "1",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
        id: "2",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
        id: "3",
      },
      {
        label: "_A_TABS_TAB_4_",
        content: "_A_TABS_CONTENT_4_",
        id: "4",
      },
    ];

    const changeTab = ({ $event, tab, tabId, index }) => {
      console.log("$event, tab, tabId, index", $event, tab, tabId, index);
      activeTabId.value = tabId;
    };
    
    return {
      activeTabId,
      changeTab,
      data,
    };
  },
};`}}var de={name:`PageTabsIsChangeOutside`,components:{AlohaExample:n,ATabs:r},setup(){let e=f(`1`),t=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`,id:`1`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`,id:`2`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`,id:`3`},{label:`_A_TABS_TAB_4_`,content:`_A_TABS_CONTENT_4_`,id:`4`}],n=({$event:t,tab:n,tabId:r,index:i})=>{console.log(`$event, tab, tabId, index`,t,n,r,i),e.value=r},{codeHtml:r}=le(),{codeJs:i}=ue();return{activeTabId:e,changeTab:n,codeHtml:r,codeJs:i,data:t}}};function fe(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_IS_CHANGE_OUTSIDE_HEADER_`,description:`_A_TABS_GROUP_IS_CHANGE_OUTSIDE_DESCRIPTION_`,props:[`is-change-outside`,`active-tab-id`],emits:[`change`]},{default:p(()=>[d(c,{data:e.data,"active-tab-id":e.activeTabId,"is-change-outside":!0,"key-id":`id`,onChange:e.changeTab},null,8,[`data`,`active-tab-id`,`onChange`])]),_:1},8,[`code-html`,`code-js`])}var pe=m(de,[[`render`,fe]]);function me(){return{codeHtml:`<a-tabs
  :data="data"
  :is-vertical="true"
></a-tabs>
<a-tabs
  :data="data"
  :is-boxed="true"
  :is-vertical="true"
  class="a_mt_3"
></a-tabs>
<a-tabs
  :data="data"
  :is-vertical="false"
  class="a_mt_3"
></a-tabs>`}}function he(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsIsVertical",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var ge={name:`PageTabsIsVertical`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],{codeHtml:t}=me(),{codeJs:n}=he();return{codeHtml:t,codeJs:n,data:e}}};function _e(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_IS_VERTICAL_HEADER_`,description:`_A_TABS_GROUP_IS_VERTICAL_DESCRIPTION_`,props:[`is-vertical`]},{default:p(()=>[d(c,{data:e.data,"is-vertical":!0},null,8,[`data`]),d(c,{class:`a_mt_3`,data:e.data,"is-boxed":!0,"is-vertical":!0},null,8,[`data`]),d(c,{class:`a_mt_3`,data:e.data,"is-vertical":!1},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var ve=m(ge,[[`render`,_e]]);function ye(){return{codeHtml:`<a-tabs
  :data="data"
  key-active="active"
></a-tabs>`}}function be(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsKeyActive",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
        active: true,
      },
      {
        label: "_A_TABS_TAB_4_",
        content: "_A_TABS_CONTENT_4_",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var xe={name:`PageTabsKeyActive`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`,active:!0},{label:`_A_TABS_TAB_4_`,content:`_A_TABS_CONTENT_4_`}],{codeHtml:t}=ye(),{codeJs:n}=be();return{codeHtml:t,codeJs:n,data:e}}};function Se(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_KEY_ACTIVE_HEADER_`,description:`_A_TABS_GROUP_KEY_ACTIVE_DESCRIPTION_`,props:[`key-active`]},{default:p(()=>[d(c,{data:e.data,"key-active":`active`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var Ce=m(xe,[[`render`,Se]]);function we(){return{codeHtml:`<a-tabs
  :data="data"
  key-content="aloha"
></a-tabs>`}}function Te(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsKeyContent",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        aloha: "<strong>_A_TABS_CONTENT_1_</strong>",
      },
      {
        label: "_A_TABS_TAB_2_",
        aloha: "<strong>_A_TABS_CONTENT_2_</strong>",
      },
      {
        label: "_A_TABS_TAB_3_",
        aloha: "<strong>_A_TABS_CONTENT_3_</strong>",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var Ee={name:`PageTabsKeyContent`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,aloha:`<strong>_A_TABS_CONTENT_1_</strong>`},{label:`_A_TABS_TAB_2_`,aloha:`<strong>_A_TABS_CONTENT_2_</strong>`},{label:`_A_TABS_TAB_3_`,aloha:`<strong>_A_TABS_CONTENT_3_</strong>`}],{codeHtml:t}=we(),{codeJs:n}=Te();return{codeHtml:t,codeJs:n,data:e}}};function De(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_KEY_CONTENT_HEADER_`,description:`_A_TABS_GROUP_KEY_CONTENT_DESCRIPTION_`,props:[`key-content`]},{default:p(()=>[d(c,{data:e.data,"key-content":`aloha`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var Oe=m(Ee,[[`render`,De]]);function ke(){return{codeHtml:`<a-tabs
  :data="data"
  key-disabled="disabled"
></a-tabs>`}}function Ae(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsKeyDisabled",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
        disabled: true,
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
        disabled: true,
      },
      {
        label: "_A_TABS_TAB_4_",
        content: "_A_TABS_CONTENT_4_",
        disabled: false,
      },
    ];
    
    return {
      data,
    };
  },
};`}}var je={name:`PageTabsKeyDisabled`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`,disabled:!0},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`,disabled:!0},{label:`_A_TABS_TAB_4_`,content:`_A_TABS_CONTENT_4_`,disabled:!1}],{codeHtml:t}=ke(),{codeJs:n}=Ae();return{codeHtml:t,codeJs:n,data:e}}};function Me(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_KEY_DISABLED_HEADER_`,description:`_A_TABS_GROUP_KEY_DISABLED_DESCRIPTION_`,props:[`key-disabled`]},{default:p(()=>[d(c,{data:e.data,"key-disabled":`disabled`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var Ne=m(je,[[`render`,Me]]);function Pe(){return{codeHtml:`<a-tabs
  :data="data"
  key-id="id"
></a-tabs>`}}function Fe(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsKeyId",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
        id: "1",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
        id: "2",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
        id: "3",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var Ie={name:`PageTabsKeyId`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`,id:`1`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`,id:`2`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`,id:`3`}],{codeHtml:t}=Pe(),{codeJs:n}=Fe();return{codeHtml:t,codeJs:n,data:e}}};function Le(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_KEY_ID_HEADER_`,description:`_A_TABS_GROUP_KEY_ID_DESCRIPTION_`,props:[`key-id`]},{default:p(()=>[d(c,{data:e.data,"key-id":`id`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var Re=m(Ie,[[`render`,Le]]);function ze(){return{codeHtml:`<a-tabs
  :data="data"
  key-label="name"
></a-tabs>`}}function Be(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsKeyLabel",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        name: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        name: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        name: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var Ve={name:`PageTabsKeyLabel`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{name:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{name:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{name:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],{codeHtml:t}=ze(),{codeJs:n}=Be();return{codeHtml:t,codeJs:n,data:e}}};function He(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_KEY_LABEL_HEADER_`,description:`_A_TABS_GROUP_KEY_LABEL_DESCRIPTION_`,props:[`key-label`]},{default:p(()=>[d(c,{data:e.data,"key-label":`name`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var Ue=m(Ve,[[`render`,He]]);function We(){return{codeHtml:`<a-tabs
  :data="data"
  key-title="label"
></a-tabs>`}}function Ge(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsKeyTitle",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var Ke={name:`PageTabsKeyTitle`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],{codeHtml:t}=We(),{codeJs:n}=Ge();return{codeHtml:t,codeJs:n,data:e}}};function qe(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_KEY_TITLE_HEADER_`,description:`_A_TABS_GROUP_KEY_TITLE_DESCRIPTION_`,props:[`key-title`]},{default:p(()=>[d(c,{data:e.data,"key-title":`label`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var Je=m(Ke,[[`render`,qe]]);function Ye(){return{codeHtml:`<a-tabs
  :data="data"
  key-id="id"
  render-content="once"
/>`}}function Xe(){return{codeJs:`import {
  ATabs,
} from "aloha-vue";

export default {
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        id: "tab1",
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        id: "tab2",
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        id: "tab3",
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];

    return {
      data,
    };
  },
};`}}var Ze={name:`PageTabsRenderContent`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{id:`tab1`,label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{id:`tab2`,label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{id:`tab3`,label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],{codeHtml:t}=Ye(),{codeJs:n}=Xe();return{codeHtml:t,codeJs:n,data:e}}};function Qe(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_RENDER_CONTENT_HEADER_`,description:`_A_TABS_GROUP_RENDER_CONTENT_DESCRIPTION_`,props:[`render-content`]},{default:p(()=>[d(c,{data:e.data,"key-id":`id`,"render-content":`once`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var $e=m(Ze,[[`render`,Qe]]);function et(){return{codeHtml:`<a-button class="a_btn a_btn_secondary a_mb_3" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="load"></a-button>
<a-tabs :data="data" :loading="loading" :skeleton="true"></a-tabs>`}}function tt(){return{codeJs:`import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  ATabs,
} from "aloha-vue";

export default {
  name: "PageTabsSkeleton",
  components: {
    AButton,
    ATabs,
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
      { label: "Aloha 1", content: "Lorem ipsum dolor sit amet." },
      { label: "Aloha 2", content: "Consectetur adipiscing elit." },
    ];

    return {
      data,
      load,
      loading,
    };
  },
};`}}var nt={name:`PageTabsSkeleton`,components:{AButton:_,AlohaExample:n,ATabs:r},setup(){let e=f(!1),t,n=()=>{e.value=!0,clearTimeout(t),t=setTimeout(()=>{e.value=!1},5e3)};l(()=>{clearTimeout(t)});let r=[{label:`Aloha 1`,content:`Lorem ipsum dolor sit amet.`},{label:`Aloha 2`,content:`Consectetur adipiscing elit.`}],{codeHtml:i}=et(),{codeJs:a}=tt();return{codeHtml:i,codeJs:a,data:r,load:n,loading:e}}};function rt(e,t,n,r,i,o){let c=s(`a-button`),l=s(`a-tabs`),f=s(`aloha-example`);return u(),a(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SKELETON_EXAMPLE_HEADER_`,description:`_A_SKELETON_EXAMPLE_DESCRIPTION_`,props:[`loading`,`skeleton`]},{default:p(()=>[d(c,{class:`a_btn a_btn_secondary a_mb_3`,text:`_A_SKELETON_EXAMPLE_BTN_LOAD_`,disabled:e.loading,onClick:e.load},null,8,[`disabled`,`onClick`]),d(l,{data:e.data,loading:e.loading,skeleton:!0},null,8,[`data`,`loading`])]),_:1},8,[`code-html`,`code-js`])}var it=m(nt,[[`render`,rt]]);function at(){return{codeHtml:`<a-tabs
  :data="data"
  key-id="id"
>
  <template
    v-slot:tab="{ activeTabId, contentId, index, isActive, parentId, tab, tabId }"
  >
    <span>{{ index + 1 }}</span>
    <a-element
      :icon-left="tab.icon"
      class="a_ml_2"
      type="text"
    ></a-element>
    <a-translation
      :text="tab.name"
      class="a_ml_2"
      tag="span"
    ></a-translation>
  </template>
  
  <template
    v-slot:content="{ activeTabId, contentId, index, isActive, parentId, tab, tabId }"
  >
    <span>{{ tab.content }}</span>
  </template>
</a-tabs>`}}function ot(){return{codeJs:`import {
  AElement,
  ATabs,
  ATranslation,
} from "aloha-vue";
    
export default {
  name: "PageTabsStaticSlots",
  components: {
    AElement,
    ATabs,
    ATranslation,
  },
  setup() {
    const data = [
      {
        id: "1",
        name: "_A_TABS_TAB_1_",
        icon: "Gear",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        id: "2",
        name: "_A_TABS_TAB_2_",
        icon: "CodeSquare",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        id: "3",
        name: "_A_TABS_TAB_3_",
        icon: "EjectFill",
        content: "_A_TABS_CONTENT_3_",
      },
      {
        id: "4",
        name: "_A_TABS_TAB_4_",
        icon: "InputCursor",
        content: "_A_TABS_CONTENT_4_",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var st={name:`PageTabsStaticSlots`,components:{AElement:h,AlohaExample:n,ATabs:r,ATranslation:x},setup(){let e=[{id:`1`,name:`_A_TABS_TAB_1_`,icon:`Gear`,content:`_A_TABS_CONTENT_1_`},{id:`2`,name:`_A_TABS_TAB_2_`,icon:`CodeSquare`,content:`_A_TABS_CONTENT_2_`},{id:`3`,name:`_A_TABS_TAB_3_`,icon:`EjectFill`,content:`_A_TABS_CONTENT_3_`},{id:`4`,name:`_A_TABS_TAB_4_`,icon:`InputCursor`,content:`_A_TABS_CONTENT_4_`}],{codeHtml:t}=at(),{codeJs:n}=ot();return{codeHtml:t,codeJs:n,data:e}}};function ct(e,t,n,r,i,l){let f=s(`a-element`),m=s(`a-translation`),h=s(`a-tabs`),g=s(`aloha-example`);return u(),a(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_STATIC_SLOTS_HEADER_`,description:`_A_TABS_GROUP_STATIC_SLOTS_DESCRIPTION_`,props:[`data`],slots:[`tab`,`content`]},{default:p(()=>[d(h,{data:e.data,"key-id":`id`},{tab:p(({activeTabId:e,contentId:t,index:n,isActive:r,parentId:i,tab:a,tabId:s})=>[o(`span`,null,c(n+1),1),d(f,{class:`a_ml_2`,"icon-left":a.icon,type:`text`},null,8,[`icon-left`]),d(m,{class:`a_ml_2`,text:a.name,tag:`span`},null,8,[`text`])]),content:p(({activeTabId:e,contentId:t,index:n,isActive:r,parentId:i,tab:a,tabId:s})=>[o(`span`,null,c(a.content),1)]),_:1},8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var lt=m(st,[[`render`,ct]]);function ut(){return{codeHtml:`<a-tabs
  :data="data"
  :is-title-html="true"
  key-title="label"
></a-tabs>`}}function dt(){return{codeJs:`import { 
  ATabs,
} from "aloha-vue";
    
export default {
  name: "PageTabsTitleHtml",
  components: {
    ATabs,
  },
  setup() {
    const data = [
      {
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];
    
    return {
      data,
    };
  },
};`}}var ft={name:`PageTabsTitleHtml`,components:{AlohaExample:n,ATabs:r},setup(){let e=[{label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],{codeHtml:t}=ut(),{codeJs:n}=dt();return{codeHtml:t,codeJs:n,data:e}}};function $(e,t,n,r,i,o){let c=s(`a-tabs`),l=s(`aloha-example`);return u(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_TITLE_HTML_HEADER_`,description:`_A_TABS_GROUP_TITLE_HTML_DESCRIPTION_`,props:[`is-title-html`,`key-title`]},{default:p(()=>[d(c,{data:e.data,"is-title-html":!0,"key-title":`label`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var pt=m(ft,[[`render`,$]]);function mt(){return{codeHtml:`<a-tabs
  v-model:active-tab-id="activeTabId"
  :data="data"
  key-id="id"
/>
<p class="a_my_3">active-tab-id: {{ activeTabId }}</p>
<a-button
  class="a_btn a_btn_secondary"
  text="_A_TABS_EXAMPLE_OPEN_TAB_3_"
  @click="activeTabId = 'tab3'"
/>`}}function ht(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  ATabs,
} from "aloha-vue";

export default {
  components: {
    AButton,
    ATabs,
  },
  setup() {
    const data = [
      {
        id: "tab1",
        label: "_A_TABS_TAB_1_",
        content: "_A_TABS_CONTENT_1_",
      },
      {
        id: "tab2",
        label: "_A_TABS_TAB_2_",
        content: "_A_TABS_CONTENT_2_",
      },
      {
        id: "tab3",
        label: "_A_TABS_TAB_3_",
        content: "_A_TABS_CONTENT_3_",
      },
    ];
    const activeTabId = ref("tab1");

    return {
      activeTabId,
      data,
    };
  },
};`}}var gt={name:`PageTabsVModel`,components:{AlohaExample:n,AButton:_,ATabs:r},setup(){let e=[{id:`tab1`,label:`_A_TABS_TAB_1_`,content:`_A_TABS_CONTENT_1_`},{id:`tab2`,label:`_A_TABS_TAB_2_`,content:`_A_TABS_CONTENT_2_`},{id:`tab3`,label:`_A_TABS_TAB_3_`,content:`_A_TABS_CONTENT_3_`}],t=f(`tab1`),{codeHtml:n}=mt(),{codeJs:r}=ht();return{codeHtml:n,codeJs:r,activeTabId:t,data:e}}},_t={class:`a_my_3`};function vt(e,t,n,r,i,l){let f=s(`a-tabs`),m=s(`a-button`),h=s(`aloha-example`);return u(),a(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TABS_GROUP_V_MODEL_HEADER_`,description:`_A_TABS_GROUP_V_MODEL_DESCRIPTION_`,props:[`active-tab-id`]},{default:p(()=>[d(f,{"active-tab-id":e.activeTabId,"onUpdate:activeTabId":t[0]||=t=>e.activeTabId=t,data:e.data,"key-id":`id`},null,8,[`active-tab-id`,`data`]),o(`p`,_t,`active-tab-id: `+c(e.activeTabId),1),d(m,{class:`a_btn a_btn_secondary`,text:`_A_TABS_EXAMPLE_OPEN_TAB_3_`,onClick:t[1]||=t=>e.activeTabId=`tab3`})]),_:1},8,[`code-html`,`code-js`])}var yt=m(gt,[[`render`,vt]]);function bt(){return{dataEvents:[{name:`change`,description:`_A_TABS_EVENTS_CHANGE_DESCRIPTION_`,type:`Function`},{name:`update:activeTabId`,description:`_A_TABS_EVENTS_UPDATE_ACTIVE_TAB_ID_DESCRIPTION_`,type:`Function`}]}}function xt(){let e=i(()=>b({placeholder:`_A_TABS_COMPONENT_NAME_`}));return{pageTitle:i(()=>`ATabs${e.value?` (${e.value})`:``}`)}}function St(){return{dataProps:[{name:`activation`,description:`_A_TABS_PROPS_ACTIVATION_DESCRIPTION_`,type:`String`,default:`auto`,required:!1},{name:`aria-label`,description:`_A_TABS_PROPS_ARIA_LABEL_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`aria-labelledby`,description:`_A_TABS_PROPS_ARIA_LABELLEDBY_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`active-tab-id`,description:`_A_TABS_PROPS_ACTIVE_TAB_ID_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`data`,description:`_A_TABS_PROPS_DATA_DESCRIPTION_`,type:`Array`,default:void 0,required:!0},{name:`disabled`,description:`_A_TABS_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`id`,description:`_A_GLOBAL_PROPS_ID_DESCRIPTION_`,type:`String`,default:`() => uniqueId("a_tabs_")`,required:!1},{name:`is-boxed`,description:`_A_TABS_PROPS_IS_BOXED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-change-outside`,description:`_A_TABS_PROPS_IS_CHANGE_OUTSIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-title-html`,description:`_A_GLOBAL_PROPS_IS_TITLE_HTML_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-vertical`,description:`_A_TABS_PROPS_IS_VERTICAL_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`key-active`,description:`_A_TABS_PROPS_KEY_ACTIVE_DESCRIPTION_`,type:`String`,default:`active`,required:!1},{name:`key-content`,description:`_A_TABS_PROPS_KEY_CONTENT_DESCRIPTION_`,type:`String`,default:`content`,required:!1},{name:`key-disabled`,description:`_A_TABS_PROPS_KEY_DISABLED_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`key-id`,description:`_A_TABS_PROPS_KEY_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`key-label`,description:`_A_TABS_PROPS_KEY_LABEL_DESCRIPTION_`,type:`String`,default:`label`,required:!1},{name:`key-title`,description:`_A_TABS_PROPS_KEY_TITLE_DESCRIPTION_`,type:`String`,default:`title`,required:!1},{name:`loading`,description:`_ALOHA_PROP_LOADING_SKELETON_`,type:`Boolean`,default:`false`,required:!1,since:`3.0.0`},{name:`render-content`,description:`_A_TABS_PROPS_RENDER_CONTENT_DESCRIPTION_`,type:`String`,default:`all`,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`title-placement`,description:`_A_GLOBAL_PROPS_TITLE_PLACEMENT_DESCRIPTION_`,type:`String`,default:`top`,required:!1}]}}function Ct(){return{dataSlots:[{name:`content`,description:`_A_TABS_SLOTS_CONTENT_DESCRIPTION_`},{name:`slotContent`,description:`_A_TABS_SLOTS_SLOT_CONTENT_DESCRIPTION_`},{name:`slotTab`,description:`_A_TABS_SLOTS_SLOT_TAB_DESCRIPTION_`},{name:`tab`,description:`_A_TABS_SLOTS_TAB_DESCRIPTION_`}]}}var wt={name:`PageTabs`,components:{AlohaPage:e,PageTabsSkeleton:it,AlohaTableProps:t,ATranslation:x,PageTabsActivation:E,PageTabsActiveTabId:j,PageTabsBasic:z,PageTabsRenderContent:$e,PageTabsVModel:yt,PageTabsAriaLabel:ee,PageTabsComplex:W,PageTabsDisabled:Y,PageTabsDynamicSlots:re,PageTabsIsBoxed:ce,PageTabsIsChangeOutside:pe,PageTabsIsVertical:ve,PageTabsKeyActive:Ce,PageTabsKeyContent:Oe,PageTabsKeyDisabled:Ne,PageTabsKeyId:Re,PageTabsKeyLabel:Ue,PageTabsKeyTitle:Je,PageTabsStaticSlots:lt,PageTabsTitleHtml:pt},setup(){let{pageTitle:e}=xt(),{dataProps:t}=St(),{dataEvents:n}=bt(),{dataSlots:r}=Ct();return{dataEvents:n,dataProps:t,dataSlots:r,pageTitle:e}}};function Tt(e,t,n,r,i,o){let c=s(`a-translation`),l=s(`page-tabs-basic`),f=s(`page-tabs-aria-label`),m=s(`page-tabs-activation`),h=s(`page-tabs-disabled`),g=s(`page-tabs-key-disabled`),_=s(`page-tabs-key-label`),v=s(`page-tabs-key-content`),y=s(`page-tabs-key-title`),b=s(`page-tabs-title-html`),x=s(`page-tabs-is-boxed`),S=s(`page-tabs-is-vertical`),C=s(`page-tabs-key-id`),w=s(`page-tabs-key-active`),T=s(`page-tabs-active-tab-id`),E=s(`page-tabs-v-model`),D=s(`page-tabs-is-change-outside`),O=s(`page-tabs-render-content`),k=s(`page-tabs-static-slots`),A=s(`page-tabs-dynamic-slots`),j=s(`page-tabs-complex`),M=s(`page-tabs-skeleton`),N=s(`aloha-table-props`),P=s(`aloha-table-css-vars`),F=s(`aloha-page`);return u(),a(F,{"page-title":e.pageTitle},{body:p(()=>[d(c,{tag:`p`,html:`_A_TABS_COMPONENT_DESCRIPTION_`}),d(l),d(f),d(m),d(h),d(g),d(_),d(v),d(y),d(b),d(x),d(S),d(C),d(w),d(T),d(E),d(D),d(O),d(k),d(A),d(j),d(M),d(N,{data:e.dataProps},null,8,[`data`]),d(N,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),d(N,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),d(P,{files:`components/ATabs`})]),_:1},8,[`page-title`])}var Et=m(wt,[[`render`,Tt]]);export{Et as default};