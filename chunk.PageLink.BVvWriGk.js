import{t as e}from"./chunk.AlohaPage.Bjrg3jTz.js";import{t}from"./chunk.AlohaTableProps.CgAspy7k.js";import{t as n}from"./chunk.AlohaTranslationVisibilityExample.CQhPCB_P.js";import{t as r}from"./chunk.AlohaExample.CvNnoriR.js";import{t as i}from"./chunk.ALink.Cf0L3sZE.js";import{Sn as a,Tn as ee,Xt as o,Yt as s,Zt as c,mn as l,nn as u,vn as d}from"./chunk.vendor.BtQAk4eC.js";import{t as f}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as p}from"./chunk.AButton.Zqif4C8n.js";import{l as m,t as h}from"./chunk.ATranslation.BS_RhtrQ.js";function g(){return{codeHtml:`<a-Link
  text="https://github.com/"
  href="https://github.com/"
>
</a-Link>
<a-Link
  class="a_ml_2"
  text="Aloha"
  :to="{ name: 'PageButton' }"
>
</a-Link>
<a-Link
  class="a_ml_2"
  text="Aloha"
  to="/button"
>
</a-Link>`}}function _(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkBasic",
  components: {
    ALink,
  },
};`}}var v={name:`PageLinkBasic`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=g(),{codeJs:t}=_();return{codeHtml:e,codeJs:t}}};function y(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`text`,`href`,`to`]},{default:a(()=>[u(o,{text:`https://github.com/`,href:`https://github.com/`}),u(o,{class:`a_ml_2`,text:`Aloha`,to:{name:`PageButton`}}),u(o,{class:`a_ml_2`,text:`Aloha`,to:`/button`})]),_:1},8,[`code-html`,`code-js`])}var b=f(v,[[`render`,y]]);function x(){return{codeHtml:`<a-link
  class="a_btn a_btn_link"
  text="link"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_primary a_ml_2"
  text="primary"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_secondary a_ml_2"
  text="secondary"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_tertiary a_ml_2"
  text="tertiary"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2"
  text="success"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_info a_ml_2"
  text="info"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_warning a_ml_2"
  text="warning"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_danger a_ml_2"
  text="danger"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_dark a_ml_2"
  text="dark"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_light a_ml_2"
  text="light"
  href="https://github.com/"
>
</a-link>`}}function S(){return{codeJs:`import Alink from "aloha-vue/src/Alink/Alink";
    
export default {
  name: "PageLinkClass",
  components: {
    Alink,
  },
};`}}var C={name:`PageLinkClass`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=x(),{codeJs:t}=S();return{codeHtml:e,codeJs:t}}};function w(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_CLASS_HEADER_`,description:`_A_LINK_GROUP_CLASS_DESCRIPTION_`,props:`class`},{default:a(()=>[u(o,{class:`a_btn a_btn_link`,text:`link`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_primary a_ml_2`,text:`primary`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_secondary a_ml_2`,text:`secondary`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_tertiary a_ml_2`,text:`tertiary`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2`,text:`success`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_info a_ml_2`,text:`info`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_warning a_ml_2`,text:`warning`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_danger a_ml_2`,text:`danger`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_dark a_ml_2`,text:`dark`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_light a_ml_2`,text:`light`,href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var T=f(C,[[`render`,w]]);function E(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  :text="{ desktop: 'Aloha' }"
  :text-before="{ desktop: '$ ' }"
  :icon-left="{ desktop: 'Gear', mobile: 'Code' }"
  :icon-right="{ mobile: 'Code' }"
  :title="{ desktop: 'Aloha' }"
  :text-aria-hidden="true"
  :text-screen-reader="{ desktop: 'Aloha', mobile: 'Aloha-mobile' }"
  href="https://github.com/"
>
</a-link>`}}function D(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkComplex",
  components: {
    ALink,
  },
};`}}var O={name:`PageLinkComplex`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=E(),{codeJs:t}=D();return{codeHtml:e,codeJs:t}}};function k(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_COMPLEX_HEADER_`,description:`_A_LINK_GROUP_COMPLEX_DESCRIPTION_`},{default:a(()=>[u(o,{class:`a_btn a_btn_primary`,text:{desktop:`Aloha`},"text-before":{desktop:`$ `},"icon-left":{desktop:`Gear`,mobile:`Code`},"icon-right":{mobile:`Code`},title:{desktop:`Aloha`},"text-aria-hidden":!0,"text-screen-reader":{desktop:`Aloha`,mobile:`Aloha-mobile`},href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var A=f(O,[[`render`,k]]);function j(){return{codeHtml:`<a-link
  class="a_btn a_btn_link"
  text="primary"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_primary a_ml_2"
  text="primary"
  :disabled="true"
  :to="{ name: 'PageButton' }"
>
</a-link>
<a-link
  class="a_btn a_btn_secondary a_ml_2"
  text="secondary"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_tertiary a_ml_2"
  text="tertiary"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2"
  text="success"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_info a_ml_2"
  text="info"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_warning a_ml_2"
  text="warning"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_danger a_ml_2"
  text="danger"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_dark a_ml_2"
  text="dark"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_light a_ml_2"
  text="light"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_primary a_ml_2"
  text="outline-primary"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_secondary a_ml_2"
  text="outline-secondary"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_tertiary a_ml_2"
  text="outline-tertiary"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_success a_ml_2"
  text="outline-success"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_info a_ml_2"
  text="outline-info"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_warning a_ml_2"
  text="outline-warning"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_danger a_ml_2"
  text="outline-danger"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_dark a_ml_2"
  text="outline-dark"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_light a_ml_2"
  text="outline-light"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_primary a_ml_2"
  text="transparent-primary"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_secondary a_ml_2"
  text="transparent-secondary"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_tertiary a_ml_2"
  text="transparent-tertiary"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_success a_ml_2"
  text="transparent-success"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_info a_ml_2"
  text="transparent-info"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_warning a_ml_2"
  text="transparent-warning"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_danger a_ml_2"
  text="transparent-danger"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_dark a_ml_2"
  text="transparent-dark"
  :disabled="true"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_light a_ml_2"
  text="transparent-light"
  :disabled="true"
  href="https://github.com/"
>
</a-link>`}}function M(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkDisabled",
  components: {
    ALink,
  },
};`}}var N={name:`PageLinkDisabled`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=j(),{codeJs:t}=M();return{codeHtml:e,codeJs:t}}};function P(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_DISABLED_HEADER_`,description:`_A_LINK_GROUP_DISABLED_DESCRIPTION_`,props:`disabled`},{default:a(()=>[u(o,{class:`a_btn a_btn_link`,text:`primary`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_primary a_ml_2`,text:`primary`,disabled:!0,to:{name:`PageButton`}}),u(o,{class:`a_btn a_btn_secondary a_ml_2`,text:`secondary`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_tertiary a_ml_2`,text:`tertiary`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2`,text:`success`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_info a_ml_2`,text:`info`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_warning a_ml_2`,text:`warning`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_danger a_ml_2`,text:`danger`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_dark a_ml_2`,text:`dark`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_light a_ml_2`,text:`light`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_primary a_ml_2`,text:`outline-primary`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_secondary a_ml_2`,text:`outline-secondary`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_tertiary a_ml_2`,text:`outline-tertiary`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_success a_ml_2`,text:`outline-success`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_info a_ml_2`,text:`outline-info`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_warning a_ml_2`,text:`outline-warning`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_danger a_ml_2`,text:`outline-danger`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_dark a_ml_2`,text:`outline-dark`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_light a_ml_2`,text:`outline-light`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_primary a_ml_2`,text:`transparent-primary`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_secondary a_ml_2`,text:`transparent-secondary`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_tertiary a_ml_2`,text:`transparent-tertiary`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_success a_ml_2`,text:`transparent-success`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_info a_ml_2`,text:`transparent-info`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_warning a_ml_2`,text:`transparent-warning`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_danger a_ml_2`,text:`transparent-danger`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_dark a_ml_2`,text:`transparent-dark`,disabled:!0,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_light a_ml_2`,text:`transparent-light`,disabled:!0,href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var F=f(N,[[`render`,P]]);function I(){return{codeHtml:`<div
  class="a_btn_group"
>
  <a-link
    class="a_btn a_btn_primary"
    text="primary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_secondary"
    text="secondary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_success"
    text="success"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_info"
    text="info"
    href="https://github.com/"
  >
  </a-link>
</div>
<div
  class="a_btn_group a_ml_3"
>
  <a-link
    class="a_btn a_btn_outline_primary"
    text="outline-primary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_outline_secondary"
    text="outline-secondary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_outline_success"
    text="outline-success"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_outline_info"
    text="outline-info"
    href="https://github.com/"
  >
  </a-link>
</div>`}}function L(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkGroup",
  components: {
    ALink,
  },
};`}}var te={name:`PageLinkGroup`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=I(),{codeJs:t}=L();return{codeHtml:e,codeJs:t}}},R={class:`a_btn_group`},z={class:`a_btn_group a_ml_3`};function B(e,t,n,r,i,ee){let s=d(`a-link`),f=d(`aloha-example`);return l(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_GROUP_HEADER_`,description:`_A_LINK_GROUP_GROUP_DESCRIPTION_`},{default:a(()=>[o(`div`,R,[u(s,{class:`a_btn a_btn_primary`,text:`primary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_secondary`,text:`secondary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_success`,text:`success`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_info`,text:`info`,href:`https://github.com/`})]),o(`div`,z,[u(s,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_success`,text:`outline-success`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_info`,text:`outline-info`,href:`https://github.com/`})])]),_:1},8,[`code-html`,`code-js`])}var V=f(te,[[`render`,B]]);function H(){return{codeHtml:`<div
  class="a_btn_group_vertical"
>
  <div
    class="a_btn_group"
  >
    <a-link
      class="a_btn a_btn_outline_primary"
      text="outline-primary"
      href="https://github.com/"
    >
    </a-link>
    <a-link
      class="a_btn a_btn_outline_secondary"
      text="outline-secondary"
      href="https://github.com/"
    >
    </a-link>
    <a-link
      class="a_btn a_btn_outline_success"
      text="outline-success"
      href="https://github.com/"
    >
    </a-link>
    <a-link
      class="a_btn a_btn_outline_info"
      text="outline-info"
      href="https://github.com/"
    >
    </a-link>
  </div>
  <div
    class="a_btn_group"
  >
    <a-link
      class="a_btn a_btn_outline_primary"
      text="outline-primary"
      href="https://github.com/"
    >
    </a-link>
    <a-link
      class="a_btn a_btn_outline_secondary"
      text="outline-secondary"
      href="https://github.com/"
    >
    </a-link>
    <a-link
      class="a_btn a_btn_outline_success"
      text="outline-success"
      href="https://github.com/"
    >
    </a-link>
    <a-link
      class="a_btn a_btn_outline_info"
      text="outline-info"
      href="https://github.com/"
    >
    </a-link>
  </div>
  <div
    class="a_btn_group"
  >
    <a-link
      class="a_btn a_btn_outline_primary"
      text="outline-primary"
      href="https://github.com/"
    >
    </a-link>
    <a-link
      class="a_btn a_btn_outline_secondary"
      text="outline-secondary"
      href="https://github.com/"
    >
    </a-link>
    <a-link
      class="a_btn a_btn_outline_success"
      text="outline-success"
      href="https://github.com/"
    >
    </a-link>
    <a-link
      class="a_btn a_btn_outline_info"
      text="outline-info"
      href="https://github.com/"
    >
    </a-link>
  </div>
</div>`}}function U(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkGroupHorizontalVertical",
  components: {
    ALink,
  },
};`}}var W={name:`PageLinkGroupHorizontalVertical`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=H(),{codeJs:t}=U();return{codeHtml:e,codeJs:t}}},G={class:`a_btn_group_vertical`},K={class:`a_btn_group`},q={class:`a_btn_group`},J={class:`a_btn_group`};function Y(e,t,n,r,i,ee){let s=d(`a-link`),f=d(`aloha-example`);return l(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_GROUP_HORIZONTAL_VERTICAL_HEADER_`,description:`_A_LINK_GROUP_GROUP_HORIZONTAL_VERTICAL_DESCRIPTION_`},{default:a(()=>[o(`div`,G,[o(`div`,K,[u(s,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_success`,text:`outline-success`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_info`,text:`outline-info`,href:`https://github.com/`})]),o(`div`,q,[u(s,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_success`,text:`outline-success`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_info`,text:`outline-info`,href:`https://github.com/`})]),o(`div`,J,[u(s,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_success`,text:`outline-success`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_info`,text:`outline-info`,href:`https://github.com/`})])])]),_:1},8,[`code-html`,`code-js`])}var X=f(W,[[`render`,Y]]);function Z(){return{codeHtml:`<div
  class="a_btn_group a_btn_group_large"
>
  <a-link
    class="a_btn a_btn_primary"
    text="primary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_secondary"
    text="secondary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_success"
    text="success"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_info"
    text="info"
    href="https://github.com/"
  >
  </a-link>
</div>
<div
  class="a_btn_group a_btn_group_small a_ml_3"
>
  <a-link
    class="a_btn a_btn_outline_primary"
    text="outline-primary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_outline_secondary"
    text="outline-secondary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_outline_success"
    text="outline-success"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_outline_info"
    text="outline-info"
    href="https://github.com/"
  >
  </a-link>
</div>`}}function Q(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkGroupSizes",
  components: {
    ALink,
  },
};`}}var ne={name:`PageLinkGroupSizes`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=Z(),{codeJs:t}=Q();return{codeHtml:e,codeJs:t}}},re={class:`a_btn_group a_btn_group_large`},ie={class:`a_btn_group a_btn_group_small a_ml_3`};function ae(e,t,n,r,i,ee){let s=d(`a-link`),f=d(`aloha-example`);return l(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_GROUP_SIZES_HEADER_`,description:`_A_LINK_GROUP_GROUP_SIZES_DESCRIPTION_`},{default:a(()=>[o(`div`,re,[u(s,{class:`a_btn a_btn_primary`,text:`primary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_secondary`,text:`secondary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_success`,text:`success`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_info`,text:`info`,href:`https://github.com/`})]),o(`div`,ie,[u(s,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_success`,text:`outline-success`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_info`,text:`outline-info`,href:`https://github.com/`})])]),_:1},8,[`code-html`,`code-js`])}var oe=f(ne,[[`render`,ae]]);function se(){return{codeHtml:`<div
  class="a_btn_group_vertical"
>
  <a-link
    class="a_btn a_btn_primary"
    text="primary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_secondary"
    text="secondary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_success"
    text="success"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_info"
    text="info"
    href="https://github.com/"
  >
  </a-link>
</div>
<div
  class="a_btn_group_vertical a_ml_3"
>
  <a-link
    class="a_btn a_btn_outline_primary"
    text="outline-primary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_outline_secondary"
    text="outline-secondary"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_outline_success"
    text="outline-success"
    href="https://github.com/"
  >
  </a-link>
  <a-link
    class="a_btn a_btn_outline_info"
    text="outline-info"
    href="https://github.com/"
  >
  </a-link>
</div>`}}function ce(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkGroupVertical",
  components: {
    ALink,
  },
};`}}var le={name:`PageLinkGroupVertical`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=se(),{codeJs:t}=ce();return{codeHtml:e,codeJs:t}}},ue={class:`a_btn_group_vertical`},de={class:`a_btn_group_vertical a_ml_3`};function fe(e,t,n,r,i,ee){let s=d(`a-link`),f=d(`aloha-example`);return l(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_GROUP_VERTICAL_HEADER_`,description:`_A_LINK_GROUP_GROUP_VERTICAL_DESCRIPTION_`},{default:a(()=>[o(`div`,ue,[u(s,{class:`a_btn a_btn_primary`,text:`primary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_secondary`,text:`secondary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_success`,text:`success`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_info`,text:`info`,href:`https://github.com/`})]),o(`div`,de,[u(s,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_success`,text:`outline-success`,href:`https://github.com/`}),u(s,{class:`a_btn a_btn_outline_info`,text:`outline-info`,href:`https://github.com/`})])]),_:1},8,[`code-html`,`code-js`])}var pe=f(le,[[`render`,fe]]);function me(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  html="_A_LINK_EXAMPLE_HTML_"
>
</a-link>
<a-link
  class="a_btn a_btn_primary a_ml_2"
  html="<span onclick='alert(\\"Aloha\\")'>Aloha</button>"
>
</a-link>`}}function he(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkHtml",
  components: {
    ALink,
  },
};`}}var ge={name:`PageLinkHtml`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=me(),{codeJs:t}=he();return{codeHtml:e,codeJs:t}}};function _e(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_HTML_HEADER_`,description:`_A_LINK_GROUP_HTML_DESCRIPTION_`,props:`html`},{default:a(()=>[u(o,{class:`a_btn a_btn_primary`,html:`_A_LINK_EXAMPLE_HTML_`}),u(o,{class:`a_btn a_btn_primary a_ml_2`,html:`<span onclick='alert("Aloha")'>Aloha</button>`})]),_:1},8,[`code-html`,`code-js`])}var ve=f(ge,[[`render`,_e]]);function ye(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  icon-left="Gear"
  title="GitHub"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_primary a_ml_2"
  icon-left="Gear"
  text="Aloha"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_primary a_ml_2"
  icon-right="Gear"
  text="Aloha"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_primary a_ml_2"
  icon-left="Gear"
  icon-right="Gear"
  text="Aloha"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_primary a_ml_2"
  icon-left="Gear"
  icon-right="Gear"
  title="GitHub"
  href="https://github.com/"
>
</a-link>`}}function be(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkIcons",
  components: {
    ALink,
  },
};`}}var xe={name:`PageLinkIcons`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=ye(),{codeJs:t}=be();return{codeHtml:e,codeJs:t}}};function Se(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_ICONS_HEADER_`,description:`_A_LINK_GROUP_ICONS_DESCRIPTION_`,props:[`icon-left`,`icon-right`]},{default:a(()=>[u(o,{class:`a_btn a_btn_primary`,"icon-left":`Gear`,title:`GitHub`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_primary a_ml_2`,"icon-left":`Gear`,text:`Aloha`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_primary a_ml_2`,"icon-right":`Gear`,text:`Aloha`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_primary a_ml_2`,"icon-left":`Gear`,"icon-right":`Gear`,text:`Aloha`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_primary a_ml_2`,"icon-left":`Gear`,"icon-right":`Gear`,title:`GitHub`,href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var Ce=f(xe,[[`render`,Se]]);function we(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  :loading="loading"
  loading-align="left"
  text="loading-align=\\"left\\""
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_primary a_ml_2"
  :loading="loading"
  loading-align="right"
  text="loading-align=\\"right\\""
  href="https://github.com/"
>
</a-link>
<a-button
  class="a_btn a_btn_secondary a_ml_5"
  text="a-button toggle"
  @click="toggleLoading"
>
</a-button>`}}function Te(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkLoading",
  components: {
    AButton,
    ALink,
  },
  setup() {
    const loading = ref(true);

    const toggleLoading = () => {
      loading.value = !loading.value;
    };

    return {
      loading,
      toggleLoading,
    };
  },
};`}}var Ee={name:`PageLinkLoading`,components:{AButton:p,ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=we(),{codeJs:t}=Te(),n=ee(!0);return{codeHtml:e,codeJs:t,loading:n,toggleLoading:()=>{n.value=!n.value}}}};function De(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`a-button`),f=d(`aloha-example`);return l(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_LOADING_HEADER_`,description:`_A_LINK_GROUP_LOADING_DESCRIPTION_`,props:[`loading`,`loading-align`]},{default:a(()=>[u(o,{class:`a_btn a_btn_primary`,loading:e.loading,"loading-align":`left`,text:`loading-align="left"`,href:`https://github.com/`},null,8,[`loading`]),u(o,{class:`a_btn a_btn_primary a_ml_2`,loading:e.loading,"loading-align":`right`,text:`loading-align="right"`,href:`https://github.com/`},null,8,[`loading`]),u(s,{class:`a_btn a_btn_secondary a_ml_5`,text:`a-button toggle`,onClick:e.toggleLoading},null,8,[`onClick`])]),_:1},8,[`code-html`,`code-js`])}var Oe=f(Ee,[[`render`,De]]);function ke(){return{codeHtml:`<a-link
  class="a_btn a_btn_outline_primary"
  text="outline-primary"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_secondary a_ml_2"
  text="outline-secondary"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_tertiary a_ml_2"
  text="outline-tertiary"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_success a_ml_2"
  text="outline-success"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_info a_ml_2"
  text="outline-info"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_warning a_ml_2"
  text="outline-warning"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_danger a_ml_2"
  text="outline-danger"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_dark a_ml_2"
  text="outline-dark"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_outline_light a_ml_2"
  text="outline-light"
  href="https://github.com/"
>
</a-link>`}}function Ae(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkOutline",
  components: {
    ALink,
  },
};`}}var je={name:`PageLinkOutline`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=ke(),{codeJs:t}=Ae();return{codeHtml:e,codeJs:t}}};function Me(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_OUTLINE_HEADER_`,description:`_A_LINK_GROUP_OUTLINE_DESCRIPTION_`,props:`class`},{default:a(()=>[u(o,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_secondary a_ml_2`,text:`outline-secondary`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_tertiary a_ml_2`,text:`outline-tertiary`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_success a_ml_2`,text:`outline-success`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_info a_ml_2`,text:`outline-info`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_warning a_ml_2`,text:`outline-warning`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_danger a_ml_2`,text:`outline-danger`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_dark a_ml_2`,text:`outline-dark`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_outline_light a_ml_2`,text:`outline-light`,href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var Ne=f(je,[[`render`,Me]]);function Pe(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  safe-html="_A_LINK_EXAMPLE_HTML_"
>
</a-link>
<a-link
  class="a_btn a_btn_primary a_ml_2"
  safe-html="<span onclick='alert(\\"Aloha\\")'>Aloha</button>"
>
</a-link>`}}function Fe(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkSafeHtml",
  components: {
    ALink,
  },
};`}}var Ie={name:`PageLinkSafeHtml`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=Pe(),{codeJs:t}=Fe();return{codeHtml:e,codeJs:t}}};function Le(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_SAFE_HTML_HEADER_`,description:`_A_LINK_GROUP_SAFE_HTML_DESCRIPTION_`,props:`safe-html`},{default:a(()=>[u(o,{class:`a_btn a_btn_primary`,"safe-html":`_A_LINK_EXAMPLE_HTML_`}),u(o,{class:`a_btn a_btn_primary a_ml_2`,"safe-html":`<span onclick='alert("Aloha")'>Aloha</button>`})]),_:1},8,[`code-html`,`code-js`])}var Re=f(Ie,[[`render`,Le]]);function ze(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary a_btn_large"
  text="large"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_primary a_btn_small a_ml_2"
  text="small"
  href="https://github.com/"
>
</a-link>`}}function Be(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkSizes",
  components: {
    ALink,
  },
};`}}var Ve={name:`PageLinkSizes`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=ze(),{codeJs:t}=Be();return{codeHtml:e,codeJs:t}}};function He(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_SIZES_HEADER_`,description:`_A_LINK_GROUP_SIZES_DESCRIPTION_`,props:`class`},{default:a(()=>[u(o,{class:`a_btn a_btn_primary a_btn_large`,text:`large`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_primary a_btn_small a_ml_2`,text:`small`,href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var Ue=f(Ve,[[`render`,He]]);function We(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  text="Aloha"
  href="https://github.com/"
>
  <template
    v-slot:linkAppend
  >
    <span>(***)</span>
  </template>
</a-link>`}}function Ge(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkSlotAppend",
  components: {
    ALink,
  },
};`}}var Ke={name:`PageLinkSlotAppend`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=We(),{codeJs:t}=Ge();return{codeHtml:e,codeJs:t}}};function qe(e,t,n,r,i,ee){let s=d(`a-link`),f=d(`aloha-example`);return l(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_SLOT_APPEND_HEADER_`,description:`_A_LINK_GROUP_SLOT_APPEND_DESCRIPTION_`,slots:`linkAppend`},{default:a(()=>[u(s,{class:`a_btn a_btn_primary`,text:`Aloha`,href:`https://github.com/`},{linkAppend:a(()=>[...t[0]||=[o(`span`,null,`(***)`,-1)]]),_:1})]),_:1},8,[`code-html`,`code-js`])}var Je=f(Ke,[[`render`,qe]]);function Ye(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  href="https://github.com/"
>
  <span>(Aloha)</span>
</a-link>`}}function Xe(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkSlotDefault",
  components: {
    ALink,
  },
};`}}var Ze={name:`PageLinkSlotDefault`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=Ye(),{codeJs:t}=Xe();return{codeHtml:e,codeJs:t}}};function Qe(e,t,n,r,i,ee){let s=d(`a-link`),f=d(`aloha-example`);return l(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_SLOT_DEFAULT_HEADER_`,description:`_A_LINK_GROUP_SLOT_DEFAULT_DESCRIPTION_`,slots:`default`},{default:a(()=>[u(s,{class:`a_btn a_btn_primary`,href:`https://github.com/`},{default:a(()=>[...t[0]||=[o(`span`,null,`(Aloha)`,-1)]]),_:1})]),_:1},8,[`code-html`,`code-js`])}var $e=f(Ze,[[`render`,Qe]]);function et(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  text="Aloha"
  href="https://github.com/"
>
  <template
    v-slot:linkPrepend
  >
    <span>(***)</span>
  </template>
</a-link>`}}function tt(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkSlotPrepend",
  components: {
    ALink,
  },
};`}}var nt={name:`PageLinkSlotPrepend`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=et(),{codeJs:t}=tt();return{codeHtml:e,codeJs:t}}};function rt(e,t,n,r,i,ee){let s=d(`a-link`),f=d(`aloha-example`);return l(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_SLOT_PREPEND_HEADER_`,description:`_A_LINK_GROUP_SLOT_PREPEND_DESCRIPTION_`,slots:`linkPrepend`},{default:a(()=>[u(s,{class:`a_btn a_btn_primary`,text:`Aloha`,href:`https://github.com/`},{linkPrepend:a(()=>[...t[0]||=[o(`span`,null,`(***)`,-1)]]),_:1})]),_:1},8,[`code-html`,`code-js`])}var it=f(nt,[[`render`,rt]]);function at(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  text="Aloha"
  :is-title-html="true"
  href="https://github.com/"
>
  <template
    v-slot:linkTitle
  >
    <strong>(***Aloha***)</strong>
  </template>
</a-link>`}}function ot(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkSlotTitle",
  components: {
    ALink,
  },
};`}}var st={name:`PageLinkSlotTitle`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=at(),{codeJs:t}=ot();return{codeHtml:e,codeJs:t}}};function ct(e,t,n,r,i,ee){let s=d(`a-link`),f=d(`aloha-example`);return l(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_SLOT_TITLE_HEADER_`,description:`_A_LINK_GROUP_SLOT_TITLE_DESCRIPTION_`,slots:`linkTitle`},{default:a(()=>[u(s,{class:`a_btn a_btn_primary`,text:`Aloha`,"is-title-html":!0,href:`https://github.com/`},{linkTitle:a(()=>[...t[0]||=[o(`strong`,null,`(***Aloha***)`,-1)]]),_:1})]),_:1},8,[`code-html`,`code-js`])}var lt=f(st,[[`render`,ct]]);function ut(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  text="_A_SHOW_MORE_MORE_"
  text-after=" €"
  text-before="$ "
  href="https://github.com/"
>
</a-link>`}}function dt(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkTextAfterBefore",
  components: {
    ALink,
  },
};`}}var ft={name:`PageLinkTextAfterBefore`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=ut(),{codeJs:t}=dt();return{codeHtml:e,codeJs:t}}};function pt(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_TEXT_AFTER_BEFORE_HEADER_`,description:`_A_LINK_GROUP_TEXT_AFTER_BEFORE_DESCRIPTION_`,props:[`text-before`,`text-after`]},{default:a(()=>[u(o,{class:`a_btn a_btn_primary`,text:`_A_SHOW_MORE_MORE_`,"text-after":` €`,"text-before":`$ `,href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var mt=f(ft,[[`render`,pt]]);function ht(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  :text="{ mobile: 'Aloha', desktop: 'Aloha-desktop' }"
  href="https://github.com/"
>
</a-link>`}}function gt(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkTextObject",
  components: {
    ALink,
  },
};`}}var _t={name:`PageLinkTextObject`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=ht(),{codeJs:t}=gt();return{codeHtml:e,codeJs:t}}};function vt(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_TEXT_OBJECT_HEADER_`,description:`_A_LINK_GROUP_TEXT_OBJECT_DESCRIPTION_`,props:`text (as object)`},{default:a(()=>[u(o,{class:`a_btn a_btn_primary`,text:{mobile:`Aloha`,desktop:`Aloha-desktop`},href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var yt=f(_t,[[`render`,vt]]);function bt(){return{codeHtml:`<a-link
  class="a_btn a_btn_secondary"
  text="Aloha"
  text-tag="strong"
  href="https://github.com/"
></a-link>`}}function xt(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkTextTag",
  components: {
    ALink,
  },
};`}}var St={name:`PageLinkTextTag`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=bt(),{codeJs:t}=xt();return{codeHtml:e,codeJs:t}}};function Ct(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_TEXT_TAG_HEADER_`,description:`_A_LINK_GROUP_TEXT_TAG_DESCRIPTION_`,props:`text-tag`},{default:a(()=>[u(o,{class:`a_btn a_btn_secondary`,text:`Aloha`,"text-tag":`strong`,href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var wt=f(St,[[`render`,Ct]]);function Tt(){return{codeHtml:`<a-link
  class="a_btn a_btn_primary"
  :title="['Aloha', '$(Aloha)']"
  text="Aloha"
  href="https://github.com/"
>
</a-link>`}}function Et(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkTitleArray",
  components: {
    ALink,
  },
};`}}var Dt={name:`PageLinkTitleArray`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=Tt(),{codeJs:t}=Et();return{codeHtml:e,codeJs:t}}};function Ot(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_TITLE_ARRAY_HEADER_`,description:`_A_LINK_GROUP_TITLE_ARRAY_DESCRIPTION_`,props:`title (as array)`},{default:a(()=>[u(o,{class:`a_btn a_btn_primary`,title:[`Aloha`,`$(Aloha)`],text:`Aloha`,href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var kt=f(Dt,[[`render`,Ot]]);function At(){return{codeHtml:`<a-link
  class="a_btn a_btn_success a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: top"
  :is-title-html="true"
  title-placement="top"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: auto"
  :is-title-html="true"
  title-placement="auto"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: auto-start"
  :is-title-html="true"
  title-placement="auto-start"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: auto-end"
  :is-title-html="true"
  title-placement="auto-end"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: top-start"
  :is-title-html="true"
  title-placement="top-start"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: top-end"
  :is-title-html="true"
  title-placement="top-end"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: right"
  :is-title-html="true"
  title-placement="right"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: right-start"
  :is-title-html="true"
  title-placement="right-start"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: right-end"
  :is-title-html="true"
  title-placement="right-end"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: bottom"
  :is-title-html="true"
  title-placement="bottom"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: bottom-start"
  :is-title-html="true"
  title-placement="bottom-start"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: bottom-end"
  :is-title-html="true"
  title-placement="bottom-end"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: left"
  :is-title-html="true"
  title-placement="left"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: left-start"
  :is-title-html="true"
  title-placement="left-start"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: left-end"
  :is-title-html="true"
  title-placement="left-end"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_success a_ml_2 a_mt_2"
  title="_A_LINK_EXAMPLE_BIG_TITLE_"
  text="placement: auto, html-title max-width 150"
  :is-title-html="true"
  title-placement="auto"
  :title-attributes="{ maxWidth: 150 }"
  href="https://github.com/"
>
</a-link>`}}function jt(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkTitleHtml",
  components: {
    ALink,
  },
};`}}var Mt={name:`PageLinkTitleHtml`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=At(),{codeJs:t}=jt();return{codeHtml:e,codeJs:t}}};function Nt(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_TITLE_HTML_HEADER_`,description:`_A_LINK_GROUP_TITLE_HTML_DESCRIPTION_`,props:[`title`,`is-title-html`,`title-placement`]},{default:a(()=>[u(o,{class:`a_btn a_btn_success a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: top`,"is-title-html":!0,"title-placement":`top`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: auto`,"is-title-html":!0,"title-placement":`auto`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: auto-start`,"is-title-html":!0,"title-placement":`auto-start`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: auto-end`,"is-title-html":!0,"title-placement":`auto-end`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: top-start`,"is-title-html":!0,"title-placement":`top-start`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: top-end`,"is-title-html":!0,"title-placement":`top-end`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: right`,"is-title-html":!0,"title-placement":`right`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: right-start`,"is-title-html":!0,"title-placement":`right-start`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: right-end`,"is-title-html":!0,"title-placement":`right-end`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: bottom`,"is-title-html":!0,"title-placement":`bottom`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: bottom-start`,"is-title-html":!0,"title-placement":`bottom-start`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: bottom-end`,"is-title-html":!0,"title-placement":`bottom-end`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: left`,"is-title-html":!0,"title-placement":`left`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: left-start`,"is-title-html":!0,"title-placement":`left-start`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: left-end`,"is-title-html":!0,"title-placement":`left-end`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_success a_ml_2 a_mt_2`,title:`_A_LINK_EXAMPLE_BIG_TITLE_`,text:`placement: auto, html-title max-width 150`,"is-title-html":!0,"title-placement":`auto`,"title-attributes":{maxWidth:150},href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var $=f(Mt,[[`render`,Nt]]);function Pt(){return{codeHtml:`<a-link
  class="a_btn a_btn_transparent_primary"
  text="transparent-primary"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_secondary a_ml_2"
  text="transparent-secondary"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_tertiary a_ml_2"
  text="transparent-tertiary"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_success a_ml_2"
  text="transparent-success"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_info a_ml_2"
  text="transparent-info"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_warning a_ml_2"
  text="transparent-warning"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_danger a_ml_2"
  text="transparent-danger"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_dark a_ml_2"
  text="transparent-dark"
  href="https://github.com/"
>
</a-link>
<a-link
  class="a_btn a_btn_transparent_light a_ml_2"
  text="transparent-light"
  href="https://github.com/"
>
</a-link>`}}function Ft(){return{codeJs:`import { 
  ALink,
} from "aloha-vue";
    
export default {
  name: "PageLinkTransparent",
  components: {
    ALink,
  },
};`}}var It={name:`PageLinkTransparent`,components:{ALink:i,AlohaExample:r},setup(){let{codeHtml:e}=Pt(),{codeJs:t}=Ft();return{codeHtml:e,codeJs:t}}};function Lt(e,t,n,r,i,ee){let o=d(`a-link`),s=d(`aloha-example`);return l(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_LINK_GROUP_TRANSPARENT_HEADER_`,description:`_A_LINK_GROUP_TRANSPARENT_DESCRIPTION_`,props:`class`},{default:a(()=>[u(o,{class:`a_btn a_btn_transparent_primary`,text:`transparent-primary`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_secondary a_ml_2`,text:`transparent-secondary`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_tertiary a_ml_2`,text:`transparent-tertiary`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_success a_ml_2`,text:`transparent-success`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_info a_ml_2`,text:`transparent-info`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_warning a_ml_2`,text:`transparent-warning`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_danger a_ml_2`,text:`transparent-danger`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_dark a_ml_2`,text:`transparent-dark`,href:`https://github.com/`}),u(o,{class:`a_btn a_btn_transparent_light a_ml_2`,text:`transparent-light`,href:`https://github.com/`})]),_:1},8,[`code-html`,`code-js`])}var Rt=f(It,[[`render`,Lt]]);function zt(){return{dataExposes:[{name:`buttonRef`,description:`_A_SHOW_MORE_EXPOSES_BUTTON_REF_DESCRIPTION_`,type:`Object`},{name:`containerRef`,description:`_A_SHOW_MORE_EXPOSES_CONTAINER_REF_DESCRIPTION_`,type:`Object`},{name:`isButtonVisible`,description:`_A_SHOW_MORE_EXPOSES_IS_BUTTON_VISIBLE_DESCRIPTION_`,type:`Boolean`},{name:`isOpen`,description:`_A_SHOW_MORE_EXPOSES_IS_OPEN_DESCRIPTION_`,type:`Boolean`},{name:`toggleButton`,description:`_A_SHOW_MORE_EXPOSES_TOGGLE_BUTTON_DESCRIPTION_`,type:`Function`}]}}function Bt(){let e=s(()=>m({placeholder:`_A_LINK_COMPONENT_NAME_`}));return{pageTitle:s(()=>`ALink${e.value?` (${e.value})`:``}`)}}function Vt(){return{dataProps:[{name:`hide-without-translation`,description:`_DOCS_TRANSLATION_HIDE_COMPONENT_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`attributes`,description:`_A_LINK_PROPS_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`class`,description:`_A_LINK_PROPS_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`class-default`,description:`_A_LINK_PROPS_CLASS_DEFAULT_DESCRIPTION_`,type:`String`,default:`a_element`,required:!1},{name:`class-default-hidden`,description:`_A_LINK_PROPS_CLASS_DEFAULT_HIDDEN_DESCRIPTION_`,type:`String`,default:`a_element__hidden`,required:!1},{name:`class-disabled`,description:`_A_LINK_PROPS_CLASS_DISABLED_DESCRIPTION_`,type:`String`,default:`disabled`,required:!1},{name:`disabled`,description:`_A_LINK_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_LINK_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`href`,description:`_A_LINK_PROPS_HREF_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html`,description:`_A_LINK_PROPS_HTML_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`html-screen-reader`,description:`_A_LINK_PROPS_HTML_SCREEN_READER_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`icon-attributes`,description:`_A_LINK_PROPS_ICON_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`icon-class`,description:`_A_LINK_PROPS_ICON_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`icon-left`,description:`_A_LINK_PROPS_ICON_LEFT_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`icon-right`,description:`_A_LINK_PROPS_ICON_RIGHT_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`icon-tag`,description:`_A_LINK_PROPS_ICON_TAG_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_LINK_PROPS_ID_DESCRIPTION_`,type:`String`,default:`() => uniqueId("a_link_")`,required:!1},{name:`is-title-html`,description:`_A_LINK_PROPS_IS_TITLE_HTML_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`loading`,description:`_A_LINK_PROPS_LOADING_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`loading-align`,description:`_A_LINK_PROPS_LOADING_ALIGN_DESCRIPTION_`,type:`String`,default:`right`,required:!1},{name:`loading-class`,description:`_A_LINK_PROPS_LOADING_CLASS_DESCRIPTION_`,type:`String / Object`,default:`a_spinner_small`,required:!1},{name:`prevent-keyboard-repeat`,description:`_A_ELEMENT_PROPS_PREVENT_KEYBOARD_REPEAT_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`safe-html`,description:`_A_LINK_PROPS_SAFE_HTML_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`safe-html-screen-reader`,description:`_A_LINK_PROPS_SAFE_HTML_SCREEN_READER_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`target`,description:`_A_LINK_PROPS_TARGET_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text`,description:`_A_LINK_PROPS_TEXT_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`text-after`,description:`_A_LINK_PROPS_TEXT_AFTER_DESCRIPTION_`,type:`String / Number / Object`,default:void 0,required:!1},{name:`text-aria-hidden`,description:`_A_LINK_PROPS_TEXT_ARIA_HIDDEN_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`text-before`,description:`_A_LINK_PROPS_TEXT_BEFORE_DESCRIPTION_`,type:`String / Number / Object`,default:void 0,required:!1},{name:`text-class`,description:`_A_LINK_PROPS_TEXT_CLASS_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text-screen-reader`,description:`_A_LINK_PROPS_TEXT_SCREEN_READER_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`text-tag`,description:`_A_LINK_PROPS_TEXT_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1},{name:`title`,description:`_A_LINK_PROPS_TITLE_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`title-attributes`,description:`_A_LINK_PROPS_TITLE_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`title-placement`,description:`_A_LINK_PROPS_TITLE_PLACEMENT_DESCRIPTION_`,type:`String`,default:`top`,required:!1},{name:`title-z-index`,description:`_A_LINK_PROPS_TITLE_Z_INDEX_DESCRIPTION_`,type:`String / Number`,default:`auto`,required:!1},{name:`to`,description:`_A_LINK_PROPS_TO_DESCRIPTION_`,type:`Object / String`,default:void 0,required:!1}]}}function Ht(){return{dataSlots:[{name:`linkAppend`,description:`_A_LINK_SLOT_LINK_APPEND_DESCRIPTION_`},{name:`linkPrepend`,description:`_A_LINK_SLOT_LINK_PREPEND_DESCRIPTION_`},{name:`linkTitle`,description:`_A_LINK_SLOT_LINK_TITLE_DESCRIPTION_`},{name:`default`,description:`_A_LINK_SLOT_DEFAULT_DESCRIPTION_`}]}}var Ut={name:`PageLink`,components:{AlohaTranslationVisibilityExample:n,AlohaPage:e,AlohaTableProps:t,ATranslation:h,PageLinkBasic:b,PageLinkClass:T,PageLinkComplex:A,PageLinkDisabled:F,PageLinkGroup:V,PageLinkGroupHorizontalVertical:X,PageLinkGroupSizes:oe,PageLinkGroupVertical:pe,PageLinkHtml:ve,PageLinkIcons:Ce,PageLinkLoading:Oe,PageLinkOutline:Ne,PageLinkSafeHtml:Re,PageLinkSizes:Ue,PageLinkSlotAppend:Je,PageLinkSlotDefault:$e,PageLinkSlotPrepend:it,PageLinkSlotTitle:lt,PageLinkTextAfterBefore:mt,PageLinkTextObject:yt,PageLinkTextTag:wt,PageLinkTitleArray:kt,PageLinkTitleHtml:$,PageLinkTransparent:Rt},setup(){let{pageTitle:e}=Bt(),{dataProps:t}=Vt(),{dataSlots:n}=Ht(),{dataExposes:r}=zt();return{dataExposes:r,dataProps:t,dataSlots:n,pageTitle:e}}};function Wt(e,t,n,r,i,ee){let o=d(`a-translation`),s=d(`page-link-basic`),f=d(`page-link-class`),p=d(`page-link-outline`),m=d(`page-link-transparent`),h=d(`page-link-sizes`),g=d(`page-link-group`),_=d(`page-link-group-vertical`),v=d(`page-link-group-horizontal-vertical`),y=d(`page-link-group-sizes`),b=d(`page-link-icons`),x=d(`page-link-disabled`),S=d(`page-link-loading`),C=d(`page-link-text-after-before`),w=d(`page-link-text-tag`),T=d(`page-link-safe-html`),E=d(`page-link-html`),D=d(`page-link-text-object`),O=d(`page-link-title-array`),k=d(`page-link-title-html`),A=d(`page-link-slot-default`),j=d(`page-link-slot-prepend`),M=d(`page-link-slot-append`),N=d(`page-link-slot-title`),P=d(`page-link-complex`),F=d(`aloha-translation-visibility-example`),I=d(`aloha-table-props`),L=d(`aloha-page`);return l(),c(L,{"page-title":e.pageTitle},{body:a(()=>[u(o,{tag:`p`,html:`_A_LINK_COMPONENT_DESCRIPTION_`}),u(s),u(f),u(p),u(m),u(h),u(g),u(_),u(v),u(y),u(b),u(x),u(S),u(C),u(w),u(T),u(E),u(D),u(O),u(k),u(A),u(j),u(M),u(N),u(P),u(F,{"component-name":`ALink`}),u(I,{data:e.dataProps},null,8,[`data`]),u(I,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`])]),_:1},8,[`page-title`])}var Gt=f(Ut,[[`render`,Wt]]);export{Gt as default};