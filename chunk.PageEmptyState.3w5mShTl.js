import{t as e}from"./chunk.AlohaPage.CEsK_Idy.js";import{t}from"./chunk.AlohaTableProps.BwWfUSZn.js";import{t as n}from"./chunk.AlohaExample.CvNnoriR.js";import{t as r}from"./chunk.AButton.Zqif4C8n.js";import{t as i}from"./chunk.AEmptyState.C0LdUWX-.js";import{$t as a,Kt as o,Mn as s,Qt as c,Sn as l,Tn as u,Xt as d,Yt as f,Zt as p,gn as m,mn as h,nn as g,vn as _}from"./chunk.vendor.BtQAk4eC.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as y}from"./chunk.AInput.wus2-8oD.js";import{l as b,t as x}from"./chunk.ATranslation.BS_RhtrQ.js";function S(){return{codeHtml:`<a-empty-state
  class="a_tile"
  icon="Inbox"
  header-tag="h3"
  header-text="_A_EMPTY_STATE_EXAMPLE_BASIC_HEADER_"
  text="_A_EMPTY_STATE_EXAMPLE_BASIC_TEXT_"
>
  <a-button
    class="a_btn a_btn_primary"
    icon-left="PlusLg"
    text="_A_EMPTY_STATE_EXAMPLE_BASIC_BTN_"
  />
</a-empty-state>`}}function C(){return{codeJs:`import {
  AButton,
  AEmptyState,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AEmptyState,
  },
};`}}var w={name:`PageEmptyStateBasic`,components:{AButton:r,AEmptyState:i,AlohaExample:n},setup(){let{codeHtml:e}=S(),{codeJs:t}=C();return{codeHtml:e,codeJs:t}}};function T(e,t,n,r,i,a){let o=_(`a-button`),s=_(`a-empty-state`),c=_(`aloha-example`);return h(),p(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_EMPTY_STATE_BASIC_DESCRIPTION_`,props:[`icon`,`header-text`,`header-tag`,`text`]},{default:l(()=>[g(s,{class:`a_tile`,icon:`Inbox`,"header-tag":`h3`,"header-text":`_A_EMPTY_STATE_EXAMPLE_BASIC_HEADER_`,text:`_A_EMPTY_STATE_EXAMPLE_BASIC_TEXT_`},{default:l(()=>[g(o,{class:`a_btn a_btn_primary`,"icon-left":`PlusLg`,text:`_A_EMPTY_STATE_EXAMPLE_BASIC_BTN_`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var E=v(w,[[`render`,T]]);function D(){return{codeHtml:`<a-input
  v-model="search"
  label="_A_EMPTY_STATE_EXAMPLE_SEARCH_LABEL_"
  model-undefined=""
/>
<ul v-if="itemsFiltered.length">
  <li v-for="item in itemsFiltered" :key="item">{{ item }}</li>
</ul>

<!-- the live region is always in the page, only its content changes -->
<div role="status">
  <a-empty-state
    v-if="!itemsFiltered.length"
    icon="Search"
    header-text="_A_EMPTY_STATE_EXAMPLE_SEARCH_HEADER_"
    text="_A_EMPTY_STATE_EXAMPLE_SEARCH_TEXT_"
    :extra="{ search }"
  >
    <a-button
      class="a_btn a_btn_secondary"
      text="_A_EMPTY_STATE_EXAMPLE_SEARCH_BTN_"
      @click="search = ''"
    />
  </a-empty-state>
</div>`}}function O(){return{codeJs:`import {
  computed,
  ref,
} from "vue";

import {
  AButton,
  AEmptyState,
  AInput,
} from "aloha-vue";

// i18n: "_A_EMPTY_STATE_EXAMPLE_SEARCH_HEADER_": "Nothing found for \\"{{ search }}\\""

export default {
  components: {
    AButton,
    AEmptyState,
    AInput,
  },
  setup() {
    const items = ["Honolulu", "Hilo", "Kailua", "Lahaina", "Waikiki"];
    const search = ref("xyz");

    const itemsFiltered = computed(() => {
      const SEARCH = search.value.trim().toLowerCase();
      return items.filter(item => item.toLowerCase().includes(SEARCH));
    });

    return {
      itemsFiltered,
      search,
    };
  },
};`}}var k={name:`PageEmptyStateSearch`,components:{AButton:r,AEmptyState:i,AInput:y,AlohaExample:n},setup(){let{codeHtml:e}=D(),{codeJs:t}=O(),n=[`Honolulu`,`Hilo`,`Kailua`,`Lahaina`,`Waikiki`],r=u(`xyz`);return{codeHtml:e,codeJs:t,itemsFiltered:f(()=>{let e=r.value.trim().toLowerCase();return n.filter(t=>t.toLowerCase().includes(e))}),search:r}}},A={key:0,class:`a_mt_3`},j={role:`status`};function M(e,t,n,r,i,u){let f=_(`a-input`),v=_(`a-button`),y=_(`a-empty-state`),b=_(`aloha-example`);return h(),p(b,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_EMPTY_STATE_SEARCH_HEADER_`,description:`_A_EMPTY_STATE_SEARCH_DESCRIPTION_`,props:[`extra`]},{default:l(()=>[g(f,{modelValue:e.search,"onUpdate:modelValue":t[0]||=t=>e.search=t,label:`_A_EMPTY_STATE_EXAMPLE_SEARCH_LABEL_`,"model-undefined":``},null,8,[`modelValue`]),e.itemsFiltered.length?(h(),a(`ul`,A,[(h(!0),a(o,null,m(e.itemsFiltered,e=>(h(),a(`li`,{key:e},s(e),1))),128))])):c(``,!0),d(`div`,j,[e.itemsFiltered.length?c(``,!0):(h(),p(y,{key:0,icon:`Search`,"header-text":`_A_EMPTY_STATE_EXAMPLE_SEARCH_HEADER_`,text:`_A_EMPTY_STATE_EXAMPLE_SEARCH_TEXT_`,extra:{search:e.search}},{default:l(()=>[g(v,{class:`a_btn a_btn_secondary`,text:`_A_EMPTY_STATE_EXAMPLE_SEARCH_BTN_`,onClick:t[1]||=t=>e.search=``})]),_:1},8,[`extra`]))])]),_:1},8,[`code-html`,`code-js`])}var N=v(k,[[`render`,M]]);function P(){let e=f(()=>b({placeholder:`_A_EMPTY_STATE_COMPONENT_NAME_`}));return{pageTitle:f(()=>`AEmptyState${e.value?` (${e.value})`:``}`)}}function F(){return{dataProps:[{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`header-tag`,description:`_A_EMPTY_STATE_PROPS_HEADER_TAG_DESCRIPTION_`,type:`String`,default:`"p"`,required:!1},{name:`header-text`,description:`_A_EMPTY_STATE_PROPS_HEADER_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon`,description:`_A_EMPTY_STATE_PROPS_ICON_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text`,description:`_A_EMPTY_STATE_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1}],dataSlots:[{name:`default`,description:`_A_EMPTY_STATE_SLOTS_DEFAULT_DESCRIPTION_`},{name:`icon`,description:`_A_EMPTY_STATE_SLOTS_ICON_DESCRIPTION_`}]}}var I={name:`PageEmptyState`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:x,PageEmptyStateBasic:E,PageEmptyStateSearch:N},setup(){let{pageTitle:e}=P(),{dataProps:t,dataSlots:n}=F();return{dataProps:t,dataSlots:n,pageTitle:e}}};function L(e,t,n,r,i,a){let o=_(`a-translation`),s=_(`page-empty-state-basic`),c=_(`page-empty-state-search`),u=_(`aloha-table-props`),d=_(`aloha-table-css-vars`),f=_(`aloha-page`);return h(),p(f,{"page-title":e.pageTitle},{body:l(()=>[g(o,{tag:`p`,html:`_A_EMPTY_STATE_COMPONENT_DESCRIPTION_`}),g(s),g(c),g(u,{data:e.dataProps},null,8,[`data`]),g(u,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),g(d,{files:`components/AEmptyState`})]),_:1},8,[`page-title`])}var R=v(I,[[`render`,L]]);export{R as default};