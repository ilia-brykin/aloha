import{t as e}from"./chunk.AlohaPage.Bjrg3jTz.js";import{t}from"./chunk.AlohaTableProps.CgAspy7k.js";import{t as n}from"./chunk.AlohaTableTranslate.CfN_SP-e.js";import{t as r}from"./chunk.AlohaExample.CvNnoriR.js";import{v as i}from"./bundle.index.BGUxUOJx.js";import{l as a,t as o}from"./chunk.ATranslation.BS_RhtrQ.js";import{Sn as s,Xt as c,Yt as l,Zt as u,mn as d,nn as f,vn as p}from"./chunk.vendor.BtQAk4eC.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function h(){return{codeHtml:`<!-- App.vue: the first element of the page -->
<a-skip-link />

<header>...</header>
<nav>...</nav>

<main id="main">
  <router-view />
</main>`}}function g(){return{codeJs:`import {
  ASkipLink,
} from "aloha-vue";

export default {
  components: {
    ASkipLink,
  },
};`}}var _={name:`PageSkipLinkBasic`,components:{AlohaExample:r,ASkipLink:i,ATranslation:o},setup(){let{codeHtml:e}=h(),{codeJs:t}=g();return{codeHtml:e,codeJs:t}}},v={class:`a_tile a_mt_3`,id:`skip_link_example_content`},y={class:`a_tile__body`};function b(e,t,n,r,i,a){let o=p(`a-skip-link`),l=p(`a-translation`),m=p(`aloha-example`);return d(),u(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_SKIP_LINK_BASIC_DESCRIPTION_`,props:[`target-id`]},{default:s(()=>[f(o,{"target-id":`skip_link_example_content`}),c(`div`,v,[c(`div`,y,[f(l,{tag:`p`,text:`_A_SKIP_LINK_EXAMPLE_CONTENT_`})])])]),_:1},8,[`code-html`,`code-js`])}var x=m(_,[[`render`,b]]);function S(){let e=l(()=>a({placeholder:`_A_SKIP_LINK_COMPONENT_NAME_`}));return{pageTitle:l(()=>`ASkipLink${e.value?` (${e.value})`:``}`)}}function C(){return{dataProps:[{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`target-id`,description:`_A_SKIP_LINK_PROPS_TARGET_ID_DESCRIPTION_`,type:`String`,default:`"main"`,required:!1},{name:`text`,description:`_A_SKIP_LINK_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:`"_A_SKIP_LINK_TEXT_"`,required:!1}]}}function w(){return{dataTranslate:[`_A_SKIP_LINK_TEXT_`]}}var T={name:`PageSkipLink`,components:{AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:o,PageSkipLinkBasic:x},setup(){let{pageTitle:e}=S(),{dataProps:t}=C(),{dataTranslate:n}=w();return{dataProps:t,dataTranslate:n,pageTitle:e}}};function E(e,t,n,r,i,a){let o=p(`a-translation`),c=p(`page-skip-link-basic`),l=p(`aloha-table-props`),m=p(`aloha-table-translate`),h=p(`aloha-table-css-vars`),g=p(`aloha-page`);return d(),u(g,{"page-title":e.pageTitle},{body:s(()=>[f(o,{tag:`p`,html:`_A_SKIP_LINK_COMPONENT_DESCRIPTION_`}),f(c),f(l,{data:e.dataProps},null,8,[`data`]),f(m,{data:e.dataTranslate},null,8,[`data`]),f(h,{files:`components/ASkipLink`})]),_:1},8,[`page-title`])}var D=m(T,[[`render`,E]]);export{D as default};