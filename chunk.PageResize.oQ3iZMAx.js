import{t as e}from"./chunk.AlohaPage.DFmcjjqP.js";import{Gt as t,Ht as n,Jt as r,Ut as i,Vt as a,_n as o,dn as s,hn as c,mn as l,on as u,un as d,wn as f}from"./chunk.vendor.DbolJ89Z.js";import{t as p}from"./chunk.AlohaExample.BajwyNq-.js";import{t as m}from"./chunk.AResize.D_OxpIDs.js";import{l as h,t as g}from"./chunk.ATranslation.CNjMTgJ7.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function v(){return{codeHtmlBasic:`<div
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
};`}}var y={name:`PageResizeExample`,components:{AlohaExample:p,ATranslation:g},directives:{AResize:m},setup(){let e=o(0),t=o(0),n=n=>{e.value=Math.round(n.width),t.value=Math.round(n.height)};return{...v(),height:t,onResize:n,width:e}}},b={class:`a_p_3`,style:{resize:`both`,overflow:`auto`,width:`16rem`,"min-height":`6rem`,"max-width":`100%`,border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}};function x(e,i,a,o,p,m){let h=d(`a-translation`),g=d(`aloha-example`),_=s(`a-resize`);return u(),t(`div`,null,[r(g,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_RESIZE_DIRECTIVE_EXAMPLE_BASIC_`},{default:l(()=>[r(h,{class:`a_mb_2`,tag:`p`,text:`_A_RESIZE_DIRECTIVE_HINT_`}),c((u(),t(`div`,b,[r(h,{tag:`span`,text:`_A_RESIZE_DIRECTIVE_SIZE_`}),n(`span`,null,`: `+f(e.width)+` × `+f(e.height),1)])),[[_,e.onResize]])]),_:1},8,[`code-html`,`code-js`])])}var S=_(y,[[`render`,x]]);function C(){let e=a(()=>h({placeholder:`_A_RESIZE_DIRECTIVE_NAME_`}));return{pageTitle:a(()=>`AResize${e.value?` (${e.value})`:``}`)}}var w={name:`PageResize`,components:{AlohaPage:e,ATranslation:g,PageResizeExample:S},setup(){let{pageTitle:e}=C();return{pageTitle:e}}};function T(e,t,n,a,o,s){let c=d(`a-translation`),f=d(`page-resize-example`),p=d(`aloha-page`);return u(),i(p,{"page-title":e.pageTitle},{body:l(()=>[r(c,{tag:`div`,html:`_A_RESIZE_DIRECTIVE_DESCRIPTION_`}),r(c,{class:`a_mt_3`,tag:`div`,html:`_A_RESIZE_DIRECTIVE_OPTIONS_`}),r(f)]),_:1},8,[`page-title`])}var E=_(w,[[`render`,T]]);export{E as default};