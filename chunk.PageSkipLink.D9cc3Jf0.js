import{t as e}from"./chunk.AlohaPage.epfcoDNE.js";import{t}from"./chunk.AlohaTableProps.C7Izxgw4.js";import{t as n}from"./chunk.AlohaTableTranslate.nSrCDvLR.js";import{t as r}from"./chunk.AlohaExample.TCJSFty3.js";import{v as i}from"./bundle.index.Dn2zuBHq.js";import{l as a,t as o}from"./chunk.ATranslation.D4jANxcB.js";import{Jt as s,Xt as c,Yt as l,_n as u,pn as d,tn as f,xn as p}from"./chunk.vendor.DfDYYihs.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function h(){return{codeHtml:`<!-- App.vue: the first element of the page -->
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
};`}}var _={name:`PageSkipLinkBasic`,components:{AlohaExample:r,ASkipLink:i,ATranslation:o},setup(){let{codeHtml:e}=h(),{codeJs:t}=g();return{codeHtml:e,codeJs:t}}},v={class:`a_tile a_mt_3`,id:`skip_link_example_content`},y={class:`a_tile__body`};function b(e,t,n,r,i,a){let o=u(`a-skip-link`),s=u(`a-translation`),m=u(`aloha-example`);return d(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_SKIP_LINK_BASIC_DESCRIPTION_`,props:[`target-id`]},{default:p(()=>[f(o,{"target-id":`skip_link_example_content`}),l(`div`,v,[l(`div`,y,[f(s,{tag:`p`,text:`_A_SKIP_LINK_EXAMPLE_CONTENT_`})])])]),_:1},8,[`code-html`,`code-js`])}var x=m(_,[[`render`,b]]);function S(){let e=s(()=>a({placeholder:`_A_SKIP_LINK_COMPONENT_NAME_`}));return{pageTitle:s(()=>`ASkipLink${e.value?` (${e.value})`:``}`)}}function C(){return{dataProps:[{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`target-id`,description:`_A_SKIP_LINK_PROPS_TARGET_ID_DESCRIPTION_`,type:`String`,default:`"main"`,required:!1},{name:`text`,description:`_A_SKIP_LINK_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:`"_A_SKIP_LINK_TEXT_"`,required:!1}]}}function w(){return{dataTranslate:[`_A_SKIP_LINK_TEXT_`]}}var T={name:`PageSkipLink`,components:{AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:o,PageSkipLinkBasic:x},setup(){let{pageTitle:e}=S(),{dataProps:t}=C(),{dataTranslate:n}=w();return{dataProps:t,dataTranslate:n,pageTitle:e}}};function E(e,t,n,r,i,a){let o=u(`a-translation`),s=u(`page-skip-link-basic`),l=u(`aloha-table-props`),m=u(`aloha-table-translate`),h=u(`aloha-table-css-vars`),g=u(`aloha-page`);return d(),c(g,{"page-title":e.pageTitle},{body:p(()=>[f(o,{tag:`p`,html:`_A_SKIP_LINK_COMPONENT_DESCRIPTION_`}),f(s),f(l,{data:e.dataProps},null,8,[`data`]),f(m,{data:e.dataTranslate},null,8,[`data`]),f(h,{files:`components/ASkipLink`})]),_:1},8,[`page-title`])}var D=m(T,[[`render`,E]]);export{D as default};