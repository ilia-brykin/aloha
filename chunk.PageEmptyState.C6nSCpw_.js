import{t as e}from"./chunk.AlohaPage.CqZuUmTb.js";import{t}from"./chunk.AlohaTableProps.CApXcAYa.js";import{t as n}from"./chunk.AlohaExample.3hJpcItk.js";import{t as r}from"./chunk.AButton.BLxh-XQV.js";import{t as i}from"./chunk.AEmptyState.CydNUrIN.js";import{Bt as a,Ht as o,Kt as s,Lt as c,Sn as l,Ut as u,Vt as d,cn as f,fn as p,hn as m,in as h,on as g,zt as _}from"./chunk.vendor.CLFnS-E0.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as y}from"./chunk.AInput.CGdXA6uV.js";import{l as b,t as x}from"./chunk.ATranslation.DM38VkDi.js";function S(){return{codeHtml:`<a-empty-state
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
};`}}var w={name:`PageEmptyStateBasic`,components:{AButton:r,AEmptyState:i,AlohaExample:n},setup(){let{codeHtml:e}=S(),{codeJs:t}=C();return{codeHtml:e,codeJs:t}}};function T(e,t,n,r,i,a){let o=f(`a-button`),c=f(`a-empty-state`),l=f(`aloha-example`);return h(),d(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_EMPTY_STATE_BASIC_DESCRIPTION_`,props:[`icon`,`header-text`,`header-tag`,`text`]},{default:p(()=>[s(c,{class:`a_tile`,icon:`Inbox`,"header-tag":`h3`,"header-text":`_A_EMPTY_STATE_EXAMPLE_BASIC_HEADER_`,text:`_A_EMPTY_STATE_EXAMPLE_BASIC_TEXT_`},{default:p(()=>[s(o,{class:`a_btn a_btn_primary`,"icon-left":`PlusLg`,text:`_A_EMPTY_STATE_EXAMPLE_BASIC_BTN_`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var E=v(w,[[`render`,T]]);function D(){return{codeHtml:`<a-input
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
};`}}var k={name:`PageEmptyStateSearch`,components:{AButton:r,AEmptyState:i,AInput:y,AlohaExample:n},setup(){let{codeHtml:e}=D(),{codeJs:t}=O(),n=[`Honolulu`,`Hilo`,`Kailua`,`Lahaina`,`Waikiki`],r=m(`xyz`);return{codeHtml:e,codeJs:t,itemsFiltered:_(()=>{let e=r.value.trim().toLowerCase();return n.filter(t=>t.toLowerCase().includes(e))}),search:r}}},A={key:0,class:`a_mt_3`},j={role:`status`};function M(e,t,n,r,i,m){let _=f(`a-input`),v=f(`a-button`),y=f(`a-empty-state`),b=f(`aloha-example`);return h(),d(b,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_EMPTY_STATE_SEARCH_HEADER_`,description:`_A_EMPTY_STATE_SEARCH_DESCRIPTION_`,props:[`extra`]},{default:p(()=>[s(_,{modelValue:e.search,"onUpdate:modelValue":t[0]||=t=>e.search=t,label:`_A_EMPTY_STATE_EXAMPLE_SEARCH_LABEL_`,"model-undefined":``},null,8,[`modelValue`]),e.itemsFiltered.length?(h(),u(`ul`,A,[(h(!0),u(c,null,g(e.itemsFiltered,e=>(h(),u(`li`,{key:e},l(e),1))),128))])):o(``,!0),a(`div`,j,[e.itemsFiltered.length?o(``,!0):(h(),d(y,{key:0,icon:`Search`,"header-text":`_A_EMPTY_STATE_EXAMPLE_SEARCH_HEADER_`,text:`_A_EMPTY_STATE_EXAMPLE_SEARCH_TEXT_`,extra:{search:e.search}},{default:p(()=>[s(v,{class:`a_btn a_btn_secondary`,text:`_A_EMPTY_STATE_EXAMPLE_SEARCH_BTN_`,onClick:t[1]||=t=>e.search=``})]),_:1},8,[`extra`]))])]),_:1},8,[`code-html`,`code-js`])}var N=v(k,[[`render`,M]]);function P(){let e=_(()=>b({placeholder:`_A_EMPTY_STATE_COMPONENT_NAME_`}));return{pageTitle:_(()=>`AEmptyState${e.value?` (${e.value})`:``}`)}}function F(){return{dataProps:[{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`header-tag`,description:`_A_EMPTY_STATE_PROPS_HEADER_TAG_DESCRIPTION_`,type:`String`,default:`"p"`,required:!1},{name:`header-text`,description:`_A_EMPTY_STATE_PROPS_HEADER_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon`,description:`_A_EMPTY_STATE_PROPS_ICON_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text`,description:`_A_EMPTY_STATE_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1}],dataSlots:[{name:`default`,description:`_A_EMPTY_STATE_SLOTS_DEFAULT_DESCRIPTION_`},{name:`icon`,description:`_A_EMPTY_STATE_SLOTS_ICON_DESCRIPTION_`}]}}var I={name:`PageEmptyState`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:x,PageEmptyStateBasic:E,PageEmptyStateSearch:N},setup(){let{pageTitle:e}=P(),{dataProps:t,dataSlots:n}=F();return{dataProps:t,dataSlots:n,pageTitle:e}}};function L(e,t,n,r,i,a){let o=f(`a-translation`),c=f(`page-empty-state-basic`),l=f(`page-empty-state-search`),u=f(`aloha-table-props`),m=f(`aloha-table-css-vars`),g=f(`aloha-page`);return h(),d(g,{"page-title":e.pageTitle},{body:p(()=>[s(o,{tag:`p`,html:`_A_EMPTY_STATE_COMPONENT_DESCRIPTION_`}),s(c),s(l),s(u,{data:e.dataProps},null,8,[`data`]),s(u,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),s(m,{files:`components/AEmptyState`})]),_:1},8,[`page-title`])}var R=v(I,[[`render`,L]]);export{R as default};