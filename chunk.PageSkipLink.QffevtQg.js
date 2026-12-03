import{t as e}from"./chunk.AlohaPage.CTXRAcwj.js";import{t}from"./chunk.AlohaTableProps.BxKBCJap.js";import{t as n}from"./chunk.AlohaTableTranslate.DVfn21Ss.js";import{t as r}from"./chunk.AlohaExample.Bxy9yCaY.js";import{Fn as i,Pn as a,S as o}from"./chunk.src.B3cM2LGZ.js";import{Bt as s,Ht as c,Vt as l,an as u,ln as d,pn as f,qt as p}from"./chunk.vendor.BCS40aN7.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function h(){return{codeHtml:`<!-- App.vue: the first element of the page -->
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
};`}}var _={name:`PageSkipLinkBasic`,components:{AlohaExample:r,ASkipLink:o,ATranslation:a},setup(){let{codeHtml:e}=h(),{codeJs:t}=g();return{codeHtml:e,codeJs:t}}},v={class:`a_tile a_mt_3`,id:`skip_link_example_content`},y={class:`a_tile__body`};function b(e,t,n,r,i,a){let o=d(`a-skip-link`),s=d(`a-translation`),m=d(`aloha-example`);return u(),c(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_SKIP_LINK_BASIC_DESCRIPTION_`,props:[`target-id`]},{default:f(()=>[p(o,{"target-id":`skip_link_example_content`}),l(`div`,v,[l(`div`,y,[p(s,{tag:`p`,text:`_A_SKIP_LINK_EXAMPLE_CONTENT_`})])])]),_:1},8,[`code-html`,`code-js`])}var x=m(_,[[`render`,b]]);function S(){let e=s(()=>i({placeholder:`_A_SKIP_LINK_COMPONENT_NAME_`}));return{pageTitle:s(()=>`ASkipLink${e.value?` (${e.value})`:``}`)}}function C(){return{dataProps:[{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`target-id`,description:`_A_SKIP_LINK_PROPS_TARGET_ID_DESCRIPTION_`,type:`String`,default:`"main"`,required:!1},{name:`text`,description:`_A_SKIP_LINK_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:`"_A_SKIP_LINK_TEXT_"`,required:!1}]}}function w(){return{dataTranslate:[`_A_SKIP_LINK_TEXT_`]}}var T={name:`PageSkipLink`,components:{AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:a,PageSkipLinkBasic:x},setup(){let{pageTitle:e}=S(),{dataProps:t}=C(),{dataTranslate:n}=w();return{dataProps:t,dataTranslate:n,pageTitle:e}}};function E(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`page-skip-link-basic`),l=d(`aloha-table-props`),m=d(`aloha-table-translate`),h=d(`aloha-table-css-vars`),g=d(`aloha-page`);return u(),c(g,{"page-title":e.pageTitle},{body:f(()=>[p(o,{tag:`p`,html:`_A_SKIP_LINK_COMPONENT_DESCRIPTION_`}),p(s),p(l,{data:e.dataProps},null,8,[`data`]),p(m,{data:e.dataTranslate},null,8,[`data`]),p(h,{files:`components/ASkipLink`})]),_:1},8,[`page-title`])}var D=m(T,[[`render`,E]]);export{D as default};