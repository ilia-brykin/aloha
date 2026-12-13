import{t as e}from"./chunk.AlohaPage.Bjrg3jTz.js";import{t}from"./chunk.AlohaTableProps.CgAspy7k.js";import{t as n}from"./chunk.AlohaExample.CvNnoriR.js";import{t as r}from"./chunk.ABadge.Q1FHgffx.js";import{$t as i,Kt as a,Sn as o,Xt as s,Yt as c,Zt as l,gn as u,mn as d,nn as f,vn as p}from"./chunk.vendor.BtQAk4eC.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as h}from"./chunk.AButton.Zqif4C8n.js";import{l as g,t as _}from"./chunk.ATranslation.BS_RhtrQ.js";function v(){return{codeHtml:`<a-badge text="New"></a-badge>`}}function y(){return{codeJs:`import {
  ABadge,
} from "aloha-vue";

export default {
  name: "PageABadgeBasic",
  components: {
    ABadge,
  },
};`}}var b={name:`PageABadgeBasic`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=v(),{codeJs:t}=y();return{codeHtml:e,codeJs:t}}};function x(e,t,n,r,i,a){let c=p(`a-badge`),u=p(`aloha-example`);return d(),l(u,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_BASIC_DESCRIPTION_`,header:`_A_BASIC_USAGE_`,props:[`text`]},{default:o(()=>[s(`div`,null,[f(c,{text:`New`})])]),_:1},8,[`code-html`,`code-js`])}var S=m(b,[[`render`,x]]);function C(){return{codeHtml:`<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_2">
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
};`}}var T={name:`PageABadgeColors`,components:{AlohaExample:n,ABadge:r},setup(){let e=[`primary`,`secondary`,`success`,`danger`,`warning`,`info`],{codeHtml:t}=C(),{codeJs:n}=w();return{colors:e,codeHtml:t,codeJs:n}}},E={class:`a_d_flex a_flex_wrap a_align_items_center a_gap_2`};function D(e,t,n,r,c,f){let m=p(`a-badge`),h=p(`aloha-example`);return d(),l(h,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_COLORS_DESCRIPTION_`,header:`_A_BADGE_GROUP_COLORS_`,props:[`color`,`text`]},{default:o(()=>[s(`div`,E,[(d(!0),i(a,null,u(e.colors,e=>(d(),l(m,{key:e,color:e,text:e},null,8,[`color`,`text`]))),128))])]),_:1},8,[`code-html`,`code-js`])}var O=m(T,[[`render`,D]]);function k(){return{codeHtml:`<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_2">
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
};`}}var j={name:`PageABadgeCount`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=k(),{codeJs:t}=A();return{codeHtml:e,codeJs:t}}},M={class:`a_d_flex a_flex_wrap a_align_items_center a_gap_2`};function N(e,t,n,r,i,a){let c=p(`a-badge`),u=p(`aloha-example`);return d(),l(u,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_COUNT_DESCRIPTION_`,header:`_A_BADGE_GROUP_COUNT_`,props:[`count`,`max`,`show-zero`]},{default:o(()=>[s(`div`,M,[f(c,{color:`danger`,count:5}),f(c,{color:`danger`,count:120}),f(c,{color:`danger`,count:120,max:999}),f(c,{color:`danger`,count:0,"show-zero":!0})])]),_:1},8,[`code-html`,`code-js`])}var P=m(j,[[`render`,N]]);function ee(){return{codeHtml:`<div class="a_d_flex a_flex_wrap a_align_items_center a_gap_4">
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
</div>`}}function F(){return{codeJs:`import {
  ABadge,
  AButton,
} from "aloha-vue";

export default {
  name: "PageABadgeFloating",
  components: {
    ABadge,
    AButton,
  },
};`}}var I={name:`PageABadgeFloating`,components:{AlohaExample:n,ABadge:r,AButton:h},setup(){let{codeHtml:e}=ee(),{codeJs:t}=F();return{codeHtml:e,codeJs:t}}},L={class:`a_d_flex a_flex_wrap a_align_items_center a_gap_4`};function R(e,t,n,r,i,a){let c=p(`a-button`),u=p(`a-badge`),m=p(`aloha-example`);return d(),l(m,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_FLOATING_DESCRIPTION_`,header:`_A_BADGE_GROUP_FLOATING_`,props:[`placement`,`text-screen-reader`],slots:[`default`]},{default:o(()=>[s(`div`,L,[f(u,{color:`success`,count:2,placement:`top-start`,"text-screen-reader":`_A_BADGE_EXAMPLE_UNREAD_{{count}}_`},{default:o(()=>[f(c,{class:`a_btn a_btn_secondary`,text:`Chat`})]),_:1}),f(u,{color:`danger`,count:3},{default:o(()=>[f(c,{class:`a_btn a_btn_secondary`,text:`Mail`})]),_:1})])]),_:1},8,[`code-html`,`code-js`])}var z=m(I,[[`render`,R]]);function B(){return{codeHtml:`<a-badge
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
};`}}var H={name:`PageABadgePill`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=B(),{codeJs:t}=V();return{codeHtml:e,codeJs:t}}};function U(e,t,n,r,i,a){let c=p(`a-badge`),u=p(`aloha-example`);return d(),l(u,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_PILL_DESCRIPTION_`,header:`_A_BADGE_GROUP_PILL_`,props:[`is-pill`]},{default:o(()=>[s(`div`,null,[f(c,{color:`primary`,"is-pill":!0,text:`New`})])]),_:1},8,[`code-html`,`code-js`])}var W=m(H,[[`render`,U]]);function G(){return{codeHtml:`<a-badge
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
};`}}var q={name:`PageABadgeScreenReader`,components:{AlohaExample:n,ABadge:r},setup(){let{codeHtml:e}=G(),{codeJs:t}=K();return{codeHtml:e,codeJs:t}}};function J(e,t,n,r,i,a){let c=p(`a-badge`),u=p(`aloha-example`);return d(),l(u,{"code-html":e.codeHtml,"code-js":e.codeJs,description:`_A_BADGE_GROUP_SCREEN_READER_DESCRIPTION_`,header:`_A_BADGE_GROUP_SCREEN_READER_`,props:[`text-screen-reader`,`extra`]},{default:o(()=>[s(`div`,null,[f(c,{color:`danger`,count:3,"text-screen-reader":`_A_BADGE_EXAMPLE_UNREAD_{{count}}_`})])]),_:1},8,[`code-html`,`code-js`])}var Y=m(q,[[`render`,J]]);function X(){let e=c(()=>g({placeholder:`_A_BADGE_COMPONENT_NAME_`}));return{pageTitle:c(()=>`ABadge${e.value?` (${e.value})`:``}`)}}function Z(){return{dataProps:[{name:`always-translate`,description:`_A_BADGE_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`color`,description:`_A_BADGE_PROPS_COLOR_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`count`,description:`_A_BADGE_PROPS_COUNT_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`extra`,description:`_A_BADGE_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`is-dot`,description:`_A_BADGE_PROPS_IS_DOT_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`is-pill`,description:`_A_BADGE_PROPS_IS_PILL_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`max`,description:`_A_BADGE_PROPS_MAX_DESCRIPTION_`,type:`Number`,default:`99`,required:!1},{name:`placement`,description:`_A_BADGE_PROPS_PLACEMENT_DESCRIPTION_`,type:`String`,default:`top-end`,required:!1},{name:`show-zero`,description:`_A_BADGE_PROPS_SHOW_ZERO_DESCRIPTION_`,type:`Boolean`,default:`false`,required:!1},{name:`tag`,description:`_A_BADGE_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1},{name:`text`,description:`_A_BADGE_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text-screen-reader`,description:`_A_BADGE_PROPS_TEXT_SCREEN_READER_DESCRIPTION_`,type:`String`,default:void 0,required:!1}]}}function Q(){return{dataSlots:[{name:`default`,description:`_A_BADGE_SLOT_DEFAULT_DESCRIPTION_`},{name:`badge`,description:`_A_BADGE_SLOT_BADGE_DESCRIPTION_`}]}}var $={name:`PageABadge`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:_,PageABadgeBasic:S,PageABadgeColors:O,PageABadgePill:W,PageABadgeCount:P,PageABadgeFloating:z,PageABadgeScreenReader:Y},setup(){let{pageTitle:e}=X(),{dataProps:t}=Z(),{dataSlots:n}=Q();return{dataProps:t,dataSlots:n,pageTitle:e}}};function te(e,t,n,r,i,a){let s=p(`a-translation`),c=p(`page-a-badge-basic`),u=p(`page-a-badge-colors`),m=p(`page-a-badge-pill`),h=p(`page-a-badge-count`),g=p(`page-a-badge-floating`),_=p(`page-a-badge-screen-reader`),v=p(`aloha-table-props`),y=p(`aloha-page`);return d(),l(y,{"page-title":e.pageTitle},{body:o(()=>[f(s,{tag:`p`,html:`_A_BADGE_COMPONENT_DESCRIPTION_`}),f(c),f(u),f(m),f(h),f(g),f(_),f(v,{data:e.dataProps},null,8,[`data`]),f(v,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`])]),_:1},8,[`page-title`])}var ne=m($,[[`render`,te]]);export{ne as default};