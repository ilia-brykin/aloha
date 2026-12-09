import{t as e}from"./chunk.AlohaPage.Ce-4LVHX.js";import{t}from"./chunk.AlohaTableProps.DxXgzrvQ.js";import{t as n}from"./chunk.AlohaTableTranslate.CP-09ccb.js";import{Jt as r,Qt as i,Xt as a,Yt as o,Zt as s,_n as c,jn as l,ln as u,pn as d,tn as f,wn as p,xn as m}from"./chunk.vendor.DfDYYihs.js";import{t as h}from"./chunk.AlohaExample.j9Vizbxj.js";import{t as g}from"./chunk.ATree.BcRtsAlv.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as v}from"./chunk.AButton.Bqcin1Q7.js";import{t as y}from"./chunk.AInput.CGvn2B5o.js";import{l as b,t as x}from"./chunk.ATranslation.C7PPB2JP.js";function S(){return{codeHtml:`<a-tree
  v-model:selected="selected"
  :data="data"
  aria-label="Company structure"
></a-tree>
<div>selected: {{ selected }}</div>`}}function C(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeBasic",
  components: {
    ATree,
  },
  setup() {
    const data = [
      {
        id: "management",
        label: "Management",
      },
      {
        id: "it",
        label: "IT",
        children: [
          {
            id: "development",
            label: "Development",
            children: [
              { id: "frontend", label: "Frontend" },
              { id: "backend", label: "Backend" },
              { id: "qa", label: "Quality assurance" },
            ],
          },
          { id: "support", label: "Support" },
          { id: "security", label: "Security", disabled: true },
        ],
      },
      {
        id: "sales",
        label: "Sales",
        children: [
          { id: "sales_europe", label: "Europe" },
          { id: "sales_asia", label: "Asia" },
        ],
      },
    ];

    const selected = ref(undefined);

    return {
      data,
      selected,
    };
  },
};`}}var w={name:`PageTreeBasic`,components:{AlohaExample:h,ATree:g},setup(){let e=[{id:`management`,label:`Management`},{id:`it`,label:`IT`,children:[{id:`development`,label:`Development`,children:[{id:`frontend`,label:`Frontend`},{id:`backend`,label:`Backend`},{id:`qa`,label:`Quality assurance`}]},{id:`support`,label:`Support`},{id:`security`,label:`Security`,disabled:!0}]},{id:`sales`,label:`Sales`,children:[{id:`sales_europe`,label:`Europe`},{id:`sales_asia`,label:`Asia`}]}],t=p(void 0),{codeHtml:n}=S(),{codeJs:r}=C();return{codeHtml:n,codeJs:r,data:e,selected:t}}},T={class:`a_mt_2`};function ee(e,t,n,r,i,s){let u=c(`a-tree`),p=c(`aloha-example`);return d(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_TREE_GROUP_BASIC_DESCRIPTION_`,props:[`data`,`selected`,`aria-label`]},{default:m(()=>[f(u,{selected:e.selected,"onUpdate:selected":t[0]||=t=>e.selected=t,data:e.data,"aria-label":`_A_TREE_EXAMPLE_LABEL_`},null,8,[`selected`,`data`]),o(`div`,T,`selected: `+l(e.selected),1)]),_:1},8,[`code-html`,`code-js`])}var te=_(w,[[`render`,ee]]);function E(){return{codeHtml:`<a-tree
  v-model="checked"
  :data="data"
  :is-checkbox="true"
  :is-check-strictly="true"
  :is-expand-all="true"
  aria-label="Company structure"
></a-tree>
<div>model-value: {{ checked }}</div>`}}function D(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeCheckStrictly",
  components: {
    ATree,
  },
  setup() {
    const data = [
      {
        id: "management",
        label: "Management",
      },
      {
        id: "it",
        label: "IT",
        children: [
          {
            id: "development",
            label: "Development",
            children: [
              { id: "frontend", label: "Frontend" },
              { id: "backend", label: "Backend" },
              { id: "qa", label: "Quality assurance" },
            ],
          },
          { id: "support", label: "Support" },
          { id: "security", label: "Security", disabled: true },
        ],
      },
      {
        id: "sales",
        label: "Sales",
        children: [
          { id: "sales_europe", label: "Europe" },
          { id: "sales_asia", label: "Asia" },
        ],
      },
    ];

    const checked = ref(["it"]);

    return {
      checked,
      data,
    };
  },
};`}}var O={name:`PageTreeCheckStrictly`,components:{AlohaExample:h,ATree:g},setup(){let e=[{id:`management`,label:`Management`},{id:`it`,label:`IT`,children:[{id:`development`,label:`Development`,children:[{id:`frontend`,label:`Frontend`},{id:`backend`,label:`Backend`},{id:`qa`,label:`Quality assurance`}]},{id:`support`,label:`Support`},{id:`security`,label:`Security`,disabled:!0}]},{id:`sales`,label:`Sales`,children:[{id:`sales_europe`,label:`Europe`},{id:`sales_asia`,label:`Asia`}]}],t=p([`it`]),{codeHtml:n}=E(),{codeJs:r}=D();return{checked:t,codeHtml:n,codeJs:r,data:e}}},k={class:`a_mt_2`};function A(e,t,n,r,i,s){let u=c(`a-tree`),p=c(`aloha-example`);return d(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TREE_GROUP_CHECK_STRICTLY_HEADER_`,description:`_A_TREE_GROUP_CHECK_STRICTLY_DESCRIPTION_`,props:[`is-check-strictly`]},{default:m(()=>[f(u,{modelValue:e.checked,"onUpdate:modelValue":t[0]||=t=>e.checked=t,data:e.data,"is-checkbox":!0,"is-check-strictly":!0,"is-expand-all":!0,"aria-label":`_A_TREE_EXAMPLE_LABEL_`},null,8,[`modelValue`,`data`]),o(`div`,k,`model-value: `+l(e.checked),1)]),_:1},8,[`code-html`,`code-js`])}var j=_(O,[[`render`,A]]);function M(){return{codeHtml:`<a-tree
  ref="treeRef"
  v-model="checked"
  :data="data"
  :is-checkbox="true"
  :default-expand-level="2"
  aria-label="Company structure"
></a-tree>
<div>model-value: {{ checked }}</div>
<div>getCheckedItems({ isLeafOnly: true }): {{ leafLabels }}</div>`}}function N(){return{codeJs:`import {
  computed,
  ref,
} from "vue";

import {
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeCheckbox",
  components: {
    ATree,
  },
  setup() {
    const data = [
      {
        id: "management",
        label: "Management",
      },
      {
        id: "it",
        label: "IT",
        children: [
          {
            id: "development",
            label: "Development",
            children: [
              { id: "frontend", label: "Frontend" },
              { id: "backend", label: "Backend" },
              { id: "qa", label: "Quality assurance" },
            ],
          },
          { id: "support", label: "Support" },
          { id: "security", label: "Security", disabled: true },
        ],
      },
      {
        id: "sales",
        label: "Sales",
        children: [
          { id: "sales_europe", label: "Europe" },
          { id: "sales_asia", label: "Asia" },
        ],
      },
    ];

    const checked = ref(["frontend", "backend"]);
    const treeRef = ref(undefined);

    const leafLabels = computed(() => {
      // checked is read here, so the list is updated after every change
      return checked.value && treeRef.value ?
        treeRef.value.getCheckedItems({ isLeafOnly: true }).map(item => item.label) :
        [];
    });

    return {
      checked,
      data,
      leafLabels,
      treeRef,
    };
  },
};`}}var P={name:`PageTreeCheckbox`,components:{AlohaExample:h,ATree:g},setup(){let e=[{id:`management`,label:`Management`},{id:`it`,label:`IT`,children:[{id:`development`,label:`Development`,children:[{id:`frontend`,label:`Frontend`},{id:`backend`,label:`Backend`},{id:`qa`,label:`Quality assurance`}]},{id:`support`,label:`Support`},{id:`security`,label:`Security`,disabled:!0}]},{id:`sales`,label:`Sales`,children:[{id:`sales_europe`,label:`Europe`},{id:`sales_asia`,label:`Asia`}]}],t=p([`frontend`,`backend`]),n=p(void 0),i=r(()=>t.value&&n.value?n.value.getCheckedItems({isLeafOnly:!0}).map(e=>e.label):[]),{codeHtml:a}=M(),{codeJs:o}=N();return{checked:t,codeHtml:a,codeJs:o,data:e,leafLabels:i,treeRef:n}}},F={class:`a_mt_2`};function I(e,t,n,r,i,s){let u=c(`a-tree`),p=c(`aloha-example`);return d(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TREE_GROUP_CHECKBOX_HEADER_`,description:`_A_TREE_GROUP_CHECKBOX_DESCRIPTION_`,props:[`is-checkbox`,`model-value`,`is-check-on-click-node`]},{default:m(()=>[f(u,{ref:`treeRef`,modelValue:e.checked,"onUpdate:modelValue":t[0]||=t=>e.checked=t,data:e.data,"is-checkbox":!0,"default-expand-level":2,"aria-label":`_A_TREE_EXAMPLE_LABEL_`},null,8,[`modelValue`,`data`]),o(`div`,F,`model-value: `+l(e.checked),1),o(`div`,null,`getCheckedItems({ isLeafOnly: true }): `+l(e.leafLabels),1)]),_:1},8,[`code-html`,`code-js`])}var L=_(P,[[`render`,I]]);function R(){return{codeHtml:`<a-button
  class="a_btn a_btn_secondary a_btn_small"
  text="Expand all"
  @click="treeRef.expandAll()"
></a-button>
<a-button
  class="a_btn a_btn_secondary a_btn_small"
  text="Collapse all"
  @click="treeRef.collapseAll()"
></a-button>
<a-tree
  ref="treeRef"
  v-model:expanded="expanded"
  :data="data"
  :default-expand-level="1"
  aria-label="Company structure"
></a-tree>
<div>expanded: {{ expanded }}</div>

<a-tree
  :data="data"
  :is-accordion="true"
  aria-label="Company structure"
></a-tree>

<a-tree
  :data="data"
  :is-expand-on-click-node="false"
  aria-label="Company structure"
></a-tree>`}}function z(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeExpand",
  components: {
    AButton,
    ATree,
  },
  setup() {
    const data = [
      {
        id: "management",
        label: "Management",
      },
      {
        id: "it",
        label: "IT",
        children: [
          {
            id: "development",
            label: "Development",
            children: [
              { id: "frontend", label: "Frontend" },
              { id: "backend", label: "Backend" },
              { id: "qa", label: "Quality assurance" },
            ],
          },
          { id: "support", label: "Support" },
          { id: "security", label: "Security", disabled: true },
        ],
      },
      {
        id: "sales",
        label: "Sales",
        children: [
          { id: "sales_europe", label: "Europe" },
          { id: "sales_asia", label: "Asia" },
        ],
      },
    ];

    const expanded = ref(undefined);
    const treeRef = ref(undefined);

    return {
      data,
      expanded,
      treeRef,
    };
  },
};`}}var B={name:`PageTreeExpand`,components:{AlohaExample:h,AButton:v,ATree:g},setup(){let e=[{id:`management`,label:`Management`},{id:`it`,label:`IT`,children:[{id:`development`,label:`Development`,children:[{id:`frontend`,label:`Frontend`},{id:`backend`,label:`Backend`},{id:`qa`,label:`Quality assurance`}]},{id:`support`,label:`Support`},{id:`security`,label:`Security`,disabled:!0}]},{id:`sales`,label:`Sales`,children:[{id:`sales_europe`,label:`Europe`},{id:`sales_asia`,label:`Asia`}]}],t=p(void 0),n=p(void 0),{codeHtml:r}=R(),{codeJs:i}=z();return{codeHtml:r,codeJs:i,data:e,expanded:t,treeRef:n}}},V={class:`a_d_flex a_gap_2 a_mb_3`},H={class:`a_mt_2`};function U(e,t,n,r,i,s){let u=c(`a-button`),p=c(`a-tree`),h=c(`aloha-example`);return d(),a(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TREE_GROUP_EXPAND_HEADER_`,description:`_A_TREE_GROUP_EXPAND_DESCRIPTION_`,props:[`default-expand-level`,`is-expand-all`,`is-accordion`,`is-expand-on-click-node`,`expanded`]},{default:m(()=>[o(`div`,V,[f(u,{class:`a_btn a_btn_secondary a_btn_small`,text:`_A_TREE_EXAMPLE_EXPAND_ALL_`,onClick:t[0]||=t=>e.treeRef.expandAll()}),f(u,{class:`a_btn a_btn_secondary a_btn_small`,text:`_A_TREE_EXAMPLE_COLLAPSE_ALL_`,onClick:t[1]||=t=>e.treeRef.collapseAll()})]),f(p,{ref:`treeRef`,expanded:e.expanded,"onUpdate:expanded":t[2]||=t=>e.expanded=t,data:e.data,"default-expand-level":1,"aria-label":`_A_TREE_EXAMPLE_LABEL_`},null,8,[`expanded`,`data`]),o(`div`,H,`expanded: `+l(e.expanded),1),t[3]||=o(`h3`,{class:`a_mt_4`},`is-accordion`,-1),f(p,{data:e.data,"is-accordion":!0,"aria-label":`_A_TREE_EXAMPLE_LABEL_`},null,8,[`data`]),t[4]||=o(`h3`,{class:`a_mt_4`},`is-expand-on-click-node: false`,-1),f(p,{data:e.data,"is-expand-on-click-node":!1,"aria-label":`_A_TREE_EXAMPLE_LABEL_`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var W=_(B,[[`render`,U]]);function G(){return{codeHtml:`<a-input
  v-model="searchModel"
  class="a_mb_3"
  label="Search"
  type="search"
></a-input>
<a-tree
  v-model:selected="selected"
  :json="json"
  :search-model="searchModel"
  :default-expand-level="1"
  aria-label="JSON"
></a-tree>
<div>selected: {{ selected }}</div>`}}function K(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInput,
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeJson",
  components: {
    AInput,
    ATree,
  },
  setup() {
    const json = {
      id: 42,
      name: "Anna Becker",
      email: "anna.becker@example.com",
      active: true,
      manager: null,
      roles: ["admin", "editor"],
      address: {
        street: "Hauptstraße 1",
        city: "Berlin",
        geo: { lat: 52.52, lng: 13.405 },
      },
    };
    const searchModel = ref("");
    const selected = ref(undefined);

    return {
      json,
      searchModel,
      selected,
    };
  },
};`}}var q={name:`PageTreeJson`,components:{AlohaExample:h,AInput:y,ATree:g},setup(){let e={id:42,name:`Anna Becker`,email:`anna.becker@example.com`,active:!0,manager:null,roles:[`admin`,`editor`],address:{street:`Hauptstraße 1`,city:`Berlin`,geo:{lat:52.52,lng:13.405}}},t=p(``),n=p(void 0),{codeHtml:r}=G(),{codeJs:i}=K();return{codeHtml:r,codeJs:i,json:e,searchModel:t,selected:n}}},J={class:`a_mt_2`};function Y(e,t,n,r,i,s){let u=c(`a-input`),p=c(`a-tree`),h=c(`aloha-example`);return d(),a(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TREE_GROUP_JSON_HEADER_`,description:`_A_TREE_GROUP_JSON_DESCRIPTION_`,props:[`json`,`default-expand-level`]},{default:m(()=>[f(u,{class:`a_mb_3`,modelValue:e.searchModel,"onUpdate:modelValue":t[0]||=t=>e.searchModel=t,label:`_A_TREE_EXAMPLE_SEARCH_`,type:`search`},null,8,[`modelValue`]),f(p,{selected:e.selected,"onUpdate:selected":t[1]||=t=>e.selected=t,json:e.json,"search-model":e.searchModel,"default-expand-level":1,"aria-label":`JSON`},null,8,[`selected`,`json`,`search-model`]),o(`div`,J,`selected: `+l(e.selected),1)]),_:1},8,[`code-html`,`code-js`])}var X=_(q,[[`render`,Y]]);function Z(){return{codeHtml:`<a-tree
  v-model:selected="selected"
  :data="data"
  key-id="uuid"
  key-label="meta.title"
  key-children="subordinates"
  :key-disabled="({ item }) => !item.active"
  :is-expand-all="true"
  aria-label="Employees"
></a-tree>
<div>selected: {{ selected }}</div>`}}function Q(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeKeys",
  components: {
    ATree,
  },
  setup() {
    // JSON as it comes from an API
    const data = [
      {
        uuid: "7c1e",
        active: true,
        meta: { title: "Anna Becker, CEO" },
        subordinates: [
          { uuid: "9a2f", active: true, meta: { title: "Ben Ott, CTO" } },
          { uuid: "3d8b", active: false, meta: { title: "Clara Lenz, CFO" } },
        ],
      },
    ];
    const selected = ref(undefined);

    return {
      data,
      selected,
    };
  },
};`}}var ne={name:`PageTreeKeys`,components:{AlohaExample:h,ATree:g},setup(){let e=[{uuid:`7c1e`,active:!0,meta:{title:`Anna Becker, CEO`},subordinates:[{uuid:`9a2f`,active:!0,meta:{title:`Ben Ott, CTO`}},{uuid:`3d8b`,active:!1,meta:{title:`Clara Lenz, CFO`}}]}],t=p(void 0),{codeHtml:n}=Z(),{codeJs:r}=Q();return{codeHtml:n,codeJs:r,data:e,selected:t}}},re={class:`a_mt_2`};function ie(e,t,n,r,i,s){let u=c(`a-tree`),p=c(`aloha-example`);return d(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TREE_GROUP_KEYS_HEADER_`,description:`_A_TREE_GROUP_KEYS_DESCRIPTION_`,props:[`key-id`,`key-label`,`key-children`,`key-disabled`]},{default:m(()=>[f(u,{selected:e.selected,"onUpdate:selected":t[0]||=t=>e.selected=t,data:e.data,"key-id":`uuid`,"key-label":`meta.title`,"key-children":`subordinates`,"key-disabled":({item:e})=>!e.active,"is-expand-all":!0,"aria-label":`_A_TREE_EXAMPLE_LABEL_EMPLOYEES_`},null,8,[`selected`,`data`,`key-disabled`]),o(`div`,re,`selected: `+l(e.selected),1)]),_:1},8,[`code-html`,`code-js`])}var ae=_(ne,[[`render`,ie]]);function oe(){return{codeHtml:`<a-tree
  :data="data"
  :load="load"
  aria-label="Folders"
></a-tree>`}}function se(){return{codeJs:`import {
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeLazy",
  components: {
    ATree,
  },
  setup() {
    const data = [
      { id: "documents", label: "Documents" },
      { id: "photos", label: "Photos" },
      { id: "readme", label: "readme.txt", isLeaf: true },
    ];

    // Simulated request. Return a Promise with the children; isLeaf marks nodes without children.
    const load = ({ item, level }) => {
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(level < 3 ?
            [
              { id: \`\${ item.id }_a\`, label: \`\${ item.label } A\` },
              { id: \`\${ item.id }_b\`, label: \`\${ item.label } B\` },
              { id: \`\${ item.id }_file\`, label: "file.pdf", isLeaf: true },
            ] :
            []);
        }, 800);
      });
    };

    return {
      data,
      load,
    };
  },
};`}}var ce={name:`PageTreeLazy`,components:{AlohaExample:h,ATree:g},setup(){let e=[{id:`documents`,label:`Documents`},{id:`photos`,label:`Photos`},{id:`readme`,label:`readme.txt`,isLeaf:!0}],t=({item:e,level:t})=>new Promise(n=>{setTimeout(()=>{n(t<3?[{id:`${e.id}_a`,label:`${e.label} A`},{id:`${e.id}_b`,label:`${e.label} B`},{id:`${e.id}_file`,label:`file.pdf`,isLeaf:!0}]:[])},800)}),{codeHtml:n}=oe(),{codeJs:r}=se();return{codeHtml:n,codeJs:r,data:e,load:t}}};function le(e,t,n,r,i,o){let s=c(`a-tree`),l=c(`aloha-example`);return d(),a(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TREE_GROUP_LAZY_HEADER_`,description:`_A_TREE_GROUP_LAZY_DESCRIPTION_`,props:[`load`,`key-is-leaf`]},{default:m(()=>[f(s,{data:e.data,load:e.load,"aria-label":`_A_TREE_EXAMPLE_LABEL_FOLDERS_`},null,8,[`data`,`load`])]),_:1},8,[`code-html`,`code-js`])}var ue=_(ce,[[`render`,le]]);function de(){return{codeHtml:`<a-input
  v-model="searchModel"
  class="a_mb_3"
  label="Search"
  type="search"
></a-input>
<a-tree
  :data="data"
  :search-model="searchModel"
  aria-label="Company structure"
></a-tree>`}}function fe(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInput,
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeSearch",
  components: {
    AInput,
    ATree,
  },
  setup() {
    const data = [
      {
        id: "management",
        label: "Management",
      },
      {
        id: "it",
        label: "IT",
        children: [
          {
            id: "development",
            label: "Development",
            children: [
              { id: "frontend", label: "Frontend" },
              { id: "backend", label: "Backend" },
              { id: "qa", label: "Quality assurance" },
            ],
          },
          { id: "support", label: "Support" },
          { id: "security", label: "Security", disabled: true },
        ],
      },
      {
        id: "sales",
        label: "Sales",
        children: [
          { id: "sales_europe", label: "Europe" },
          { id: "sales_asia", label: "Asia" },
        ],
      },
    ];

    const searchModel = ref("end");

    return {
      data,
      searchModel,
    };
  },
};`}}var pe={name:`PageTreeSearch`,components:{AlohaExample:h,AInput:y,ATree:g},setup(){let e=[{id:`management`,label:`Management`},{id:`it`,label:`IT`,children:[{id:`development`,label:`Development`,children:[{id:`frontend`,label:`Frontend`},{id:`backend`,label:`Backend`},{id:`qa`,label:`Quality assurance`}]},{id:`support`,label:`Support`},{id:`security`,label:`Security`,disabled:!0}]},{id:`sales`,label:`Sales`,children:[{id:`sales_europe`,label:`Europe`},{id:`sales_asia`,label:`Asia`}]}],t=p(`end`),{codeHtml:n}=de(),{codeJs:r}=fe();return{codeHtml:n,codeJs:r,data:e,searchModel:t}}};function me(e,t,n,r,i,o){let s=c(`a-input`),l=c(`a-tree`),u=c(`aloha-example`);return d(),a(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TREE_GROUP_SEARCH_HEADER_`,description:`_A_TREE_GROUP_SEARCH_DESCRIPTION_`,props:[`search-model`,`filter-method`]},{default:m(()=>[f(s,{class:`a_mb_3`,modelValue:e.searchModel,"onUpdate:modelValue":t[0]||=t=>e.searchModel=t,label:`_A_TREE_EXAMPLE_SEARCH_`,type:`search`},null,8,[`modelValue`]),f(l,{data:e.data,"search-model":e.searchModel,"aria-label":`_A_TREE_EXAMPLE_LABEL_`},null,8,[`data`,`search-model`])]),_:1},8,[`code-html`,`code-js`])}var he=_(pe,[[`render`,me]]);function ge(){return{codeHtml:`<a-button class="a_btn a_btn_secondary a_mb_3" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="load"></a-button>
<a-tree :data="data" :loading="loading" :skeleton="true" aria-label="Aloha"></a-tree>`}}function _e(){return{codeJs:`import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeSkeleton",
  components: {
    AButton,
    ATree,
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
      { id: "it", label: "IT", children: [{ id: "dev", label: "Development" }] },
      { id: "sales", label: "Sales" },
    ];

    return {
      data,
      load,
      loading,
    };
  },
};`}}var ve={name:`PageTreeSkeleton`,components:{AButton:v,AlohaExample:h,ATree:g},setup(){let e=p(!1),t,n=()=>{e.value=!0,clearTimeout(t),t=setTimeout(()=>{e.value=!1},5e3)};u(()=>{clearTimeout(t)});let r=[{id:`it`,label:`IT`,children:[{id:`dev`,label:`Development`}]},{id:`sales`,label:`Sales`}],{codeHtml:i}=ge(),{codeJs:a}=_e();return{codeHtml:i,codeJs:a,data:r,load:n,loading:e}}};function ye(e,t,n,r,i,o){let s=c(`a-button`),l=c(`a-tree`),u=c(`aloha-example`);return d(),a(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SKELETON_EXAMPLE_HEADER_`,description:`_A_SKELETON_EXAMPLE_DESCRIPTION_`,props:[`loading`,`skeleton`]},{default:m(()=>[f(s,{class:`a_btn a_btn_secondary a_mb_3`,text:`_A_SKELETON_EXAMPLE_BTN_LOAD_`,disabled:e.loading,onClick:e.load},null,8,[`disabled`,`onClick`]),f(l,{data:e.data,loading:e.loading,skeleton:!0,"aria-label":`Aloha`},null,8,[`data`,`loading`])]),_:1},8,[`code-html`,`code-js`])}var be=_(ve,[[`render`,ye]]);function xe(){return{codeHtml:`<a-tree
  :data="data"
  :is-expand-all="true"
  aria-label="Company structure"
>
  <template v-slot:node="{ item, label, isLeaf }">
    <span class="a_d_flex a_align_items_center a_gap_2">
      <span>{{ label }}</span>
      <span
        v-if="!isLeaf"
        class="a_badge a_badge_secondary a_pill_rounded"
      >{{ item.children.length }}</span>
    </span>
  </template>
</a-tree>`}}function Se(){return{codeJs:`import {
  ATree,
} from "aloha-vue";

export default {
  name: "PageTreeSlot",
  components: {
    ATree,
  },
  setup() {
    const data = [
      {
        id: "management",
        label: "Management",
      },
      {
        id: "it",
        label: "IT",
        children: [
          {
            id: "development",
            label: "Development",
            children: [
              { id: "frontend", label: "Frontend" },
              { id: "backend", label: "Backend" },
              { id: "qa", label: "Quality assurance" },
            ],
          },
          { id: "support", label: "Support" },
          { id: "security", label: "Security", disabled: true },
        ],
      },
      {
        id: "sales",
        label: "Sales",
        children: [
          { id: "sales_europe", label: "Europe" },
          { id: "sales_asia", label: "Asia" },
        ],
      },
    ];

    return {
      data,
    };
  },
};`}}var Ce={name:`PageTreeSlot`,components:{AlohaExample:h,ATree:g},setup(){let e=[{id:`management`,label:`Management`},{id:`it`,label:`IT`,children:[{id:`development`,label:`Development`,children:[{id:`frontend`,label:`Frontend`},{id:`backend`,label:`Backend`},{id:`qa`,label:`Quality assurance`}]},{id:`support`,label:`Support`},{id:`security`,label:`Security`,disabled:!0}]},{id:`sales`,label:`Sales`,children:[{id:`sales_europe`,label:`Europe`},{id:`sales_asia`,label:`Asia`}]}],{codeHtml:t}=xe(),{codeJs:n}=Se();return{codeHtml:t,codeJs:n,data:e}}},we={class:`a_d_flex a_align_items_center a_gap_2`},Te={key:0,class:`a_badge a_badge_secondary a_pill_rounded`};function Ee(e,t,n,r,u,p){let h=c(`a-tree`),g=c(`aloha-example`);return d(),a(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TREE_GROUP_SLOT_HEADER_`,description:`_A_TREE_GROUP_SLOT_DESCRIPTION_`,props:[`node`]},{default:m(()=>[f(h,{data:e.data,"is-expand-all":!0,"aria-label":`_A_TREE_EXAMPLE_LABEL_`},{node:m(({item:e,label:t,isLeaf:n})=>[o(`span`,we,[o(`span`,null,l(t),1),n?s(``,!0):(d(),i(`span`,Te,l(e.children.length),1))])]),_:1},8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var De=_(Ce,[[`render`,Ee]]);function $(){return{dataEvents:[{name:`update:model-value`,description:`_A_TREE_EVENTS_UPDATE_MODEL_VALUE_`},{name:`update:selected`,description:`_A_TREE_EVENTS_UPDATE_SELECTED_`},{name:`update:expanded`,description:`_A_TREE_EVENTS_UPDATE_EXPANDED_`},{name:`node-click`,description:`_A_TREE_EVENTS_NODE_CLICK_`},{name:`check`,description:`_A_TREE_EVENTS_CHECK_`},{name:`expand`,description:`_A_TREE_EVENTS_EXPAND_`},{name:`collapse`,description:`_A_TREE_EVENTS_COLLAPSE_`},{name:`load-error`,description:`_A_TREE_EVENTS_LOAD_ERROR_`}]}}function Oe(){return{dataMethods:[{name:`expandAll()`,description:`_A_TREE_METHODS_EXPANDALL_`},{name:`collapseAll()`,description:`_A_TREE_METHODS_COLLAPSEALL_`},{name:`expandToKey(key)`,description:`_A_TREE_METHODS_EXPANDTOKEY_KEY_`},{name:`focus({ key })`,description:`_A_TREE_METHODS_FOCUS_KEY_`},{name:`setSelected(key)`,description:`_A_TREE_METHODS_SETSELECTED_KEY_`},{name:`checkNode({ key, checked })`,description:`_A_TREE_METHODS_CHECKNODE_KEY_CHECKED_`},{name:`setCheckedKeys(keys)`,description:`_A_TREE_METHODS_SETCHECKEDKEYS_KEYS_`},{name:`getCheckedItems({ isLeafOnly })`,description:`_A_TREE_METHODS_GETCHECKEDITEMS_ISLEAFONLY_`},{name:`getHalfCheckedKeys()`,description:`_A_TREE_METHODS_GETHALFCHECKEDKEYS_`},{name:`getNode(key)`,description:`_A_TREE_METHODS_GETNODE_KEY_`}]}}function ke(){let e=r(()=>b({placeholder:`_A_TREE_COMPONENT_NAME_`}));return{pageTitle:r(()=>`ATree${e.value?` (${e.value})`:``}`)}}function Ae(){return{dataProps:[{name:`aria-label`,description:`_A_TREE_PROPS_ARIA_LABEL_`,type:`String`,default:void 0,required:!1},{name:`aria-labelledby`,description:`_A_TREE_PROPS_ARIA_LABELLEDBY_`,type:`String`,default:void 0,required:!1},{name:`data`,description:`_A_TREE_PROPS_DATA_`,type:`Array`,default:`[]`,required:!1},{name:`default-expand-level`,description:`_A_TREE_PROPS_DEFAULT_EXPAND_LEVEL_`,type:`Number`,default:0,required:!1},{name:`empty-text`,description:`_A_TREE_PROPS_EMPTY_TEXT_`,type:`String`,default:`"_A_TREE_EMPTY_"`,required:!1},{name:`expanded`,description:`_A_TREE_PROPS_EXPANDED_`,type:`Array`,default:void 0,required:!1},{name:`filter-method`,description:`_A_TREE_PROPS_FILTER_METHOD_`,type:`Function`,default:void 0,required:!1},{name:`id`,description:`_A_TREE_PROPS_ID_`,type:`String`,default:`uniqueId("a_tree_")`,required:!1},{name:`indent`,description:`_A_TREE_PROPS_INDENT_`,type:`Number / String`,default:void 0,required:!1},{name:`is-accordion`,description:`_A_TREE_PROPS_IS_ACCORDION_`,type:`Boolean`,default:!1,required:!1},{name:`is-check-on-click-node`,description:`_A_TREE_PROPS_IS_CHECK_ON_CLICK_NODE_`,type:`Boolean`,default:!1,required:!1},{name:`is-check-strictly`,description:`_A_TREE_PROPS_IS_CHECK_STRICTLY_`,type:`Boolean`,default:!1,required:!1},{name:`is-checkbox`,description:`_A_TREE_PROPS_IS_CHECKBOX_`,type:`Boolean`,default:!1,required:!1},{name:`is-expand-all`,description:`_A_TREE_PROPS_IS_EXPAND_ALL_`,type:`Boolean`,default:!1,required:!1},{name:`is-expand-on-click-node`,description:`_A_TREE_PROPS_IS_EXPAND_ON_CLICK_NODE_`,type:`Boolean`,default:!0,required:!1},{name:`is-selectable`,description:`_A_TREE_PROPS_IS_SELECTABLE_`,type:`Boolean`,default:!0,required:!1},{name:`json`,description:`_A_TREE_PROPS_JSON_`,type:`Any`,default:void 0,required:!1},{name:`key-children`,description:`_A_TREE_PROPS_KEY_CHILDREN_`,type:`String / Function`,default:`"children"`,required:!1},{name:`key-disabled`,description:`_A_TREE_PROPS_KEY_DISABLED_`,type:`String / Function`,default:`"disabled"`,required:!1},{name:`key-id`,description:`_A_TREE_PROPS_KEY_ID_`,type:`String / Function`,default:`"id"`,required:!1},{name:`key-is-leaf`,description:`_A_TREE_PROPS_KEY_IS_LEAF_`,type:`String / Function`,default:`"isLeaf"`,required:!1},{name:`key-label`,description:`_A_TREE_PROPS_KEY_LABEL_`,type:`String / Function`,default:`"label"`,required:!1},{name:`load`,description:`_A_TREE_PROPS_LOAD_`,type:`Function`,default:void 0,required:!1},{name:`loading`,description:`_ALOHA_PROP_LOADING_SKELETON_`,type:`Boolean`,default:`false`,required:!1,since:`3.0.0`},{name:`model-value`,description:`_A_TREE_PROPS_MODEL_VALUE_`,type:`Array`,default:void 0,required:!1},{name:`search-model`,description:`_A_TREE_PROPS_SEARCH_MODEL_`,type:`String`,default:`""`,required:!1},{name:`selected`,description:`_A_TREE_PROPS_SELECTED_`,type:`String / Number`,default:void 0,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`is-virtual`,description:`_A_TREE_PROPS_IS_VIRTUAL_`,type:`Boolean`,default:!1,required:!1},{name:`virtual-height`,description:`_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_HEIGHT_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`virtual-item-size`,description:`_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_ITEM_SIZE_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`virtual-min-items`,description:`_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_MIN_ITEMS_DESCRIPTION_`,type:`Number`,default:100,required:!1},{name:`virtual-overscan`,description:`_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_OVERSCAN_DESCRIPTION_`,type:`Number`,default:5,required:!1}]}}function je(){return{dataSlots:[{name:`node`,description:`_A_TREE_SLOTS_NODE_`},{name:`empty`,description:`_A_TREE_SLOTS_EMPTY_`}]}}function Me(){return{dataTranslate:[`_A_TREE_EMPTY_`,`_A_TREE_NOTHING_FOUND_`,`_A_TREE_FOUND_{{count}}_`]}}var Ne={name:`PageTree`,components:{AlohaPage:e,PageTreeSkeleton:be,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:x,PageTreeBasic:te,PageTreeCheckbox:L,PageTreeCheckStrictly:j,PageTreeExpand:W,PageTreeJson:X,PageTreeKeys:ae,PageTreeLazy:ue,PageTreeSearch:he,PageTreeSlot:De},setup(){let{dataEvents:e}=$(),{dataMethods:t}=Oe(),{pageTitle:n}=ke(),{dataProps:r}=Ae(),{dataSlots:i}=je(),{dataTranslate:a}=Me();return{dataEvents:e,dataMethods:t,dataProps:r,dataSlots:i,dataTranslate:a,pageTitle:n}}};function Pe(e,t,n,r,i,o){let s=c(`a-translation`),l=c(`page-tree-basic`),u=c(`page-tree-expand`),p=c(`page-tree-checkbox`),h=c(`page-tree-check-strictly`),g=c(`page-tree-search`),_=c(`page-tree-lazy`),v=c(`page-tree-keys`),y=c(`page-tree-slot`),b=c(`page-tree-json`),x=c(`page-tree-skeleton`),S=c(`aloha-table-props`),C=c(`aloha-table-translate`),w=c(`aloha-table-css-vars`),T=c(`aloha-page`);return d(),a(T,{"page-title":e.pageTitle},{body:m(()=>[f(s,{tag:`p`,html:`_A_TREE_COMPONENT_DESCRIPTION_`}),f(s,{class:`a_mb_4`,tag:`div`,html:`_A_TREE_ACCESSIBILITY_DESCRIPTION_`}),f(l),f(u),f(p),f(h),f(g),f(_),f(v),f(y),f(b),f(x),f(S,{data:e.dataProps},null,8,[`data`]),f(S,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`description`]},null,8,[`data`]),f(S,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),f(S,{"table-label":`Methods`,data:e.dataMethods,columns:[`name`,`description`]},null,8,[`data`]),f(C,{data:e.dataTranslate},null,8,[`data`]),f(w,{files:`components/ATree`})]),_:1},8,[`page-title`])}var Fe=_(Ne,[[`render`,Pe]]);export{Fe as default};