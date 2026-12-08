import{t as e}from"./chunk.AlohaPage.9yge-Kqw.js";import{t}from"./chunk.AlohaTableProps.Ch4sEX0p.js";import{t as n}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as r}from"./chunk.ABadge.BintIMhG.js";import{Jt as i,Kt as a,Qt as o,Xt as s,Yt as c,_n as l,hn as u,pn as d,tn as f,xn as p}from"./chunk.vendor.DfDYYihs.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as h}from"./chunk.AButton.D4_DFHdM.js";import{l as g,t as _}from"./chunk.ATranslation.D4jANxcB.js";function v(){return{codeHtml:`<a-badge text="New"></a-badge>`}}function y(){return{codeJs:`import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeBasic",
  components: {
    ABadge,
  },
};`}}var b={name:`PageABadgeBasic`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=v(),{codeJs:t}=y();return{codeHtml:e,codeJs:t}}};function x(e,t,n,r,i,a){let o=l(`a-badge`),u=l(`aloha-example`);return d(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_BASIC_DESCRIPTION_`,header:`_A_BASIC_USAGE_`,props:[`text`]},{default:p(()=>[c(`div`,null,[f(o,{text:`New`})])]),_:1},8,[`code-html`,`code-js`])}var S=m(b,[[`render`,x]]);function C(){return{codeHtml:`<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_2">
  <a-badge
    v-for="color in colors"
    :key="color"
    :color="color"
    :text="color"
  ></a-badge>
</div>`}}function w(){return{codeJs:`import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeColors",
  components: {
    ABadge,
  },
  setup() {
    const colors = ["primary", "secondary", "success", "danger", "warning", "info"];

    return {
      colors,
    };
  },
};`}}var T={name:`PageABadgeColors`,components:{AlohaExample:n,ABadge:r},setup(){let e=[`primary`,`secondary`,`success`,`danger`,`warning`,`info`],{codeHtml:t}=C(),{codeJs:n}=w();return{colors:e,codeHtml:t,codeJs:n}}},E={class:`a_d_flex a_flex_wrap a_align_items_center a_gap_2`};function D(e,t,n,r,i,f){let m=l(`a-badge`),h=l(`aloha-example`);return d(),s(h,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_COLORS_DESCRIPTION_`,header:`_A_BADGE_GROUP_COLORS_`,props:[`color`,`text`]},{default:p(()=>[c(`div`,E,[(d(!0),o(a,null,u(e.colors,e=>(d(),s(m,{key:e,color:e,text:e},null,8,[`color`,`text`]))),128))])]),_:1},8,[`code-html`,`code-js`])}var O=m(T,[[`render`,D]]);function k(){return{codeHtml:`<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_2">
  <a-badge color="danger" :count="5"></a-badge>
  <a-badge color="danger" :count="120"></a-badge>
  <a-badge color="danger" :count="120" :max="999"></a-badge>
  <a-badge color="danger" :count="0" :show-zero="true"></a-badge>
</div>`}}function A(){return{codeJs:`import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeCount",
  components: {
    ABadge,
  },
};`}}var j={name:`PageABadgeCount`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=k(),{codeJs:t}=A();return{codeHtml:e,codeJs:t}}},M={class:`a_d_flex a_flex_wrap a_align_items_center a_gap_2`};function N(e,t,n,r,i,a){let o=l(`a-badge`),u=l(`aloha-example`);return d(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_COUNT_DESCRIPTION_`,header:`_A_BADGE_GROUP_COUNT_`,props:[`count`,`max`,`show-zero`]},{default:p(()=>[c(`div`,M,[f(o,{color:`danger`,count:5}),f(o,{color:`danger`,count:120}),f(o,{color:`danger`,count:120,max:999}),f(o,{color:`danger`,count:0,"show-zero":!0})])]),_:1},8,[`code-html`,`code-js`])}var P=m(j,[[`render`,N]]);function F(){return{codeHtml:`<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_4">
  <a-badge
    color="success"
    :count="2"
    placement="top-start"
    text-screen-reader="_A_BADGE_EXAMPLE_UNREAD_{{count}}_"
  >
    <a-button class="a_btn a_btn_secondary" text="Chat"></a-button>
  </a-badge>
  <a-badge color="danger" :count="3">
    <a-button class="a_btn a_btn_secondary" text="Mail"></a-button>
  </a-badge>
</div>`}}function ee(){return{codeJs:`import {
  ABadge,
  AButton,
} from "aloha-vue";

export default {
  name: "PageABadgeFloating",
  components: {
    ABadge,
    AButton,
  },
};`}}var I={name:`PageABadgeFloating`,components:{AlohaExample:n,ABadge:r,AButton:h},setup(){let{codeHtml:e}=F(),{codeJs:t}=ee();return{codeHtml:e,codeJs:t}}},L={class:`a_d_flex a_flex_wrap a_align_items_center a_gap_4`};function R(e,t,n,r,i,a){let o=l(`a-button`),u=l(`a-badge`),m=l(`aloha-example`);return d(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_FLOATING_DESCRIPTION_`,header:`_A_BADGE_GROUP_FLOATING_`,props:[`placement`,`text-screen-reader`],slots:[`default`]},{default:p(()=>[c(`div`,L,[f(u,{color:`success`,count:2,placement:`top-start`,"text-screen-reader":`_A_BADGE_EXAMPLE_UNREAD_{{count}}_`},{default:p(()=>[f(o,{class:`a_btn a_btn_secondary`,text:`Chat`})]),_:1}),f(u,{color:`danger`,count:3},{default:p(()=>[f(o,{class:`a_btn a_btn_secondary`,text:`Mail`})]),_:1})])]),_:1},8,[`code-html`,`code-js`])}var z=m(I,[[`render`,R]]);function B(){return{codeHtml:`<a-badge
  color="primary"
  :is-pill="true"
  text="New"
></a-badge>`}}function V(){return{codeJs:`import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgePill",
  components: {
    ABadge,
  },
};`}}var H={name:`PageABadgePill`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=B(),{codeJs:t}=V();return{codeHtml:e,codeJs:t}}};function U(e,t,n,r,i,a){let o=l(`a-badge`),u=l(`aloha-example`);return d(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_PILL_DESCRIPTION_`,header:`_A_BADGE_GROUP_PILL_`,props:[`is-pill`]},{default:p(()=>[c(`div`,null,[f(o,{color:`primary`,"is-pill":!0,text:`New`})])]),_:1},8,[`code-html`,`code-js`])}var W=m(H,[[`render`,U]]);function G(){return{codeHtml:`<a-badge
  color="danger"
  :count="3"
  text-screen-reader="_A_BADGE_EXAMPLE_UNREAD_{{count}}_"
></a-badge>`}}function K(){return{codeJs:`import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeScreenReader",
  components: {
    ABadge,
  },
};`}}var q={name:`PageABadgeScreenReader`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=G(),{codeJs:t}=K();return{codeHtml:e,codeJs:t}}};function J(e,t,n,r,i,a){let o=l(`a-badge`),u=l(`aloha-example`);return d(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_SCREEN_READER_DESCRIPTION_`,header:`_A_BADGE_GROUP_SCREEN_READER_`,props:[`text-screen-reader`,`extra`]},{default:p(()=>[c(`div`,null,[f(o,{color:`danger`,count:3,"text-screen-reader":`_A_BADGE_EXAMPLE_UNREAD_{{count}}_`})])]),_:1},8,[`code-html`,`code-js`])}var Y=m(q,[[`render`,J]]);function X(){let e=i(()=>g({placeholder:`_A_BADGE_COMPONENT_NAME_`}));return{pageTitle:i(()=>`ABadge${e.value?` (${e.value})`:``}`)}}function Z(){return{dataProps:[{name:`always-translate`,description:`_A_BADGE_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`color`,description:`_A_BADGE_PROPS_COLOR_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`count`,description:`_A_BADGE_PROPS_COUNT_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`extra`,description:`_A_BADGE_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`is-dot`,description:`_A_BADGE_PROPS_IS_DOT_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`is-pill`,description:`_A_BADGE_PROPS_IS_PILL_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`max`,description:`_A_BADGE_PROPS_MAX_DESCRIPTION_`,type:`Number`,default:`99`,required:!1},{name:`placement`,description:`_A_BADGE_PROPS_PLACEMENT_DESCRIPTION_`,type:`String`,default:`top-end`,required:!1},{name:`show-zero`,description:`_A_BADGE_PROPS_SHOW_ZERO_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`tag`,description:`_A_BADGE_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1},{name:`text`,description:`_A_BADGE_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text-screen-reader`,description:`_A_BADGE_PROPS_TEXT_SCREEN_READER_DESCRIPTION_`,type:`String`,default:void 0,required:!1}]}}function Q(){return{dataSlots:[{name:`default`,description:`_A_BADGE_SLOT_DEFAULT_DESCRIPTION_`},{name:`badge`,description:`_A_BADGE_SLOT_BADGE_DESCRIPTION_`}]}}var $={name:`PageABadge`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:_,PageABadgeBasic:S,PageABadgeColors:O,PageABadgePill:W,PageABadgeCount:P,PageABadgeFloating:z,PageABadgeScreenReader:Y},setup(){let{pageTitle:e}=X(),{dataProps:t}=Z(),{dataSlots:n}=Q();return{dataProps:t,dataSlots:n,pageTitle:e}}};function te(e,t,n,r,i,a){let o=l(`a-translation`),c=l(`page-a-badge-basic`),u=l(`page-a-badge-colors`),m=l(`page-a-badge-pill`),h=l(`page-a-badge-count`),g=l(`page-a-badge-floating`),_=l(`page-a-badge-screen-reader`),v=l(`aloha-table-props`),y=l(`aloha-page`);return d(),s(y,{"page-title":e.pageTitle},{body:p(()=>[f(o,{tag:`p`,html:`_A_BADGE_COMPONENT_DESCRIPTION_`}),f(c),f(u),f(m),f(h),f(g),f(_),f(v,{data:e.dataProps},null,8,[`data`]),f(v,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`])]),_:1},8,[`page-title`])}var ne=m($,[[`render`,te]]);export{ne as default};