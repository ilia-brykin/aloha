import{t as e}from"./chunk.AlohaPage.Djgk3fam.js";import{Jt as t,Qt as n,Sn as r,Xt as i,Yt as a,_n as o,jn as s,pn as c,tn as l,vn as u,wn as d,xn as f}from"./chunk.vendor.DfDYYihs.js";import{t as p}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as m}from"./chunk.AResize.D_OxpIDs.js";import{l as h,t as g}from"./chunk.ATranslation.D4jANxcB.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function v(){return{codeHtmlBasic:`<div
  v-a-resize="onResize"
  class="resizable_box"
>
  Size: {{ width }} × {{ height }}
</div>`,codeJsBasic:`import {
  ref,
} from "vue";
import {
  AResize,
} from "aloha-vue";

export default {
  directives: {
    AResize,
  },
  setup() {
    const width = ref(0);
    const height = ref(0);

    const onResize = info => {
      width.value = Math.round(info.width);
      height.value = Math.round(info.height);
    };

    return {
      height,
      onResize,
      width,
    };
  },
};`}}var y={name:`PageResizeExample`,components:{AlohaExample:p,ATranslation:g},directives:{AResize:m},setup(){let e=d(0),t=d(0),n=n=>{e.value=Math.round(n.width),t.value=Math.round(n.height)};return{...v(),height:t,onResize:n,width:e}}},b={class:`a_p_3`,style:{resize:`both`,overflow:`auto`,width:`16rem`,"min-height":`6rem`,"max-width":`100%`,border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}};function x(e,t,i,d,p,m){let h=o(`a-translation`),g=o(`aloha-example`),_=u(`a-resize`);return c(),n(`div`,null,[l(g,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_RESIZE_DIRECTIVE_EXAMPLE_BASIC_`},{default:f(()=>[l(h,{class:`a_mb_2`,tag:`p`,text:`_A_RESIZE_DIRECTIVE_HINT_`}),r((c(),n(`div`,b,[l(h,{tag:`span`,text:`_A_RESIZE_DIRECTIVE_SIZE_`}),a(`span`,null,`: `+s(e.width)+` × `+s(e.height),1)])),[[_,e.onResize]])]),_:1},8,[`code-html`,`code-js`])])}var S=_(y,[[`render`,x]]);function C(){let e=t(()=>h({placeholder:`_A_RESIZE_DIRECTIVE_NAME_`}));return{pageTitle:t(()=>`AResize${e.value?` (${e.value})`:``}`)}}var w={name:`PageResize`,components:{AlohaPage:e,ATranslation:g,PageResizeExample:S},setup(){let{pageTitle:e}=C();return{pageTitle:e}}};function T(e,t,n,r,a,s){let u=o(`a-translation`),d=o(`page-resize-example`),p=o(`aloha-page`);return c(),i(p,{"page-title":e.pageTitle},{body:f(()=>[l(u,{tag:`div`,html:`_A_RESIZE_DIRECTIVE_DESCRIPTION_`}),l(u,{class:`a_mt_3`,tag:`div`,html:`_A_RESIZE_DIRECTIVE_OPTIONS_`}),l(d)]),_:1},8,[`page-title`])}var E=_(w,[[`render`,T]]);export{E as default};