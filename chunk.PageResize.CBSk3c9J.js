import{t as e}from"./chunk.AlohaPage.CEsK_Idy.js";import{$t as t,Cn as n,Mn as r,Sn as i,Tn as a,Xt as o,Yt as s,Zt as c,mn as l,nn as u,vn as d,yn as f}from"./chunk.vendor.BtQAk4eC.js";import{t as p}from"./chunk.AlohaExample.CvNnoriR.js";import{t as m}from"./chunk.AResize.CLVuVlwl.js";import{l as h,t as g}from"./chunk.ATranslation.BS_RhtrQ.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function v(){return{codeHtmlBasic:`<div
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
};`}}var y={name:`PageResizeExample`,components:{AlohaExample:p,ATranslation:g},directives:{AResize:m},setup(){let e=a(0),t=a(0),n=n=>{e.value=Math.round(n.width),t.value=Math.round(n.height)};return{...v(),height:t,onResize:n,width:e}}},b={class:`a_p_3`,style:{resize:`both`,overflow:`auto`,width:`16rem`,"min-height":`6rem`,"max-width":`100%`,border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}};function x(e,a,s,c,p,m){let h=d(`a-translation`),g=d(`aloha-example`),_=f(`a-resize`);return l(),t(`div`,null,[u(g,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_RESIZE_DIRECTIVE_EXAMPLE_BASIC_`},{default:i(()=>[u(h,{class:`a_mb_2`,tag:`p`,text:`_A_RESIZE_DIRECTIVE_HINT_`}),n((l(),t(`div`,b,[u(h,{tag:`span`,text:`_A_RESIZE_DIRECTIVE_SIZE_`}),o(`span`,null,`: `+r(e.width)+` × `+r(e.height),1)])),[[_,e.onResize]])]),_:1},8,[`code-html`,`code-js`])])}var S=_(y,[[`render`,x]]);function C(){let e=s(()=>h({placeholder:`_A_RESIZE_DIRECTIVE_NAME_`}));return{pageTitle:s(()=>`AResize${e.value?` (${e.value})`:``}`)}}var w={name:`PageResize`,components:{AlohaPage:e,ATranslation:g,PageResizeExample:S},setup(){let{pageTitle:e}=C();return{pageTitle:e}}};function T(e,t,n,r,a,o){let s=d(`a-translation`),f=d(`page-resize-example`),p=d(`aloha-page`);return l(),c(p,{"page-title":e.pageTitle},{body:i(()=>[u(s,{tag:`div`,html:`_A_RESIZE_DIRECTIVE_DESCRIPTION_`}),u(s,{class:`a_mt_3`,tag:`div`,html:`_A_RESIZE_DIRECTIVE_OPTIONS_`}),u(f)]),_:1},8,[`page-title`])}var E=_(w,[[`render`,T]]);export{E as default};