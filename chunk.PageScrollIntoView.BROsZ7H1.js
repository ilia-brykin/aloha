import{t as e}from"./chunk.AlohaPage.DQ0eI47y.js";import{Jt as t,Kt as n,Qt as r,Sn as i,Xt as a,Yt as o,_n as s,hn as c,jn as l,pn as u,tn as d,vn as f,wn as p,xn as m}from"./chunk.vendor.DfDYYihs.js";import{t as h}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as g}from"./chunk.AButton.D4_DFHdM.js";import{t as _}from"./chunk.AScrollIntoView.DTa9D_mX.js";import{l as v,t as y}from"./chunk.ATranslation.D4jANxcB.js";import{t as b}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function x(){return{codeHtmlBasic:`<div v-a-scroll-into-view="{ enabled: isScroll, behavior: 'smooth' }">...</div>`,codeJsBasic:`import {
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
};`}}var S={name:`PageScrollIntoViewExample`,components:{AButton:g,AlohaExample:h,ATranslation:y},directives:{AScrollIntoView:_},setup(){let e=p(!1),t=()=>{e.value=!1,setTimeout(()=>{e.value=!0},0)};return{...x(),isScroll:e,scrollToLast:t}}},C={style:{height:`10rem`,overflow:`auto`,"margin-top":`.5rem`,border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}},w={class:`a_p_2 a_fw_bold`};function T(e,t,a,p,h,g){let _=s(`a-translation`),v=s(`a-button`),y=s(`aloha-example`),b=f(`a-scroll-into-view`);return u(),r(`div`,null,[d(y,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_SCROLL_INTO_VIEW_DIRECTIVE_EXAMPLE_BASIC_`},{default:m(()=>[d(_,{class:`a_mb_2`,tag:`p`,text:`_A_SCROLL_INTO_VIEW_DIRECTIVE_HINT_`}),d(v,{class:`a_btn a_btn_primary`,text:`_A_SCROLL_INTO_VIEW_DIRECTIVE_BUTTON_`,onClick:e.scrollToLast},null,8,[`onClick`]),o(`div`,C,[(u(),r(n,null,c(12,e=>o(`div`,{class:`a_p_2`,key:e},l(e),1)),64)),i((u(),r(`div`,w,[d(_,{tag:`span`,text:`_A_SCROLL_INTO_VIEW_DIRECTIVE_LAST_ROW_`})])),[[b,{enabled:e.isScroll,behavior:`smooth`}]])])]),_:1},8,[`code-html`,`code-js`])])}var E=b(S,[[`render`,T]]);function D(){let e=t(()=>v({placeholder:`_A_SCROLL_INTO_VIEW_DIRECTIVE_NAME_`}));return{pageTitle:t(()=>`AScrollIntoView${e.value?` (${e.value})`:``}`)}}var O={name:`PageScrollIntoView`,components:{AlohaPage:e,ATranslation:y,PageScrollIntoViewExample:E},setup(){let{pageTitle:e}=D();return{pageTitle:e}}};function k(e,t,n,r,i,o){let c=s(`a-translation`),l=s(`page-scroll-into-view-example`),f=s(`aloha-page`);return u(),a(f,{"page-title":e.pageTitle},{body:m(()=>[d(c,{tag:`div`,html:`_A_SCROLL_INTO_VIEW_DIRECTIVE_DESCRIPTION_`}),d(c,{class:`a_mt_3`,tag:`div`,html:`_A_SCROLL_INTO_VIEW_DIRECTIVE_OPTIONS_`}),d(l)]),_:1},8,[`page-title`])}var A=b(O,[[`render`,k]]);export{A as default};