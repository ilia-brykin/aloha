import{t as e}from"./chunk.AlohaPage.Bjrg3jTz.js";import{$t as t,Cn as n,Kt as r,Mn as i,Sn as a,Tn as o,Xt as s,Yt as c,Zt as l,gn as u,mn as d,nn as f,vn as p,yn as m}from"./chunk.vendor.BtQAk4eC.js";import{t as h}from"./chunk.AlohaExample.CvNnoriR.js";import{t as g}from"./chunk.AButton.Zqif4C8n.js";import{t as _}from"./chunk.AScrollIntoView.BNCWnmCf.js";import{l as v,t as y}from"./chunk.ATranslation.BS_RhtrQ.js";import{t as b}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function x(){return{codeHtmlBasic:`<div v-a-scroll-into-view="{ enabled: isScroll, behavior: 'smooth' }">...</div>`,codeJsBasic:`import {
  ref,
} from "vue";
import {
  AScrollIntoView,
} from "aloha-vue";

export default {
  directives: {
    AScrollIntoView,
  },
  setup() {
    const isScroll = ref(false);

    const scrollToLast = () => {
      isScroll.value = true;
    };

    return {
      isScroll,
      scrollToLast,
    };
  },
};`}}var S={name:`PageScrollIntoViewExample`,components:{AButton:g,AlohaExample:h,ATranslation:y},directives:{AScrollIntoView:_},setup(){let e=o(!1),t=()=>{e.value=!1,setTimeout(()=>{e.value=!0},0)};return{...x(),isScroll:e,scrollToLast:t}}},C={style:{height:`10rem`,overflow:`auto`,"margin-top":`.5rem`,border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}},w={class:`a_p_2 a_fw_bold`};function T(e,o,c,l,h,g){let _=p(`a-translation`),v=p(`a-button`),y=p(`aloha-example`),b=m(`a-scroll-into-view`);return d(),t(`div`,null,[f(y,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_SCROLL_INTO_VIEW_DIRECTIVE_EXAMPLE_BASIC_`},{default:a(()=>[f(_,{class:`a_mb_2`,tag:`p`,text:`_A_SCROLL_INTO_VIEW_DIRECTIVE_HINT_`}),f(v,{class:`a_btn a_btn_primary`,text:`_A_SCROLL_INTO_VIEW_DIRECTIVE_BUTTON_`,onClick:e.scrollToLast},null,8,[`onClick`]),s(`div`,C,[(d(),t(r,null,u(12,e=>s(`div`,{class:`a_p_2`,key:e},i(e),1)),64)),n((d(),t(`div`,w,[f(_,{tag:`span`,text:`_A_SCROLL_INTO_VIEW_DIRECTIVE_LAST_ROW_`})])),[[b,{enabled:e.isScroll,behavior:`smooth`}]])])]),_:1},8,[`code-html`,`code-js`])])}var E=b(S,[[`render`,T]]);function D(){let e=c(()=>v({placeholder:`_A_SCROLL_INTO_VIEW_DIRECTIVE_NAME_`}));return{pageTitle:c(()=>`AScrollIntoView${e.value?` (${e.value})`:``}`)}}var O={name:`PageScrollIntoView`,components:{AlohaPage:e,ATranslation:y,PageScrollIntoViewExample:E},setup(){let{pageTitle:e}=D();return{pageTitle:e}}};function k(e,t,n,r,i,o){let s=p(`a-translation`),c=p(`page-scroll-into-view-example`),u=p(`aloha-page`);return d(),l(u,{"page-title":e.pageTitle},{body:a(()=>[f(s,{tag:`div`,html:`_A_SCROLL_INTO_VIEW_DIRECTIVE_DESCRIPTION_`}),f(s,{class:`a_mt_3`,tag:`div`,html:`_A_SCROLL_INTO_VIEW_DIRECTIVE_OPTIONS_`}),f(c)]),_:1},8,[`page-title`])}var A=b(O,[[`render`,k]]);export{A as default};