import{t as e}from"./chunk.AlohaPage.Ce-4LVHX.js";import{t}from"./chunk.AlohaTableProps.DxXgzrvQ.js";import{Jt as n,Xt as r,Yt as i,_n as a,jn as o,pn as s,tn as c,wn as l,xn as u}from"./chunk.vendor.DfDYYihs.js";import{t as d}from"./chunk.AlohaExample.j9Vizbxj.js";import{R as f}from"./chunk.AFieldset.DpbZ822P.js";import{t as p}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as m}from"./chunk.AList.BDk8ETW0.js";import{t as h}from"./chunk.ASelect.C9apIa8W.js";import{t as g}from"./chunk.ATable.BsAlRb4-.js";import{t as _}from"./chunk.ATree.BcRtsAlv.js";import{l as v,t as y}from"./chunk.ATranslation.C7PPB2JP.js";function b(){return{codeHtml:`<a-combobox
  v-model="model"
  :data="data"
  :is-virtual="true"
  :open-on-focus="true"
  :min-length="0"
  label="100 000"
></a-combobox>
<div>model: {{ model }}</div>`}}function ee(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ACombobox,
} from "aloha-vue";

export default {
  components: {
    ACombobox,
  },
  setup() {
    const data = Array.from({ length: 100000 }, (_, index) => ({
      id: index,
      label: \`Street \${ index + 1 }\`,
    }));
    const model = ref("");

    return {
      data,
      model,
    };
  },
};`}}var x={name:`PageVirtualScrollCombobox`,components:{AlohaExample:d,ACombobox:f},setup(){let{codeHtml:e}=b(),{codeJs:t}=ee();return{codeHtml:e,codeJs:t,data:Array.from({length:1e5},(e,t)=>({id:t,label:`Street ${t+1}`})),model:l(``)}}},S={class:`a_columns a_columns_count_12`},C={class:`a_column a_column_6 a_columns_count_12_touch`};function w(e,t,n,l,d,f){let p=a(`a-combobox`),m=a(`aloha-example`);return s(),r(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_VIRTUAL_SCROLL_COMBOBOX_HEADER_`,description:`_A_VIRTUAL_SCROLL_COMBOBOX_DESCRIPTION_`,props:[`is-virtual`,`virtual-min-items`]},{default:u(()=>[i(`div`,S,[i(`div`,C,[c(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"is-virtual":!0,"open-on-focus":!0,"min-length":0,label:`100 000`},null,8,[`modelValue`,`data`]),i(`div`,null,`model: `+o(e.model),1)])])]),_:1},8,[`code-html`,`code-js`])}var T=p(x,[[`render`,w]]);function E(){return{codeHtml:`<a-list
  :data="data"
  :is-virtual="true"
  :virtual-height="300"
  key-id="id"
  key-label="label"
  tag="ol"
></a-list>`}}function D(){return{codeJs:`import {
  AList,
} from "aloha-vue";

export default {
  components: {
    AList,
  },
  setup() {
    const data = Array.from({ length: 100000 }, (_, index) => ({
      id: index,
      label: \`Item \${ index + 1 }\`,
    }));

    return {
      data,
    };
  },
};`}}var O={name:`PageVirtualScrollList`,components:{AlohaExample:d,AList:m},setup(){let{codeHtml:e}=E(),{codeJs:t}=D();return{codeHtml:e,codeJs:t,data:Array.from({length:1e5},(e,t)=>({id:t,label:`Item ${t+1}`}))}}};function k(e,t,n,i,o,l){let d=a(`a-list`),f=a(`aloha-example`);return s(),r(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_VIRTUAL_SCROLL_LIST_HEADER_`,description:`_A_VIRTUAL_SCROLL_LIST_DESCRIPTION_`,props:[`is-virtual`,`virtual-height`]},{default:u(()=>[c(d,{data:e.data,"is-virtual":!0,"virtual-height":300,"key-id":`id`,"key-label":`label`,tag:`ol`},null,8,[`data`])]),_:1},8,[`code-html`,`code-js`])}var A=p(O,[[`render`,k]]);function j(){return{codeHtml:`<a-select
  v-model="model"
  :data="data"
  :is-virtual="true"
  :search="true"
  key-id="id"
  key-label="label"
  label="1 000 000"
></a-select>
<div>model: {{ model }}</div>

<a-select
  v-model="modelGroups"
  :data="dataGroups"
  :is-virtual="true"
  :search="true"
  key-group="group"
  key-id="id"
  key-label="label"
  label="100 000 (key-group)"
></a-select>
<div>model: {{ modelGroups }}</div>`}}function M(){return{codeJs:`import {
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
    const data = Array.from({ length: 1000000 }, (_, index) => ({
      id: \`option_\${ index }\`,
      label: \`Option \${ index + 1 }\`,
    }));
    const model = ref(undefined);
    // 100 groups with 1000 options: the header of a group is a row of the virtual list
    const dataGroups = Array.from({ length: 100000 }, (_, index) => ({
      id: \`option_\${ index }\`,
      label: \`Option \${ index + 1 }\`,
      group: \`Group \${ Math.floor(index / 1000) + 1 }\`,
    }));
    const modelGroups = ref(undefined);

    return {
      data,
      dataGroups,
      model,
      modelGroups,
    };
  },
};`}}var N={name:`PageVirtualScrollSelect`,components:{AlohaExample:d,ASelect:h},setup(){let{codeHtml:e}=j(),{codeJs:t}=M(),n=Array.from({length:1e6},(e,t)=>({id:`option_${t}`,label:`Option ${t+1}`})),r=l(void 0);return{codeHtml:e,codeJs:t,data:n,dataGroups:Array.from({length:1e5},(e,t)=>({id:`option_${t}`,label:`Option ${t+1}`,group:`Group ${Math.floor(t/1e3)+1}`})),model:r,modelGroups:l(void 0)}}},P={class:`a_columns a_columns_count_12`},F={class:`a_column a_column_6 a_columns_count_12_touch`},I={class:`a_column a_column_6 a_columns_count_12_touch`};function L(e,t,n,l,d,f){let p=a(`a-select`),m=a(`aloha-example`);return s(),r(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_VIRTUAL_SCROLL_SELECT_HEADER_`,description:`_A_VIRTUAL_SCROLL_SELECT_DESCRIPTION_`,props:[`is-virtual`,`virtual-min-items`,`key-group`]},{default:u(()=>[i(`div`,P,[i(`div`,F,[c(p,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data,"is-virtual":!0,search:!0,"key-id":`id`,"key-label":`label`,label:`1 000 000`},null,8,[`modelValue`,`data`]),i(`div`,null,`model: `+o(e.model),1)]),i(`div`,I,[c(p,{modelValue:e.modelGroups,"onUpdate:modelValue":t[1]||=t=>e.modelGroups=t,data:e.dataGroups,"is-virtual":!0,search:!0,"key-group":`group`,"key-id":`id`,"key-label":`label`,label:`100 000 (key-group)`},null,8,[`modelValue`,`data`]),i(`div`,null,`model: `+o(e.modelGroups),1)])])]),_:1},8,[`code-html`,`code-js`])}var R=p(N,[[`render`,L]]);function z(){return{codeHtml:`<a-table
  id="virtual_scroll_table"
  :columns="columns"
  :data="data"
  :is-virtual="true"
  :virtual-height="400"
  key-id="id"
  label="1 000 000 rows"
></a-table>`}}function B(){return{codeJs:`import {
  ATable,
} from "aloha-vue";

export default {
  components: {
    ATable,
  },
  setup() {
    const columns = [
      { id: "id", label: "ID", keyLabel: "id" },
      { id: "name", label: "Name", keyLabel: "name" },
      { id: "city", label: "City", keyLabel: "city" },
    ];
    const CITIES = ["Köln", "Düsseldorf", "Berlin", "Hamburg", "München"];
    const data = Array.from({ length: 1000000 }, (_, index) => ({
      id: index + 1,
      name: \`Row \${ index + 1 }\`,
      city: CITIES[index % CITIES.length],
    }));

    return {
      columns,
      data,
    };
  },
};`}}var te={name:`PageVirtualScrollTable`,components:{AlohaExample:d,ATable:g},setup(){let{codeHtml:e}=z(),{codeJs:t}=B(),n=[{id:`id`,label:`ID`,keyLabel:`id`},{id:`name`,label:`Name`,keyLabel:`name`},{id:`city`,label:`City`,keyLabel:`city`}],r=[`Köln`,`Düsseldorf`,`Berlin`,`Hamburg`,`München`];return{codeHtml:e,codeJs:t,columns:n,data:Array.from({length:1e6},(e,t)=>({id:t+1,name:`Row ${t+1}`,city:r[t%r.length]}))}}};function V(e,t,n,i,o,l){let d=a(`a-table`),f=a(`aloha-example`);return s(),r(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_VIRTUAL_SCROLL_TABLE_HEADER_`,description:`_A_VIRTUAL_SCROLL_TABLE_DESCRIPTION_`,props:[`is-virtual`,`virtual-height`,`virtual-item-size`]},{default:u(()=>[c(d,{id:`virtual_scroll_table_table`,columns:e.columns,data:e.data,"is-virtual":!0,"virtual-height":400,"key-id":`id`,label:`1 000 000 rows`},null,8,[`columns`,`data`])]),_:1},8,[`code-html`,`code-js`])}var H=p(te,[[`render`,V]]);function U(){return{codeHtml:`<a-table
  id="virtual_scroll_table"
  :columns="columns"
  :data="data"
  :is-virtual="true"
  key-id="id"
  label="100 000 rows"
></a-table>`}}function W(){return{codeJs:`import {
  ATable,
} from "aloha-vue";

export default {
  components: {
    ATable,
  },
  setup() {
    const columns = [
      { id: "id", label: "ID", keyLabel: "id" },
      { id: "name", label: "Name", keyLabel: "name" },
      { id: "city", label: "City", keyLabel: "city" },
    ];
    const CITIES = ["Köln", "Düsseldorf", "Berlin", "Hamburg", "München"];
    const data = Array.from({ length: 100000 }, (_, index) => ({
      id: index + 1,
      name: \`Row \${ index + 1 }\`,
      city: CITIES[index % CITIES.length],
    }));

    return {
      columns,
      data,
    };
  },
};`}}var G={name:`PageVirtualScrollTablePage`,components:{AlohaExample:d,ATable:g},setup(){let{codeHtml:e}=U(),{codeJs:t}=W(),n=[{id:`id`,label:`ID`,keyLabel:`id`},{id:`name`,label:`Name`,keyLabel:`name`},{id:`city`,label:`City`,keyLabel:`city`}],r=[`Köln`,`Düsseldorf`,`Berlin`,`Hamburg`,`München`];return{codeHtml:e,codeJs:t,columns:n,data:Array.from({length:1e5},(e,t)=>({id:t+1,name:`Row ${t+1}`,city:r[t%r.length]}))}}};function K(e,t,n,i,o,l){let d=a(`a-table`),f=a(`aloha-example`);return s(),r(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_VIRTUAL_SCROLL_TABLE_PAGE_HEADER_`,description:`_A_VIRTUAL_SCROLL_TABLE_PAGE_DESCRIPTION_`,props:[`is-virtual`,`virtual-overscan`]},{default:u(()=>[c(d,{id:`virtual_scroll_table_tablepage`,columns:e.columns,data:e.data,"is-virtual":!0,"key-id":`id`,label:`100 000 rows`},null,8,[`columns`,`data`])]),_:1},8,[`code-html`,`code-js`])}var q=p(G,[[`render`,K]]);function J(){return{codeHtml:`<a-table
  id="virtual_scroll_table_tree"
  :columns="columns"
  :data="data"
  :is-tree="true"
  :is-virtual="true"
  :virtual-height="400"
  key-children="children"
  key-id="id"
  label="10 000 rows (tree)"
></a-table>`}}function Y(){return{codeJs:`import {
  ATable,
} from "aloha-vue";

export default {
  components: {
    ATable,
  },
  setup() {
    const columns = [
      { id: "name", label: "Name", keyLabel: "name" },
      { id: "id", label: "ID", keyLabel: "id" },
    ];
    const data = Array.from({ length: 10000 }, (_, index) => ({
      id: \`\${ index + 1 }\`,
      name: \`Row \${ index + 1 }\`,
      children: Array.from({ length: 10 }, (__, childIndex) => ({
        id: \`\${ index + 1 }.\${ childIndex + 1 }\`,
        name: \`Child \${ index + 1 }.\${ childIndex + 1 }\`,
      })),
    }));

    return {
      columns,
      data,
    };
  },
};`}}var X={name:`PageVirtualScrollTableTree`,components:{AlohaExample:d,ATable:g},setup(){let{codeHtml:e}=J(),{codeJs:t}=Y();return{codeHtml:e,codeJs:t,columns:[{id:`name`,label:`Name`,keyLabel:`name`},{id:`id`,label:`ID`,keyLabel:`id`}],data:Array.from({length:1e4},(e,t)=>({id:`${t+1}`,name:`Row ${t+1}`,children:Array.from({length:10},(e,n)=>({id:`${t+1}.${n+1}`,name:`Child ${t+1}.${n+1}`}))}))}}};function Z(e,t,n,i,o,l){let d=a(`a-table`),f=a(`aloha-example`);return s(),r(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_VIRTUAL_SCROLL_TABLE_TREE_HEADER_`,description:`_A_VIRTUAL_SCROLL_TABLE_TREE_DESCRIPTION_`,props:[`is-virtual`,`virtual-height`]},{default:u(()=>[c(d,{id:`virtual_scroll_table_tree`,columns:e.columns,data:e.data,"is-tree":!0,"is-virtual":!0,"virtual-height":400,"key-children":`children`,"key-id":`id`,label:`10 000 rows (tree)`},null,8,[`columns`,`data`])]),_:1},8,[`code-html`,`code-js`])}var Q=p(X,[[`render`,Z]]);function ne(){return{codeHtml:`<a-tree
  v-model:selected="selected"
  :data="data"
  :is-expand-all="true"
  :is-virtual="true"
  :virtual-height="400"
  aria-label="101 000"
></a-tree>
<div>selected: {{ selected }}</div>`}}function re(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ATree,
} from "aloha-vue";

export default {
  components: {
    ATree,
  },
  setup() {
    const data = Array.from({ length: 1000 }, (_, groupIndex) => ({
      id: \`group_\${ groupIndex }\`,
      label: \`Group \${ groupIndex + 1 }\`,
      children: Array.from({ length: 100 }, (__, index) => ({
        id: \`group_\${ groupIndex }_\${ index }\`,
        label: \`Node \${ groupIndex + 1 }.\${ index + 1 }\`,
      })),
    }));
    const selected = ref(undefined);

    return {
      data,
      selected,
    };
  },
};`}}var ie={name:`PageVirtualScrollTree`,components:{AlohaExample:d,ATree:_},setup(){let{codeHtml:e}=ne(),{codeJs:t}=re();return{codeHtml:e,codeJs:t,data:Array.from({length:1e3},(e,t)=>({id:`group_${t}`,label:`Group ${t+1}`,children:Array.from({length:100},(e,n)=>({id:`group_${t}_${n}`,label:`Node ${t+1}.${n+1}`}))})),selected:l(void 0)}}};function ae(e,t,n,l,d,f){let p=a(`a-tree`),m=a(`aloha-example`);return s(),r(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_VIRTUAL_SCROLL_TREE_HEADER_`,description:`_A_VIRTUAL_SCROLL_TREE_DESCRIPTION_`,props:[`is-virtual`,`virtual-height`]},{default:u(()=>[c(p,{selected:e.selected,"onUpdate:selected":t[0]||=t=>e.selected=t,data:e.data,"is-expand-all":!0,"is-virtual":!0,"virtual-height":400,"aria-label":`101 000`},null,8,[`selected`,`data`]),i(`div`,null,`selected: `+o(e.selected),1)]),_:1},8,[`code-html`,`code-js`])}var oe=p(ie,[[`render`,ae]]);function $(){let e=n(()=>v({placeholder:`_A_VIRTUAL_SCROLL_COMPONENT_NAME_`}));return{pageTitle:n(()=>`Virtual scroll${e.value?` (${e.value})`:``}`)}}function se(){return{dataProps:[{name:`is-virtual`,description:`_A_VIRTUAL_SCROLL_PROPS_IS_VIRTUAL_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`virtual-min-items`,description:`_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_MIN_ITEMS_DESCRIPTION_`,type:`Number`,default:100,required:!1},{name:`virtual-item-size`,description:`_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_ITEM_SIZE_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`virtual-overscan`,description:`_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_OVERSCAN_DESCRIPTION_`,type:`Number`,default:5,required:!1},{name:`virtual-height`,description:`_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_HEIGHT_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1}]}}var ce={name:`PageVirtualScroll`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:y,PageVirtualScrollCombobox:T,PageVirtualScrollList:A,PageVirtualScrollSelect:R,PageVirtualScrollTable:H,PageVirtualScrollTablePage:q,PageVirtualScrollTableTree:Q,PageVirtualScrollTree:oe},setup(){let{pageTitle:e}=$(),{dataProps:t}=se();return{dataProps:t,pageTitle:e}}};function le(e,t,n,i,o,l){let d=a(`a-translation`),f=a(`page-virtual-scroll-select`),p=a(`page-virtual-scroll-combobox`),m=a(`page-virtual-scroll-list`),h=a(`page-virtual-scroll-tree`),g=a(`page-virtual-scroll-table`),_=a(`page-virtual-scroll-table-page`),v=a(`page-virtual-scroll-table-tree`),y=a(`aloha-table-props`),b=a(`aloha-page`);return s(),r(b,{"page-title":e.pageTitle},{body:u(()=>[c(d,{tag:`p`,html:`_A_VIRTUAL_SCROLL_COMPONENT_DESCRIPTION_`}),c(d,{tag:`p`,html:`_A_VIRTUAL_SCROLL_A11Y_DESCRIPTION_`}),c(f),c(p),c(m),c(h),c(g),c(_),c(v),c(y,{data:e.dataProps},null,8,[`data`])]),_:1},8,[`page-title`])}var ue=p(ce,[[`render`,le]]);export{ue as default};