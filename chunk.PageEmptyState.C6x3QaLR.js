import{t as e}from"./chunk.AlohaPage.CTXRAcwj.js";import{t}from"./chunk.AlohaTableProps.BxKBCJap.js";import{t as n}from"./chunk.AlohaExample.Bxy9yCaY.js";import{Dt as r,En as i,Fn as a,Pn as o,St as s}from"./chunk.src.B3cM2LGZ.js";import{Bt as c,Cn as l,Ht as u,Rt as d,Ut as f,Vt as p,Wt as m,an as h,gn as g,ln as _,pn as v,qt as y,sn as b}from"./chunk.vendor.BCS40aN7.js";import{t as x}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function S(){return{codeHtml:`<a-empty-state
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
};`}}var w={name:`PageEmptyStateBasic`,components:{AButton:i,AEmptyState:r,AlohaExample:n},setup(){let{codeHtml:e}=S(),{codeJs:t}=C();return{codeHtml:e,codeJs:t}}};function T(e,t,n,r,i,a){let o=_(`a-button`),s=_(`a-empty-state`),c=_(`aloha-example`);return h(),u(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_EMPTY_STATE_BASIC_DESCRIPTION_`,props:[`icon`,`header-text`,`header-tag`,`text`]},{default:v(()=>[y(s,{class:`a_tile`,icon:`Inbox`,"header-tag":`h3`,"header-text":`_A_EMPTY_STATE_EXAMPLE_BASIC_HEADER_`,text:`_A_EMPTY_STATE_EXAMPLE_BASIC_TEXT_`},{default:v(()=>[y(o,{class:`a_btn a_btn_primary`,"icon-left":`PlusLg`,text:`_A_EMPTY_STATE_EXAMPLE_BASIC_BTN_`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var E=x(w,[[`render`,T]]);function D(){return{codeHtml:`<a-input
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
};`}}var k={name:`PageEmptyStateSearch`,components:{AButton:i,AEmptyState:r,AInput:s,AlohaExample:n},setup(){let{codeHtml:e}=D(),{codeJs:t}=O(),n=[`Honolulu`,`Hilo`,`Kailua`,`Lahaina`,`Waikiki`],r=g(`xyz`);return{codeHtml:e,codeJs:t,itemsFiltered:c(()=>{let e=r.value.trim().toLowerCase();return n.filter(t=>t.toLowerCase().includes(e))}),search:r}}},A={key:0,class:`a_mt_3`},j={role:`status`};function M(e,t,n,r,i,a){let o=_(`a-input`),s=_(`a-button`),c=_(`a-empty-state`),g=_(`aloha-example`);return h(),u(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_EMPTY_STATE_SEARCH_HEADER_`,description:`_A_EMPTY_STATE_SEARCH_DESCRIPTION_`,props:[`extra`]},{default:v(()=>[y(o,{modelValue:e.search,"onUpdate:modelValue":t[0]||=t=>e.search=t,label:`_A_EMPTY_STATE_EXAMPLE_SEARCH_LABEL_`,"model-undefined":``},null,8,[`modelValue`]),e.itemsFiltered.length?(h(),m(`ul`,A,[(h(!0),m(d,null,b(e.itemsFiltered,e=>(h(),m(`li`,{key:e},l(e),1))),128))])):f(``,!0),p(`div`,j,[e.itemsFiltered.length?f(``,!0):(h(),u(c,{key:0,icon:`Search`,"header-text":`_A_EMPTY_STATE_EXAMPLE_SEARCH_HEADER_`,text:`_A_EMPTY_STATE_EXAMPLE_SEARCH_TEXT_`,extra:{search:e.search}},{default:v(()=>[y(s,{class:`a_btn a_btn_secondary`,text:`_A_EMPTY_STATE_EXAMPLE_SEARCH_BTN_`,onClick:t[1]||=t=>e.search=``})]),_:1},8,[`extra`]))])]),_:1},8,[`code-html`,`code-js`])}var N=x(k,[[`render`,M]]);function P(){let e=c(()=>a({placeholder:`_A_EMPTY_STATE_COMPONENT_NAME_`}));return{pageTitle:c(()=>`AEmptyState${e.value?` (${e.value})`:``}`)}}function F(){return{dataProps:[{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`header-tag`,description:`_A_EMPTY_STATE_PROPS_HEADER_TAG_DESCRIPTION_`,type:`String`,default:`"p"`,required:!1},{name:`header-text`,description:`_A_EMPTY_STATE_PROPS_HEADER_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon`,description:`_A_EMPTY_STATE_PROPS_ICON_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text`,description:`_A_EMPTY_STATE_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1}],dataSlots:[{name:`default`,description:`_A_EMPTY_STATE_SLOTS_DEFAULT_DESCRIPTION_`},{name:`icon`,description:`_A_EMPTY_STATE_SLOTS_ICON_DESCRIPTION_`}]}}var I={name:`PageEmptyState`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:o,PageEmptyStateBasic:E,PageEmptyStateSearch:N},setup(){let{pageTitle:e}=P(),{dataProps:t,dataSlots:n}=F();return{dataProps:t,dataSlots:n,pageTitle:e}}};function L(e,t,n,r,i,a){let o=_(`a-translation`),s=_(`page-empty-state-basic`),c=_(`page-empty-state-search`),l=_(`aloha-table-props`),d=_(`aloha-table-css-vars`),f=_(`aloha-page`);return h(),u(f,{"page-title":e.pageTitle},{body:v(()=>[y(o,{tag:`p`,html:`_A_EMPTY_STATE_COMPONENT_DESCRIPTION_`}),y(s),y(c),y(l,{data:e.dataProps},null,8,[`data`]),y(l,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),y(d,{files:`components/AEmptyState`})]),_:1},8,[`page-title`])}var R=x(I,[[`render`,L]]);export{R as default};