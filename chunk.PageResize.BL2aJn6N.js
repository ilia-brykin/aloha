import{t as e}from"./chunk.AlohaPage.BTcNw94c.js";import{Ht as t,Kt as n,Tn as r,Ut as i,Wt as a,Yt as o,dn as s,fn as c,gn as l,hn as u,sn as d,vn as f}from"./chunk.vendor.DFTxWoSm.js";import{t as p}from"./chunk.AlohaExample.CGh71gou.js";import{t as m}from"./chunk.AResize.D_OxpIDs.js";import{l as h,t as g}from"./chunk.ATranslation.e1zgJbov.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";function v(){return{codeHtmlBasic:`<div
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
};`}}var y={name:`PageResizeExample`,components:{AlohaExample:p,ATranslation:g},directives:{AResize:m},setup(){let e=f(0),t=f(0),n=n=>{e.value=Math.round(n.width),t.value=Math.round(n.height)};return{...v(),height:t,onResize:n,width:e}}},b={class:`a_p_3`,style:{resize:`both`,overflow:`auto`,width:`16rem`,"min-height":`6rem`,"max-width":`100%`,border:`1px solid var(--a_border_color)`,"border-radius":`.5rem`}};function x(e,t,a,f,p,m){let h=s(`a-translation`),g=s(`aloha-example`),_=c(`a-resize`);return d(),n(`div`,null,[o(g,{"code-html":e.codeHtmlBasic,"code-js":e.codeJsBasic,header:`_A_RESIZE_DIRECTIVE_EXAMPLE_BASIC_`},{default:u(()=>[o(h,{class:`a_mb_2`,tag:`p`,text:`_A_RESIZE_DIRECTIVE_HINT_`}),l((d(),n(`div`,b,[o(h,{tag:`span`,text:`_A_RESIZE_DIRECTIVE_SIZE_`}),i(`span`,null,`: `+r(e.width)+` × `+r(e.height),1)])),[[_,e.onResize]])]),_:1},8,[`code-html`,`code-js`])])}var S=_(y,[[`render`,x]]);function C(){let e=t(()=>h({placeholder:`_A_RESIZE_DIRECTIVE_NAME_`}));return{pageTitle:t(()=>`AResize${e.value?` (${e.value})`:``}`)}}var w={name:`PageResize`,components:{AlohaPage:e,ATranslation:g,PageResizeExample:S},setup(){let{pageTitle:e}=C();return{pageTitle:e}}};function T(e,t,n,r,i,c){let l=s(`a-translation`),f=s(`page-resize-example`),p=s(`aloha-page`);return d(),a(p,{"page-title":e.pageTitle},{body:u(()=>[o(l,{tag:`div`,html:`_A_RESIZE_DIRECTIVE_DESCRIPTION_`}),o(l,{class:`a_mt_3`,tag:`div`,html:`_A_RESIZE_DIRECTIVE_OPTIONS_`}),o(f)]),_:1},8,[`page-title`])}var E=_(w,[[`render`,T]]);export{E as default};