import{t as e}from"./chunk.AlohaPage.D9NCVqEB.js";import{t}from"./chunk.AlohaTableProps.Bc1XzSIp.js";import{t as n}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as r}from"./chunk.ABadge.BintIMhG.js";import{Jt as i,Kt as a,Qt as o,Xt as s,Yt as c,_n as l,hn as u,pn as d,tn as f,xn as p}from"./chunk.vendor.DfDYYihs.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as h}from"./chunk.AButton.D4_DFHdM.js";import{l as g,t as _}from"./chunk.ATranslation.D4jANxcB.js";function v(){return{codeHtml:`<a-badge text="New"></a-badge>`}}function y(){return{codeJs:`import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeBasic",
  components: {
    ABadge,
  },
};`}}var b={name:`PageABadgeBasic`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=v(),{codeJs:t}=y();return{codeHtml:e,codeJs:t}}};function x(e,t,n,r,i,a){let o=l(`a-badge`),u=l(`aloha-example`);return d(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`},{default:p(()=>[c(`div`,null,[f(o,{text:`New`})])]),_:1},8,[`code-html`,`code-js`])}var S=m(b,[[`render`,x]]);function C(){return{codeHtml:`<a-badge
  v-for="color in colors"
  :key="color"
  :color="color"
  :text="color"
></a-badge>`}}function w(){return{codeJs:`import {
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
};`}}var T={name:`PageABadgeColors`,components:{AlohaExample:n,ABadge:r},setup(){let e=[`primary`,`secondary`,`success`,`danger`,`warning`,`info`],{codeHtml:t}=C(),{codeJs:n}=w();return{colors:e,codeHtml:t,codeJs:n}}};function E(e,t,n,r,i,f){let m=l(`a-badge`),h=l(`aloha-example`);return d(),s(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BADGE_GROUP_COLORS_`},{default:p(()=>[c(`div`,null,[(d(!0),o(a,null,u(e.colors,e=>(d(),s(m,{class:`a_me_2`,key:e,color:e,text:e},null,8,[`color`,`text`]))),128))])]),_:1},8,[`code-html`,`code-js`])}var D=m(T,[[`render`,E]]);function O(){return{codeHtml:`<a-badge color="danger" :count="5"></a-badge>
<a-badge color="danger" :count="120"></a-badge>
<a-badge color="danger" :count="120" :max="999"></a-badge>
<a-badge color="danger" :count="0" show-zero></a-badge>`}}function k(){return{codeJs:`import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeCount",
  components: {
    ABadge,
  },
};`}}var A={name:`PageABadgeCount`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=O(),{codeJs:t}=k();return{codeHtml:e,codeJs:t}}};function j(e,t,n,r,i,a){let o=l(`a-badge`),u=l(`aloha-example`);return d(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BADGE_GROUP_COUNT_`},{default:p(()=>[c(`div`,null,[f(o,{class:`a_me_2`,color:`danger`,count:5}),f(o,{class:`a_me_2`,color:`danger`,count:120}),f(o,{class:`a_me_2`,color:`danger`,count:120,max:999}),f(o,{color:`danger`,count:0,"show-zero":``})])]),_:1},8,[`code-html`,`code-js`])}var M=m(A,[[`render`,j]]);function N(){return{codeHtml:`<a-badge color="danger" :count="3">
  <a-button class="a_btn a_btn_secondary" text="Mail"></a-button>
</a-badge>
<a-badge color="success" is-dot placement="top-start">
  <a-button class="a_btn a_btn_secondary" text="Online"></a-button>
</a-badge>`}}function P(){return{codeJs:`import {
  ABadge,
  AButton,
} from "aloha-vue";

export default {
  name: "PageABadgeFloating",
  components: {
    ABadge,
    AButton,
  },
};`}}var F={name:`PageABadgeFloating`,components:{AlohaExample:n,ABadge:r,AButton:h},setup(){let{codeHtml:e}=N(),{codeJs:t}=P();return{codeHtml:e,codeJs:t}}};function I(e,t,n,r,i,a){let o=l(`a-button`),u=l(`a-badge`),m=l(`aloha-example`);return d(),s(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BADGE_GROUP_FLOATING_`},{default:p(()=>[c(`div`,null,[f(u,{class:`a_me_3`,color:`danger`,count:3},{default:p(()=>[f(o,{class:`a_btn a_btn_secondary`,text:`Mail`})]),_:1}),f(u,{class:`a_me_3`,color:`success`,"is-dot":``,placement:`top-start`},{default:p(()=>[f(o,{class:`a_btn a_btn_secondary`,text:`Online`})]),_:1})])]),_:1},8,[`code-html`,`code-js`])}var L=m(F,[[`render`,I]]);function R(){return{codeHtml:`<a-badge
  color="primary"
  is-pill
  text="New"
></a-badge>`}}function z(){return{codeJs:`import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgePill",
  components: {
    ABadge,
  },
};`}}var B={name:`PageABadgePill`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=R(),{codeJs:t}=z();return{codeHtml:e,codeJs:t}}};function V(e,t,n,r,i,a){let o=l(`a-badge`),u=l(`aloha-example`);return d(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BADGE_GROUP_PILL_`},{default:p(()=>[c(`div`,null,[f(o,{color:`primary`,"is-pill":``,text:`New`})])]),_:1},8,[`code-html`,`code-js`])}var H=m(B,[[`render`,V]]);function U(){return{codeHtml:`<a-badge
  color="danger"
  :count="3"
  text-screen-reader="_A_BADGE_EXAMPLE_UNREAD_{{count}}_"
></a-badge>`}}function W(){return{codeJs:`import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeScreenReader",
  components: {
    ABadge,
  },
};`}}var G={name:`PageABadgeScreenReader`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=U(),{codeJs:t}=W();return{codeHtml:e,codeJs:t}}};function K(e,t,n,r,i,a){let o=l(`a-badge`),u=l(`aloha-example`);return d(),s(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BADGE_GROUP_SCREEN_READER_`},{default:p(()=>[c(`div`,null,[f(o,{color:`danger`,count:3,"text-screen-reader":`_A_BADGE_EXAMPLE_UNREAD_{{count}}_`})])]),_:1},8,[`code-html`,`code-js`])}var q=m(G,[[`render`,K]]);function J(){let e=i(()=>g({placeholder:`_A_BADGE_COMPONENT_NAME_`}));return{pageTitle:i(()=>`ABadge${e.value?` (${e.value})`:``}`)}}function Y(){return{dataProps:[{name:`always-translate`,description:`_A_BADGE_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`color`,description:`_A_BADGE_PROPS_COLOR_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`count`,description:`_A_BADGE_PROPS_COUNT_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`extra`,description:`_A_BADGE_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`is-dot`,description:`_A_BADGE_PROPS_IS_DOT_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`is-pill`,description:`_A_BADGE_PROPS_IS_PILL_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`max`,description:`_A_BADGE_PROPS_MAX_DESCRIPTION_`,type:`Number`,default:`99`,required:!1},{name:`placement`,description:`_A_BADGE_PROPS_PLACEMENT_DESCRIPTION_`,type:`String`,default:`top-end`,required:!1},{name:`show-zero`,description:`_A_BADGE_PROPS_SHOW_ZERO_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`tag`,description:`_A_BADGE_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1},{name:`text`,description:`_A_BADGE_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text-screen-reader`,description:`_A_BADGE_PROPS_TEXT_SCREEN_READER_DESCRIPTION_`,type:`String`,default:void 0,required:!1}]}}function X(){return{dataSlots:[{name:`default`,description:`_A_BADGE_SLOT_DEFAULT_DESCRIPTION_`},{name:`badge`,description:`_A_BADGE_SLOT_BADGE_DESCRIPTION_`}]}}var Z={name:`PageABadge`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:_,PageABadgeBasic:S,PageABadgeColors:D,PageABadgePill:H,PageABadgeCount:M,PageABadgeFloating:L,PageABadgeScreenReader:q},setup(){let{pageTitle:e}=J(),{dataProps:t}=Y(),{dataSlots:n}=X();return{dataProps:t,dataSlots:n,pageTitle:e}}};function Q(e,t,n,r,i,a){let o=l(`a-translation`),c=l(`page-a-badge-basic`),u=l(`page-a-badge-colors`),m=l(`page-a-badge-pill`),h=l(`page-a-badge-count`),g=l(`page-a-badge-floating`),_=l(`page-a-badge-screen-reader`),v=l(`aloha-table-props`),y=l(`aloha-page`);return d(),s(y,{"page-title":e.pageTitle},{body:p(()=>[f(o,{tag:`p`,html:`_A_BADGE_COMPONENT_DESCRIPTION_`}),f(c),f(u),f(m),f(h),f(g),f(_),f(v,{data:e.dataProps},null,8,[`data`]),f(v,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`])]),_:1},8,[`page-title`])}var $=m(Z,[[`render`,Q]]);export{$ as default};