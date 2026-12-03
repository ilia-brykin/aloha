import{t as e}from"./chunk.AlohaHighlightjs.hWQVeICX.js";import{t}from"./chunk.AlohaPage.hFSHm0Ss.js";import{t as n}from"./chunk.AlohaTableProps.CdnWMtD0.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.CBAMJZOg.js";import{t as i}from"./chunk.AlohaExample.BajwyNq-.js";import{t as a}from"./chunk.AButton.xn6F_bTG.js";import{Ht as o,Jt as s,Ut as c,Vt as l,_n as u,mn as d,on as f,un as p}from"./chunk.vendor.DbolJ89Z.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as h,t as g}from"./chunk.ATranslation.CNjMTgJ7.js";function _(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_primary"
    text="primary"
    @click="onAlert('primary')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_secondary"
    text="secondary"
    @click="onAlert('secondary')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_tertiary"
    text="tertiary"
    @click="onAlert('tertiary')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_success"
    text="success"
    @click="onAlert('success')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_info"
    text="info"
    @click="onAlert('info')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_warning"
    text="warning"
    @click="onAlert('warning')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_danger"
    text="danger"
    @click="onAlert('danger')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_dark"
    text="dark"
    @click="onAlert('dark')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_light"
    text="light"
    @click="onAlert('light')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    :is-switch="true"
    class="a_ml_2"
    text="switch"
  ></a-button>
  <a-button
    :aria-disabled="true"
    :is-switch="true"
    :model-switch="true"
    class="a_ml_2"
    text="switch active"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_outline_primary"
    text="outline-primary"
    @click="onAlert('outline-primary')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_outline_secondary"
    text="outline-secondary"
    @click="onAlert('outline-secondary')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_outline_tertiary"
    text="outline-tertiary"
    @click="onAlert('outline-tertiary')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_outline_success"
    text="outline-success"
    @click="onAlert('outline-success')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_outline_info"
    text="outline-info"
    @click="onAlert('outline-info')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_outline_warning"
    text="outline-warning"
    @click="onAlert('outline-warning')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_outline_danger"
    text="outline-danger"
    @click="onAlert('outline-danger')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_outline_dark"
    text="outline-dark"
    @click="onAlert('outline-dark')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_outline_light"
    text="outline-light"
    @click="onAlert('outline-light')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_transparent_primary"
    text="transparent-primary"
    @click="onAlert('transparent-primary')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_transparent_secondary"
    text="transparent-secondary"
    @click="onAlert('transparent-secondary')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_transparent_tertiary"
    text="transparent-tertiary"
    @click="onAlert('transparent-tertiary')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_transparent_success"
    text="transparent-success"
    @click="onAlert('transparent-success')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_transparent_info"
    text="transparent-info"
    @click="onAlert('transparent-info')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_transparent_warning"
    text="transparent-warning"
    @click="onAlert('transparent-warning')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_transparent_danger"
    text="transparent-danger"
    @click="onAlert('transparent-danger')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_transparent_dark"
    text="transparent-dark"
    @click="onAlert('transparent-dark')"
  ></a-button>
  <a-button
    :aria-disabled="true"
    class="a_btn a_btn_transparent_light"
    text="transparent-light"
    @click="onAlert('transparent-light')"
  ></a-button>
</div>`}}function v(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonAriaDisabled",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var y={name:`PageButtonAriaDisabled`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=_(),{codeJs:t}=v();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},b={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function x(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_ARIA_DISABLED_HEADER_`,description:`_A_BUTTON_GROUP_ARIA_DISABLED_DESCRIPTION_`,props:`aria-disabled`},{default:d(()=>[o(`div`,b,[s(l,{class:`a_btn a_btn_primary`,"aria-disabled":!0,text:`primary`,onClick:t[0]||=t=>e.onAlert(`primary`)}),s(l,{class:`a_btn a_btn_secondary`,"aria-disabled":!0,text:`secondary`,onClick:t[1]||=t=>e.onAlert(`secondary`)}),s(l,{class:`a_btn a_btn_tertiary`,"aria-disabled":!0,text:`tertiary`,onClick:t[2]||=t=>e.onAlert(`tertiary`)}),s(l,{class:`a_btn a_btn_success`,"aria-disabled":!0,text:`success`,onClick:t[3]||=t=>e.onAlert(`success`)}),s(l,{class:`a_btn a_btn_info`,"aria-disabled":!0,text:`info`,onClick:t[4]||=t=>e.onAlert(`info`)}),s(l,{class:`a_btn a_btn_warning`,"aria-disabled":!0,text:`warning`,onClick:t[5]||=t=>e.onAlert(`warning`)}),s(l,{class:`a_btn a_btn_danger`,"aria-disabled":!0,text:`danger`,onClick:t[6]||=t=>e.onAlert(`danger`)}),s(l,{class:`a_btn a_btn_dark`,"aria-disabled":!0,text:`dark`,onClick:t[7]||=t=>e.onAlert(`dark`)}),s(l,{class:`a_btn a_btn_light`,"aria-disabled":!0,text:`light`,onClick:t[8]||=t=>e.onAlert(`light`)}),s(l,{class:`a_ml_2`,"aria-disabled":!0,"is-switch":!0,text:`switch`}),s(l,{class:`a_ml_2`,"aria-disabled":!0,"is-switch":!0,"model-switch":!0,text:`switch active`}),s(l,{class:`a_btn a_btn_outline_primary`,"aria-disabled":!0,text:`outline-primary`,onClick:t[9]||=t=>e.onAlert(`outline-primary`)}),s(l,{class:`a_btn a_btn_outline_secondary`,"aria-disabled":!0,text:`outline-secondary`,onClick:t[10]||=t=>e.onAlert(`outline-secondary`)}),s(l,{class:`a_btn a_btn_outline_tertiary`,"aria-disabled":!0,text:`outline-tertiary`,onClick:t[11]||=t=>e.onAlert(`outline-tertiary`)}),s(l,{class:`a_btn a_btn_outline_success`,"aria-disabled":!0,text:`outline-success`,onClick:t[12]||=t=>e.onAlert(`outline-success`)}),s(l,{class:`a_btn a_btn_outline_info`,"aria-disabled":!0,text:`outline-info`,onClick:t[13]||=t=>e.onAlert(`outline-info`)}),s(l,{class:`a_btn a_btn_outline_warning`,"aria-disabled":!0,text:`outline-warning`,onClick:t[14]||=t=>e.onAlert(`outline-warning`)}),s(l,{class:`a_btn a_btn_outline_danger`,"aria-disabled":!0,text:`outline-danger`,onClick:t[15]||=t=>e.onAlert(`outline-danger`)}),s(l,{class:`a_btn a_btn_outline_dark`,"aria-disabled":!0,text:`outline-dark`,onClick:t[16]||=t=>e.onAlert(`outline-dark`)}),s(l,{class:`a_btn a_btn_outline_light`,"aria-disabled":!0,text:`outline-light`,onClick:t[17]||=t=>e.onAlert(`outline-light`)}),s(l,{class:`a_btn a_btn_transparent_primary`,"aria-disabled":!0,text:`transparent-primary`,onClick:t[18]||=t=>e.onAlert(`transparent-primary`)}),s(l,{class:`a_btn a_btn_transparent_secondary`,"aria-disabled":!0,text:`transparent-secondary`,onClick:t[19]||=t=>e.onAlert(`transparent-secondary`)}),s(l,{class:`a_btn a_btn_transparent_tertiary`,"aria-disabled":!0,text:`transparent-tertiary`,onClick:t[20]||=t=>e.onAlert(`transparent-tertiary`)}),s(l,{class:`a_btn a_btn_transparent_success`,"aria-disabled":!0,text:`transparent-success`,onClick:t[21]||=t=>e.onAlert(`transparent-success`)}),s(l,{class:`a_btn a_btn_transparent_info`,"aria-disabled":!0,text:`transparent-info`,onClick:t[22]||=t=>e.onAlert(`transparent-info`)}),s(l,{class:`a_btn a_btn_transparent_warning`,"aria-disabled":!0,text:`transparent-warning`,onClick:t[23]||=t=>e.onAlert(`transparent-warning`)}),s(l,{class:`a_btn a_btn_transparent_danger`,"aria-disabled":!0,text:`transparent-danger`,onClick:t[24]||=t=>e.onAlert(`transparent-danger`)}),s(l,{class:`a_btn a_btn_transparent_dark`,"aria-disabled":!0,text:`transparent-dark`,onClick:t[25]||=t=>e.onAlert(`transparent-dark`)}),s(l,{class:`a_btn a_btn_transparent_light`,"aria-disabled":!0,text:`transparent-light`,onClick:t[26]||=t=>e.onAlert(`transparent-light`)})])]),_:1},8,[`code-html`,`code-js`])}var S=m(y,[[`render`,x]]);function C(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    class="a_btn a_btn_link"
    text="link"
    @click="onAlert('link')"
  ></a-button>
  <a-button
    class="a_btn a_btn_primary"
    text="primary"
    @click="onAlert('primary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_secondary"
    text="secondary"
    @click="onAlert('secondary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_tertiary"
    text="tertiary"
    @click="onAlert('tertiary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_success"
    text="success"
    @click="onAlert('success')"
  ></a-button>
  <a-button
    class="a_btn a_btn_info"
    text="info"
    @click="onAlert('info')"
  ></a-button>
  <a-button
    class="a_btn a_btn_warning"
    text="warning"
    @click="onAlert('warning')"
  ></a-button>
  <a-button
    class="a_btn a_btn_danger"
    text="danger"
    @click="onAlert('danger')"
  ></a-button>
  <a-button
    class="a_btn a_btn_dark"
    text="dark"
    @click="onAlert('dark')"
  ></a-button>
  <a-button
    class="a_btn a_btn_light"
    text="light"
    @click="onAlert('light')"
  ></a-button>
</div>`}}function w(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonBasic",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var T={name:`PageButtonBasic`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=C(),{codeJs:t}=w();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},E={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function D(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_BUTTON_GROUP_BASIC_DESCRIPTION_`,props:`class`},{default:d(()=>[o(`div`,E,[s(l,{class:`a_btn a_btn_link`,text:`link`,onClick:t[0]||=t=>e.onAlert(`link`)}),s(l,{class:`a_btn a_btn_primary`,text:`primary`,onClick:t[1]||=t=>e.onAlert(`primary`)}),s(l,{class:`a_btn a_btn_secondary`,text:`secondary`,onClick:t[2]||=t=>e.onAlert(`secondary`)}),s(l,{class:`a_btn a_btn_tertiary`,text:`tertiary`,onClick:t[3]||=t=>e.onAlert(`tertiary`)}),s(l,{class:`a_btn a_btn_success`,text:`success`,onClick:t[4]||=t=>e.onAlert(`success`)}),s(l,{class:`a_btn a_btn_info`,text:`info`,onClick:t[5]||=t=>e.onAlert(`info`)}),s(l,{class:`a_btn a_btn_warning`,text:`warning`,onClick:t[6]||=t=>e.onAlert(`warning`)}),s(l,{class:`a_btn a_btn_danger`,text:`danger`,onClick:t[7]||=t=>e.onAlert(`danger`)}),s(l,{class:`a_btn a_btn_dark`,text:`dark`,onClick:t[8]||=t=>e.onAlert(`dark`)}),s(l,{class:`a_btn a_btn_light`,text:`light`,onClick:t[9]||=t=>e.onAlert(`light`)})])]),_:1},8,[`code-html`,`code-js`])}var O=m(T,[[`render`,D]]);function k(){return{codeHtml:`<a-button
  class="a_btn a_btn_primary"
  :icon-left="{ desktop: 'EyeFill', mobile: 'EyeSlash' }"
  :icon-right="{ mobile: 'EyeSlash' }"
  :loading="loading"
  :text-aria-hidden="true"
  :text-before="{ desktop: '$ ' }"
  :text-screen-reader="{ desktop: 'Aloha', mobile: 'Aloha-mobile' }"
  :text="{ desktop: 'Aloha' }"
  :title="{ desktop: 'Aloha' }"
  class="a_btn a_btn_primary"
  loading-align="left"
  @click="toggleLoading"
></a-button>`}}function A(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonComplex",
  components: {
    AButton,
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
};`}}var j={name:`PageButtonComplex`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=k(),{codeJs:t}=A(),n=u(!0);return{codeHtml:e,codeJs:t,loading:n,toggleLoading:()=>{n.value=!n.value}}}};function M(e,t,n,r,i,a){let o=p(`a-button`),l=p(`aloha-example`);return f(),c(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_COMPLEX_HEADER_`,description:`_A_BUTTON_GROUP_COMPLEX_DESCRIPTION_`,props:[`class`,`loading`,`loading-align`,`text`,`text-before`,`icon-left`,`icon-right`,`title`,`text-aria-hidden`,`text-screen-reader`]},{default:d(()=>[s(o,{class:`a_btn a_btn_primary`,"icon-left":{desktop:`EyeFill`,mobile:`EyeSlash`},"icon-right":{mobile:`EyeSlash`},loading:e.loading,"text-aria-hidden":!0,"text-before":{desktop:`$ `},"text-screen-reader":{desktop:`Aloha`,mobile:`Aloha-mobile`},text:{desktop:`Aloha`},title:{desktop:`Aloha`},"loading-align":`left`,onClick:e.toggleLoading},null,8,[`loading`,`onClick`])]),_:1},8,[`code-html`,`code-js`])}var N=m(j,[[`render`,M]]);function P(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    class="a_btn a_btn_primary"
    text="primary"
    :disabled="true"
    @click="onAlert('primary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_secondary"
    text="secondary"
    :disabled="true"
    @click="onAlert('secondary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_tertiary"
    text="tertiary"
    :disabled="true"
    @click="onAlert('tertiary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_success"
    text="success"
    :disabled="true"
    @click="onAlert('success')"
  ></a-button>
  <a-button
    class="a_btn a_btn_info"
    text="info"
    :disabled="true"
    @click="onAlert('info')"
  ></a-button>
  <a-button
    class="a_btn a_btn_warning"
    text="warning"
    :disabled="true"
    @click="onAlert('warning')"
  ></a-button>
  <a-button
    class="a_btn a_btn_danger"
    text="danger"
    :disabled="true"
    @click="onAlert('danger')"
  ></a-button>
  <a-button
    class="a_btn a_btn_dark"
    text="dark"
    :disabled="true"
    @click="onAlert('dark')"
  ></a-button>
  <a-button
    class="a_btn a_btn_light"
    text="light"
    :disabled="true"
    @click="onAlert('light')"
  ></a-button>
  <a-button
    class="a_ml_2"
    text="switch"
    :is-switch="true"
    :disabled="true"
  ></a-button>
  <a-button
    class="a_ml_2"
    text="switch active"
    :is-switch="true"
    :model-switch="true"
    :disabled="true"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_primary"
    text="outline-primary"
    :disabled="true"
    @click="onAlert('outline-primary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_secondary"
    text="outline-secondary"
    :disabled="true"
    @click="onAlert('outline-secondary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_tertiary"
    text="outline-tertiary"
    :disabled="true"
    @click="onAlert('outline-tertiary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_success"
    text="outline-success"
    :disabled="true"
    @click="onAlert('outline-success')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_info"
    text="outline-info"
    :disabled="true"
    @click="onAlert('outline-info')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_warning"
    text="outline-warning"
    :disabled="true"
    @click="onAlert('outline-warning')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_danger"
    text="outline-danger"
    :disabled="true"
    @click="onAlert('outline-danger')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_dark"
    text="outline-dark"
    :disabled="true"
    @click="onAlert('outline-dark')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_light"
    text="outline-light"
    :disabled="true"
    @click="onAlert('outline-light')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_primary"
    text="transparent-primary"
    :disabled="true"
    @click="onAlert('transparent-primary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_secondary"
    text="transparent-secondary"
    :disabled="true"
    @click="onAlert('transparent-secondary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_tertiary"
    text="transparent-tertiary"
    :disabled="true"
    @click="onAlert('transparent-tertiary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_success"
    text="transparent-success"
    :disabled="true"
    @click="onAlert('transparent-success')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_info"
    text="transparent-info"
    :disabled="true"
    @click="onAlert('transparent-info')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_warning"
    text="transparent-warning"
    :disabled="true"
    @click="onAlert('transparent-warning')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_danger"
    text="transparent-danger"
    :disabled="true"
    @click="onAlert('transparent-danger')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_dark"
    text="transparent-dark"
    :disabled="true"
    @click="onAlert('transparent-dark')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_light"
    text="transparent-light"
    :disabled="true"
    @click="onAlert('transparent-light')"
  ></a-button>
</div>`}}function F(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonDisabled",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var I={name:`PageButtonDisabled`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=P(),{codeJs:t}=F();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},L={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function R(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_DISABLED_HEADER_`,description:`_A_BUTTON_GROUP_DISABLED_DESCRIPTION_`,props:`disabled`},{default:d(()=>[o(`div`,L,[s(l,{class:`a_btn a_btn_primary`,text:`primary`,disabled:!0,onClick:t[0]||=t=>e.onAlert(`primary`)}),s(l,{class:`a_btn a_btn_secondary`,text:`secondary`,disabled:!0,onClick:t[1]||=t=>e.onAlert(`secondary`)}),s(l,{class:`a_btn a_btn_tertiary`,text:`tertiary`,disabled:!0,onClick:t[2]||=t=>e.onAlert(`tertiary`)}),s(l,{class:`a_btn a_btn_success`,text:`success`,disabled:!0,onClick:t[3]||=t=>e.onAlert(`success`)}),s(l,{class:`a_btn a_btn_info`,text:`info`,disabled:!0,onClick:t[4]||=t=>e.onAlert(`info`)}),s(l,{class:`a_btn a_btn_warning`,text:`warning`,disabled:!0,onClick:t[5]||=t=>e.onAlert(`warning`)}),s(l,{class:`a_btn a_btn_danger`,text:`danger`,disabled:!0,onClick:t[6]||=t=>e.onAlert(`danger`)}),s(l,{class:`a_btn a_btn_dark`,text:`dark`,disabled:!0,onClick:t[7]||=t=>e.onAlert(`dark`)}),s(l,{class:`a_btn a_btn_light`,text:`light`,disabled:!0,onClick:t[8]||=t=>e.onAlert(`light`)}),s(l,{class:`a_ml_2`,text:`switch`,"is-switch":!0,disabled:!0}),s(l,{class:`a_ml_2`,text:`switch active`,"is-switch":!0,"model-switch":!0,disabled:!0}),s(l,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,disabled:!0,onClick:t[9]||=t=>e.onAlert(`outline-primary`)}),s(l,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,disabled:!0,onClick:t[10]||=t=>e.onAlert(`outline-secondary`)}),s(l,{class:`a_btn a_btn_outline_tertiary`,text:`outline-tertiary`,disabled:!0,onClick:t[11]||=t=>e.onAlert(`outline-tertiary`)}),s(l,{class:`a_btn a_btn_outline_success`,text:`outline-success`,disabled:!0,onClick:t[12]||=t=>e.onAlert(`outline-success`)}),s(l,{class:`a_btn a_btn_outline_info`,text:`outline-info`,disabled:!0,onClick:t[13]||=t=>e.onAlert(`outline-info`)}),s(l,{class:`a_btn a_btn_outline_warning`,text:`outline-warning`,disabled:!0,onClick:t[14]||=t=>e.onAlert(`outline-warning`)}),s(l,{class:`a_btn a_btn_outline_danger`,text:`outline-danger`,disabled:!0,onClick:t[15]||=t=>e.onAlert(`outline-danger`)}),s(l,{class:`a_btn a_btn_outline_dark`,text:`outline-dark`,disabled:!0,onClick:t[16]||=t=>e.onAlert(`outline-dark`)}),s(l,{class:`a_btn a_btn_outline_light`,text:`outline-light`,disabled:!0,onClick:t[17]||=t=>e.onAlert(`outline-light`)}),s(l,{class:`a_btn a_btn_transparent_primary`,text:`transparent-primary`,disabled:!0,onClick:t[18]||=t=>e.onAlert(`transparent-primary`)}),s(l,{class:`a_btn a_btn_transparent_secondary`,text:`transparent-secondary`,disabled:!0,onClick:t[19]||=t=>e.onAlert(`transparent-secondary`)}),s(l,{class:`a_btn a_btn_transparent_tertiary`,text:`transparent-tertiary`,disabled:!0,onClick:t[20]||=t=>e.onAlert(`transparent-tertiary`)}),s(l,{class:`a_btn a_btn_transparent_success`,text:`transparent-success`,disabled:!0,onClick:t[21]||=t=>e.onAlert(`transparent-success`)}),s(l,{class:`a_btn a_btn_transparent_info`,text:`transparent-info`,disabled:!0,onClick:t[22]||=t=>e.onAlert(`transparent-info`)}),s(l,{class:`a_btn a_btn_transparent_warning`,text:`transparent-warning`,disabled:!0,onClick:t[23]||=t=>e.onAlert(`transparent-warning`)}),s(l,{class:`a_btn a_btn_transparent_danger`,text:`transparent-danger`,disabled:!0,onClick:t[24]||=t=>e.onAlert(`transparent-danger`)}),s(l,{class:`a_btn a_btn_transparent_dark`,text:`transparent-dark`,disabled:!0,onClick:t[25]||=t=>e.onAlert(`transparent-dark`)}),s(l,{class:`a_btn a_btn_transparent_light`,text:`transparent-light`,disabled:!0,onClick:t[26]||=t=>e.onAlert(`transparent-light`)})])]),_:1},8,[`code-html`,`code-js`])}var z=m(I,[[`render`,R]]);function B(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <div
    class="a_btn_group"
    role="group"
  >
    <a-button
      class="a_btn a_btn_primary"
      text="primary"
      @click="onAlert('primary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_secondary"
      text="secondary"
      @click="onAlert('secondary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_success"
      text="success"
      @click="onAlert('success')"
    ></a-button>
    <a-button
      class="a_btn a_btn_info"
      text="info"
      @click="onAlert('info')"
    ></a-button>
  </div>
  <div
    class="a_btn_group"
    role="group"
  >
    <a-button
      class="a_btn a_btn_outline_primary"
      text="outline-primary"
      @click="onAlert('outline-primary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_secondary"
      text="outline-secondary"
      @click="onAlert('outline-secondary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_success"
      text="outline-success"
      @click="onAlert('outline-success')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_info"
      text="outline-info"
      @click="onAlert('outline-info')"
    ></a-button>
  </div>
</div>`}}function V(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonGroup",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var H={name:`PageButtonGroup`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=B(),{codeJs:t}=V();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},U={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`},ee={class:`a_btn_group`,role:`group`},te={class:`a_btn_group`,role:`group`};function W(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_GROUP_HEADER_`,description:`_A_BUTTON_GROUP_GROUP_DESCRIPTION_`,props:`class`},{default:d(()=>[o(`div`,U,[o(`div`,ee,[s(l,{class:`a_btn a_btn_primary`,text:`primary`,onClick:t[0]||=t=>e.onAlert(`primary`)}),s(l,{class:`a_btn a_btn_secondary`,text:`secondary`,onClick:t[1]||=t=>e.onAlert(`secondary`)}),s(l,{class:`a_btn a_btn_success`,text:`success`,onClick:t[2]||=t=>e.onAlert(`success`)}),s(l,{class:`a_btn a_btn_info`,text:`info`,onClick:t[3]||=t=>e.onAlert(`info`)})]),o(`div`,te,[s(l,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,onClick:t[4]||=t=>e.onAlert(`outline-primary`)}),s(l,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,onClick:t[5]||=t=>e.onAlert(`outline-secondary`)}),s(l,{class:`a_btn a_btn_outline_success`,text:`outline-success`,onClick:t[6]||=t=>e.onAlert(`outline-success`)}),s(l,{class:`a_btn a_btn_outline_info`,text:`outline-info`,onClick:t[7]||=t=>e.onAlert(`outline-info`)})])])]),_:1},8,[`code-html`,`code-js`])}var G=m(H,[[`render`,W]]);function K(){return{codeHtml:`<div
  class="a_btn_group_vertical"
  role="group"
>
  <div
    class="a_btn_group"
    role="group"
  >
    <a-button
      class="a_btn a_btn_outline_primary"
      text="outline-primary"
      @click="onAlert('outline-primary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_secondary"
      text="outline-secondary"
      @click="onAlert('outline-secondary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_success"
      text="outline-success"
      @click="onAlert('outline-success')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_info"
      text="outline-info"
      @click="onAlert('outline-info')"
    ></a-button>
  </div>
  <div
    class="a_btn_group"
    role="group"
  >
    <a-button
      class="a_btn a_btn_outline_primary"
      text="outline-primary"
      @click="onAlert('outline-primary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_secondary"
      text="outline-secondary"
      @click="onAlert('outline-secondary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_success"
      text="outline-success"
      @click="onAlert('outline-success')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_info"
      text="outline-info"
      @click="onAlert('outline-info')"
    ></a-button>
  </div>
  <div
    class="a_btn_group"
    role="group"
  >
    <a-button
      class="a_btn a_btn_outline_primary"
      text="outline-primary"
      @click="onAlert('outline-primary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_secondary"
      text="outline-secondary"
      @click="onAlert('outline-secondary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_success"
      text="outline-success"
      @click="onAlert('outline-success')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_info"
      text="outline-info"
      @click="onAlert('outline-info')"
    ></a-button>
  </div>
</div>`}}function q(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonGroupHorizontalVertical",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var J={name:`PageButtonGroupHorizontalVertical`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=K(),{codeJs:t}=q();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},Y={class:`a_btn_group_vertical`,role:`group`},X={class:`a_btn_group`,role:`group`},Z={class:`a_btn_group`,role:`group`},Q={class:`a_btn_group`,role:`group`};function ne(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_GROUP_HORIZONTAL_VERTICAL_HEADER_`,description:`_A_BUTTON_GROUP_GROUP_HORIZONTAL_VERTICAL_DESCRIPTION_`,props:`class`},{default:d(()=>[o(`div`,Y,[o(`div`,X,[s(l,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,onClick:t[0]||=t=>e.onAlert(`outline-primary`)}),s(l,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,onClick:t[1]||=t=>e.onAlert(`outline-secondary`)}),s(l,{class:`a_btn a_btn_outline_success`,text:`outline-success`,onClick:t[2]||=t=>e.onAlert(`outline-success`)}),s(l,{class:`a_btn a_btn_outline_info`,text:`outline-info`,onClick:t[3]||=t=>e.onAlert(`outline-info`)})]),o(`div`,Z,[s(l,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,onClick:t[4]||=t=>e.onAlert(`outline-primary`)}),s(l,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,onClick:t[5]||=t=>e.onAlert(`outline-secondary`)}),s(l,{class:`a_btn a_btn_outline_success`,text:`outline-success`,onClick:t[6]||=t=>e.onAlert(`outline-success`)}),s(l,{class:`a_btn a_btn_outline_info`,text:`outline-info`,onClick:t[7]||=t=>e.onAlert(`outline-info`)})]),o(`div`,Q,[s(l,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,onClick:t[8]||=t=>e.onAlert(`outline-primary`)}),s(l,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,onClick:t[9]||=t=>e.onAlert(`outline-secondary`)}),s(l,{class:`a_btn a_btn_outline_success`,text:`outline-success`,onClick:t[10]||=t=>e.onAlert(`outline-success`)}),s(l,{class:`a_btn a_btn_outline_info`,text:`outline-info`,onClick:t[11]||=t=>e.onAlert(`outline-info`)})])])]),_:1},8,[`code-html`,`code-js`])}var re=m(J,[[`render`,ne]]);function ie(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <div
    class="a_btn_group a_btn_group_large"
    role="group"
  >
    <a-button
      class="a_btn a_btn_primary"
      text="primary"
      @click="onAlert('primary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_secondary"
      text="secondary"
      @click="onAlert('secondary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_success"
      text="success"
      @click="onAlert('success')"
    ></a-button>
    <a-button
      class="a_btn a_btn_info"
      text="info"
      @click="onAlert('info')"
    ></a-button>
  </div>
  <div
    class="a_btn_group a_btn_group_small"
    role="group"
  >
    <a-button
      class="a_btn a_btn_outline_primary"
      text="outline-primary"
      @click="onAlert('outline-primary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_secondary"
      text="outline-secondary"
      @click="onAlert('outline-secondary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_success"
      text="outline-success"
      @click="onAlert('outline-success')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_info"
      text="outline-info"
      @click="onAlert('outline-info')"
    ></a-button>
  </div>
</div>`}}function ae(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonGroupSizes",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var oe={name:`PageButtonGroupSizes`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=ie(),{codeJs:t}=ae();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},se={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`},ce={class:`a_btn_group a_btn_group_large`,role:`group`},le={class:`a_btn_group a_btn_group_small`,role:`group`};function ue(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_GROUP_SIZES_HEADER_`,description:`_A_BUTTON_GROUP_GROUP_SIZES_DESCRIPTION_`,props:`class`},{default:d(()=>[o(`div`,se,[o(`div`,ce,[s(l,{class:`a_btn a_btn_primary`,text:`primary`,onClick:t[0]||=t=>e.onAlert(`primary`)}),s(l,{class:`a_btn a_btn_secondary`,text:`secondary`,onClick:t[1]||=t=>e.onAlert(`secondary`)}),s(l,{class:`a_btn a_btn_success`,text:`success`,onClick:t[2]||=t=>e.onAlert(`success`)}),s(l,{class:`a_btn a_btn_info`,text:`info`,onClick:t[3]||=t=>e.onAlert(`info`)})]),o(`div`,le,[s(l,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,onClick:t[4]||=t=>e.onAlert(`outline-primary`)}),s(l,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,onClick:t[5]||=t=>e.onAlert(`outline-secondary`)}),s(l,{class:`a_btn a_btn_outline_success`,text:`outline-success`,onClick:t[6]||=t=>e.onAlert(`outline-success`)}),s(l,{class:`a_btn a_btn_outline_info`,text:`outline-info`,onClick:t[7]||=t=>e.onAlert(`outline-info`)})])])]),_:1},8,[`code-html`,`code-js`])}var de=m(oe,[[`render`,ue]]);function fe(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <div
    class="a_btn_group_vertical"
    role="group"
  >
    <a-button
      class="a_btn a_btn_primary"
      text="primary"
      @click="onAlert('primary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_secondary"
      text="secondary"
      @click="onAlert('secondary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_success"
      text="success"
      @click="onAlert('success')"
    ></a-button>
    <a-button
      class="a_btn a_btn_info"
      text="info"
      @click="onAlert('info')"
    ></a-button>
  </div>
  <div
    class="a_btn_group_vertical"
    role="group"
  >
    <a-button
      class="a_btn a_btn_outline_primary"
      text="outline-primary"
      @click="onAlert('outline-primary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_secondary"
      text="outline-secondary"
      @click="onAlert('outline-secondary')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_success"
      text="outline-success"
      @click="onAlert('outline-success')"
    ></a-button>
    <a-button
      class="a_btn a_btn_outline_info"
      text="outline-info"
      @click="onAlert('outline-info')"
    ></a-button>
  </div>
</div>`}}function pe(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonGroupVertical",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var me={name:`PageButtonGroupVertical`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=fe(),{codeJs:t}=pe();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},he={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`},ge={class:`a_btn_group_vertical`,role:`group`},_e={class:`a_btn_group_vertical`,role:`group`};function ve(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_GROUP_VERTICAL_HEADER_`,description:`_A_BUTTON_GROUP_GROUP_VERTICAL_DESCRIPTION_`,props:`class`},{default:d(()=>[o(`div`,he,[o(`div`,ge,[s(l,{class:`a_btn a_btn_primary`,text:`primary`,onClick:t[0]||=t=>e.onAlert(`primary`)}),s(l,{class:`a_btn a_btn_secondary`,text:`secondary`,onClick:t[1]||=t=>e.onAlert(`secondary`)}),s(l,{class:`a_btn a_btn_success`,text:`success`,onClick:t[2]||=t=>e.onAlert(`success`)}),s(l,{class:`a_btn a_btn_info`,text:`info`,onClick:t[3]||=t=>e.onAlert(`info`)})]),o(`div`,_e,[s(l,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,onClick:t[4]||=t=>e.onAlert(`outline-primary`)}),s(l,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,onClick:t[5]||=t=>e.onAlert(`outline-secondary`)}),s(l,{class:`a_btn a_btn_outline_success`,text:`outline-success`,onClick:t[6]||=t=>e.onAlert(`outline-success`)}),s(l,{class:`a_btn a_btn_outline_info`,text:`outline-info`,onClick:t[7]||=t=>e.onAlert(`outline-info`)})])])]),_:1},8,[`code-html`,`code-js`])}var ye=m(me,[[`render`,ve]]);function be(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    class="a_btn a_btn_primary"
    html="_A_BUTTON_EXAMPLE_HTML_"
  ></a-button>
  <a-button
    class="a_btn a_btn_primary"
    html="<span onclick='alert("Aloha")'>Aloha</span>"
  ></a-button>
</div>`}}function xe(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonHtml",
  components: {
    AButton,
  },
};`}}var Se={name:`PageButtonHtml`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=be(),{codeJs:t}=xe();return{codeHtml:e,codeJs:t}}},Ce={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function we(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_HTML_HEADER_`,description:`_A_BUTTON_GROUP_HTML_DESCRIPTION_`,props:`html`},{default:d(()=>[o(`div`,Ce,[s(l,{class:`a_btn a_btn_primary`,html:`_A_BUTTON_EXAMPLE_HTML_`}),s(l,{class:`a_btn a_btn_primary`,html:`<span onclick='alert("Aloha")'>Aloha</span>`})])]),_:1},8,[`code-html`,`code-js`])}var Te=m(Se,[[`render`,we]]);function Ee(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    class="a_btn a_btn_primary"
    icon-left="Upload"
    title="Upload"
    @click="onAlert('icon-left')"
  ></a-button>
  <a-button
    class="a_btn a_btn_primary"
    icon-left="Upload"
    text="Aloha"
    @click="onAlert('icon-left & text')"
  ></a-button>
  <a-button
    class="a_btn a_btn_primary"
    icon-right="Upload"
    text="Aloha"
    @click="onAlert('icon-right & text')"
  ></a-button>
  <a-button
    class="a_btn a_btn_primary"
    icon-left="Upload"
    icon-right="Upload"
    text="Aloha"
    @click="onAlert('icon-left & text & icon-right')"
  ></a-button>
  <a-button
    class="a_btn a_btn_primary"
    icon-left="Upload"
    icon-right="Upload"
    title="Upload"
    @click="onAlert('icon-left & icon-right')"
  ></a-button>
</div>`}}function De(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonIcons",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var Oe={name:`PageButtonIcons`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=Ee(),{codeJs:t}=De();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},ke={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function Ae(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_ICONS_HEADER_`,description:`_A_BUTTON_GROUP_ICONS_DESCRIPTION_`,props:[`icon-left`,`icon-right`]},{default:d(()=>[o(`div`,ke,[s(l,{class:`a_btn a_btn_primary`,"icon-left":`Upload`,title:`Upload`,onClick:t[0]||=t=>e.onAlert(`icon-left`)}),s(l,{class:`a_btn a_btn_primary`,"icon-left":`Upload`,text:`Aloha`,onClick:t[1]||=t=>e.onAlert(`icon-left & text`)}),s(l,{class:`a_btn a_btn_primary`,"icon-right":`Upload`,text:`Aloha`,onClick:t[2]||=t=>e.onAlert(`icon-right & text`)}),s(l,{class:`a_btn a_btn_primary`,"icon-left":`Upload`,"icon-right":`Upload`,text:`Aloha`,onClick:t[3]||=t=>e.onAlert(`icon-left & text & icon-right`)}),s(l,{class:`a_btn a_btn_primary`,"icon-left":`Upload`,"icon-right":`Upload`,title:`Upload`,onClick:t[4]||=t=>e.onAlert(`icon-left & icon-right`)})])]),_:1},8,[`code-html`,`code-js`])}var je=m(Oe,[[`render`,Ae]]);function Me(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    class="a_btn a_btn_primary"
    :loading="loading"
    loading-align="left"
    text="loading-align="left""
    @click="toggleLoading"
  ></a-button>
  <a-button
    class="a_btn a_btn_primary"
    :loading="loading"
    loading-align="right"
    text="loading-align="right""
    @click="toggleLoading"
  ></a-button>
</div>`}}function Ne(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonLoading",
  components: {
    AButton,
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
};`}}var Pe={name:`PageButtonLoading`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=Me(),{codeJs:t}=Ne(),n=u(!0);return{codeHtml:e,codeJs:t,loading:n,toggleLoading:()=>{n.value=!n.value}}}},Fe={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function Ie(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_LOADING_HEADER_`,description:`_A_BUTTON_GROUP_LOADING_DESCRIPTION_`,props:[`loading`,`loading-align`]},{default:d(()=>[o(`div`,Fe,[s(l,{class:`a_btn a_btn_primary`,loading:e.loading,"loading-align":`left`,text:`loading-align="left"`,onClick:e.toggleLoading},null,8,[`loading`,`onClick`]),s(l,{class:`a_btn a_btn_primary`,loading:e.loading,"loading-align":`right`,text:`loading-align="right"`,onClick:e.toggleLoading},null,8,[`loading`,`onClick`])])]),_:1},8,[`code-html`,`code-js`])}var Le=m(Pe,[[`render`,Ie]]);function Re(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    class="a_btn a_btn_outline_primary"
    text="outline-primary"
    @click="onAlert('outline-primary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_secondary"
    text="outline-secondary"
    @click="onAlert('outline-secondary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_tertiary"
    text="outline-tertiary"
    @click="onAlert('outline-tertiary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_success"
    text="outline-success"
    @click="onAlert('outline-success')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_info"
    text="outline-info"
    @click="onAlert('outline-info')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_warning"
    text="outline-warning"
    @click="onAlert('outline-warning')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_danger"
    text="outline-danger"
    @click="onAlert('outline-danger')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_dark"
    text="outline-dark"
    @click="onAlert('outline-dark')"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_light"
    text="outline-light"
    @click="onAlert('outline-light')"
  ></a-button>
</div>`}}function ze(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonOutline",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var Be={name:`PageButtonOutline`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=Re(),{codeJs:t}=ze();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},Ve={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function He(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_OUTLINE_HEADER_`,description:`_A_BUTTON_GROUP_OUTLINE_DESCRIPTION_`,props:`class`},{default:d(()=>[o(`div`,Ve,[s(l,{class:`a_btn a_btn_outline_primary`,text:`outline-primary`,onClick:t[0]||=t=>e.onAlert(`outline-primary`)}),s(l,{class:`a_btn a_btn_outline_secondary`,text:`outline-secondary`,onClick:t[1]||=t=>e.onAlert(`outline-secondary`)}),s(l,{class:`a_btn a_btn_outline_tertiary`,text:`outline-tertiary`,onClick:t[2]||=t=>e.onAlert(`outline-tertiary`)}),s(l,{class:`a_btn a_btn_outline_success`,text:`outline-success`,onClick:t[3]||=t=>e.onAlert(`outline-success`)}),s(l,{class:`a_btn a_btn_outline_info`,text:`outline-info`,onClick:t[4]||=t=>e.onAlert(`outline-info`)}),s(l,{class:`a_btn a_btn_outline_warning`,text:`outline-warning`,onClick:t[5]||=t=>e.onAlert(`outline-warning`)}),s(l,{class:`a_btn a_btn_outline_danger`,text:`outline-danger`,onClick:t[6]||=t=>e.onAlert(`outline-danger`)}),s(l,{class:`a_btn a_btn_outline_dark`,text:`outline-dark`,onClick:t[7]||=t=>e.onAlert(`outline-dark`)}),s(l,{class:`a_btn a_btn_outline_light`,text:`outline-light`,onClick:t[8]||=t=>e.onAlert(`outline-light`)})])]),_:1},8,[`code-html`,`code-js`])}var Ue=m(Be,[[`render`,He]]);function We(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    class="a_btn a_btn_primary"
    safe-html="_A_BUTTON_EXAMPLE_HTML_"
  ></a-button>
  <a-button
    class="a_btn a_btn_primary"
    safe-html="<span onclick='alert("Aloha")'>Aloha</button>"
  ></a-button>
</div>`}}function Ge(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonSafeHtml",
  components: {
    AButton,
  },
};`}}var Ke={name:`PageButtonSafeHtml`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=We(),{codeJs:t}=Ge();return{codeHtml:e,codeJs:t}}},qe={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function Je(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_SAFE_HTML_HEADER_`,description:`_A_BUTTON_GROUP_SAFE_HTML_DESCRIPTION_`,props:`safe-html`},{default:d(()=>[o(`div`,qe,[s(l,{class:`a_btn a_btn_primary`,"safe-html":`_A_BUTTON_EXAMPLE_HTML_`}),s(l,{class:`a_btn a_btn_primary`,"safe-html":`<span onclick='alert("Aloha")'>Aloha</button>`})])]),_:1},8,[`code-html`,`code-js`])}var Ye=m(Ke,[[`render`,Je]]);function Xe(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    class="a_btn a_btn_primary a_btn_large"
    text="large"
    @click="onAlert('large')"
  ></a-button>
  <a-button
    class="a_btn a_btn_primary a_btn_small"
    text="small"
    @click="onAlert('small')"
  ></a-button>
</div>`}}function Ze(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonSizes",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var Qe={name:`PageButtonSizes`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=Xe(),{codeJs:t}=Ze();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},$e={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function et(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_SIZES_HEADER_`,description:`_A_BUTTON_GROUP_SIZES_DESCRIPTION_`,props:`class`},{default:d(()=>[o(`div`,$e,[s(l,{class:`a_btn a_btn_primary a_btn_large`,text:`large`,onClick:t[0]||=t=>e.onAlert(`large`)}),s(l,{class:`a_btn a_btn_primary a_btn_small`,text:`small`,onClick:t[1]||=t=>e.onAlert(`small`)})])]),_:1},8,[`code-html`,`code-js`])}var tt=m(Qe,[[`render`,et]]);function nt(){return{codeHtml:`<a-button
  class="a_btn a_btn_primary"
  text="Aloha"
>
  <template
    v-slot:buttonAppend
  >
    <span>(***)</span>
  </template>
</a-button>`}}function rt(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonSlotAppend",
  components: {
    AButton,
  },
};`}}var it={name:`PageButtonSlotPrepend`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=nt(),{codeJs:t}=rt();return{codeHtml:e,codeJs:t}}};function at(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_SLOT_APPEND_HEADER_`,description:`_A_BUTTON_GROUP_SLOT_APPEND_DESCRIPTION_`,slots:`buttonAppend`},{default:d(()=>[s(l,{class:`a_btn a_btn_primary`,text:`Aloha`},{buttonAppend:d(()=>[...t[0]||=[o(`span`,null,`(***)`,-1)]]),_:1})]),_:1},8,[`code-html`,`code-js`])}var ot=m(it,[[`render`,at]]);function st(){return{codeHtml:`<a-button
  class="a_btn a_btn_primary"
>
  <span>(Aloha)</span>
</a-button>`}}function ct(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonSlotDefault",
  components: {
    AButton,
  },
};`}}var lt={name:`PageButtonSlotDefault`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=st(),{codeJs:t}=ct();return{codeHtml:e,codeJs:t}}};function ut(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_SLOT_DEFAULT_HEADER_`,description:`_A_BUTTON_GROUP_SLOT_DEFAULT_DESCRIPTION_`,slots:`default`},{default:d(()=>[s(l,{class:`a_btn a_btn_primary`},{default:d(()=>[...t[0]||=[o(`span`,null,`(Aloha)`,-1)]]),_:1})]),_:1},8,[`code-html`,`code-js`])}var dt=m(lt,[[`render`,ut]]);function ft(){return{codeHtml:`<a-button
  class="a_btn a_btn_primary"
  text="Aloha"
>
  <template
    v-slot:buttonPrepend
  >
    <span>(***)</span>
  </template>
</a-button>`}}function pt(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonSlotPrepend",
  components: {
    AButton,
  },
};`}}var mt={name:`PageButtonSlotPrepend`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=ft(),{codeJs:t}=pt();return{codeHtml:e,codeJs:t}}};function ht(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_SLOT_PREPEND_HEADER_`,description:`_A_BUTTON_GROUP_SLOT_PREPEND_DESCRIPTION_`,slots:`buttonPrepend`},{default:d(()=>[s(l,{class:`a_btn a_btn_primary`,text:`Aloha`},{buttonPrepend:d(()=>[...t[0]||=[o(`span`,null,`(***)`,-1)]]),_:1})]),_:1},8,[`code-html`,`code-js`])}var gt=m(mt,[[`render`,ht]]);function _t(){return{codeHtml:`<a-button
  :is-title-html="true"
  class="a_btn a_btn_primary"
  text="Aloha"
>
  <template
    v-slot:buttonTitle
  >
    <strong>(***Aloha***)</strong>
  </template>
</a-button>`}}function vt(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonSlotTitle",
  components: {
    AButton,
  },
};`}}var yt={name:`PageButtonSlotTitle`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=_t(),{codeJs:t}=vt();return{codeHtml:e,codeJs:t}}};function bt(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_SLOT_TITLE_HEADER_`,description:`_A_BUTTON_GROUP_SLOT_TITLE_DESCRIPTION_`,slots:`buttonTitle`,props:`is-title-html`},{default:d(()=>[s(l,{class:`a_btn a_btn_primary`,"is-title-html":!0,text:`Aloha`},{buttonTitle:d(()=>[...t[0]||=[o(`strong`,null,`(***Aloha***)`,-1)]]),_:1})]),_:1},8,[`code-html`,`code-js`])}var xt=m(yt,[[`render`,bt]]);function St(){return{codeHtml:`<div
  @click="showAlert"
>
  <a-button
    class="a_btn a_btn_primary"
    text="stopPropagation: :stop=\\"true\\""
    :stop="true"
  ></a-button>
</div>
<div
  class="a_mt_4"
  @click="showAlert"
>
  <a-button
    class="a_btn a_btn_primary"
    text="stopPropagation: :stop=\\"false\\""
    :stop="false"
  ></a-button>
</div>`}}function Ct(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonStop",
  components: {
    AButton,
  },
  setup() {
    const showAlert = () => {
      alert("Aloha");
    };

    return {
      showAlert,
    };
  },
};`}}var wt={name:`PageButtonStop`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=St(),{codeJs:t}=Ct();return{codeHtml:e,codeJs:t,showAlert:()=>{alert(`Aloha`)}}}};function Tt(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_STOP_HEADER_`,description:`_A_BUTTON_GROUP_STOP_DESCRIPTION_`,props:`stop`},{default:d(()=>[o(`div`,{onClick:t[0]||=(...t)=>e.showAlert&&e.showAlert(...t)},[s(l,{class:`a_btn a_btn_primary`,text:`stopPropagation: :stop="true"`,stop:!0})]),o(`div`,{class:`a_mt_4`,onClick:t[1]||=(...t)=>e.showAlert&&e.showAlert(...t)},[s(l,{class:`a_btn a_btn_primary`,text:`stopPropagation: :stop="false"`,stop:!1})])]),_:1},8,[`code-html`,`code-js`])}var Et=m(wt,[[`render`,Tt]]);function Dt(){return{codeHtml:`<a-button
  :is-switch="true"
  :model-switch="modelSwitch"
  text="(***)"
  @click="toggleModelSwitch"
></a-button>`}}function Ot(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonSwitch",
  components: {
    AButton,
  },
  setup() {
    const modelSwitch = ref(false);

    const toggleModelSwitch = () => {
      modelSwitch.value = !modelSwitch.value;
    };

    return {
      modelSwitch,
      toggleModelSwitch,
    };
  },
};`}}var kt={name:`PageButtonSwitch`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=Dt(),{codeJs:t}=Ot(),n=u(!1);return{codeHtml:e,codeJs:t,modelSwitch:n,toggleModelSwitch:()=>{n.value=!n.value}}}};function At(e,t,n,r,i,a){let o=p(`a-button`),l=p(`aloha-example`);return f(),c(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_SWITCH_HEADER_`,description:`_A_BUTTON_GROUP_SWITCH_DESCRIPTION_`,props:[`is-switch`,`model-switch`]},{default:d(()=>[s(o,{"is-switch":!0,"model-switch":e.modelSwitch,text:`(***)`,onClick:e.toggleModelSwitch},null,8,[`model-switch`,`onClick`])]),_:1},8,[`code-html`,`code-js`])}var jt=m(kt,[[`render`,At]]);function Mt(){return{codeHtml:`<a-button
  class="a_btn a_btn_primary"
  text="_A_SHOW_MORE_MORE_"
  text-after=" €"
  text-before="$ "
></a-button>`}}function Nt(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonTextAfterBefore",
  components: {
    AButton,
  },
};`}}var Pt={name:`PageButtonTextAfterBefore`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=Mt(),{codeJs:t}=Nt();return{codeHtml:e,codeJs:t}}};function Ft(e,t,n,r,i,a){let o=p(`a-button`),l=p(`aloha-example`);return f(),c(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_TEXT_AFTER_BEFORE_HEADER_`,description:`_A_BUTTON_GROUP_TEXT_AFTER_BEFORE_DESCRIPTION_`,props:[`text-after`,`text-before`]},{default:d(()=>[s(o,{class:`a_btn a_btn_primary`,text:`_A_SHOW_MORE_MORE_`,"text-after":` €`,"text-before":`$ `})]),_:1},8,[`code-html`,`code-js`])}var It=m(Pt,[[`render`,Ft]]);function Lt(){return{codeHtml:`<a-button
  class="a_btn a_btn_primary"
  :text="{ mobile: 'Aloha', desktop: 'Aloha-desktop' }"
></a-button>`}}function Rt(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonTextObject",
  components: {
    AButton,
  },
};`}}var zt={name:`PageButtonTextObject`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=Lt(),{codeJs:t}=Rt();return{codeHtml:e,codeJs:t}}};function Bt(e,t,n,r,i,a){let o=p(`a-button`),l=p(`aloha-example`);return f(),c(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_TEXT_OBJECT_HEADER_`,description:`_A_BUTTON_GROUP_TEXT_OBJECT_DESCRIPTION_`,props:`text (as object)`},{default:d(()=>[s(o,{class:`a_btn a_btn_primary`,text:{mobile:`Aloha`,desktop:`Aloha-desktop`}})]),_:1},8,[`code-html`,`code-js`])}var Vt=m(zt,[[`render`,Bt]]);function Ht(){return{codeHtml:`<a-button
  class="a_btn a_btn_secondary"
  text="Aloha"
  text-tag="strong"
></a-button>`}}function Ut(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonTextTag",
  components: {
    AButton,
  },
};`}}var Wt={name:`PageButtonTextTag`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=Ht(),{codeJs:t}=Ut();return{codeHtml:e,codeJs:t}}};function Gt(e,t,n,r,i,a){let o=p(`a-button`),l=p(`aloha-example`);return f(),c(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_TEXT_TAG_HEADER_`,description:`_A_BUTTON_GROUP_TEXT_TAG_DESCRIPTION_`,props:`text-tag`},{default:d(()=>[s(o,{class:`a_btn a_btn_secondary`,text:`Aloha`,"text-tag":`strong`})]),_:1},8,[`code-html`,`code-js`])}var Kt=m(Wt,[[`render`,Gt]]);function qt(){return{codeHtml:`<a-button
  class="a_btn a_btn_primary"
  :title="['Aloha', '$(Aloha)']"
  text="Aloha"
></a-button>`}}function Jt(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonTitleArray",
  components: {
    AButton,
  },
};`}}var Yt={name:`PageButtonTitleArray`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=qt(),{codeJs:t}=Jt();return{codeHtml:e,codeJs:t}}};function Xt(e,t,n,r,i,a){let o=p(`a-button`),l=p(`aloha-example`);return f(),c(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_TITLE_ARRAY_HEADER_`,description:`_A_BUTTON_GROUP_TITLE_ARRAY_DESCRIPTION_`,props:`title (as array)`},{default:d(()=>[s(o,{class:`a_btn a_btn_primary`,title:[`Aloha`,`$(Aloha)`],text:`Aloha`})]),_:1},8,[`code-html`,`code-js`])}var Zt=m(Yt,[[`render`,Xt]]);function Qt(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: top"
    title-placement="top"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: auto"
    title-placement="auto"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: auto-start"
    title-placement="auto-start"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: auto-end"
    title-placement="auto-end"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: top-start"
    title-placement="top-start"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: top-end"
    title-placement="top-end"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: right"
    title-placement="right"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: right-start"
    title-placement="right-start"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: right-end"
    title-placement="right-end"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: bottom"
    title-placement="bottom"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: bottom-start"
    title-placement="bottom-start"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: bottom-end"
    title-placement="bottom-end"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: left"
    title-placement="left"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: left-start"
    title-placement="left-start"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    class="a_btn a_btn_success"
    text="placement: left-end"
    title-placement="left-end"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
  <a-button
    :is-title-html="true"
    :title-attributes="{ maxWidth: 150 }"
    class="a_btn a_btn_success"
    text="placement: auto, html-title max-width 150"
    title-placement="auto"
    title="_A_BUTTON_EXAMPLE_BIG_TITLE_"
  ></a-button>
</div>`}}function $t(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonTitleHtml",
  components: {
    AButton,
  },
};`}}var en={name:`PageButtonTitleHtml`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=Qt(),{codeJs:t}=$t();return{codeHtml:e,codeJs:t}}},tn={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function nn(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_TITLE_HTML_HEADER_`,description:`_A_BUTTON_GROUP_TITLE_HTML_DESCRIPTION_`,props:[`is-title-html`,`title`,`title-placement`,`title-attributes`]},{default:d(()=>[o(`div`,tn,[s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: top`,"title-placement":`top`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: auto`,"title-placement":`auto`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: auto-start`,"title-placement":`auto-start`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: auto-end`,"title-placement":`auto-end`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: top-start`,"title-placement":`top-start`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: top-end`,"title-placement":`top-end`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: right`,"title-placement":`right`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: right-start`,"title-placement":`right-start`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: right-end`,"title-placement":`right-end`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: bottom`,"title-placement":`bottom`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: bottom-start`,"title-placement":`bottom-start`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: bottom-end`,"title-placement":`bottom-end`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: left`,"title-placement":`left`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: left-start`,"title-placement":`left-start`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,text:`placement: left-end`,"title-placement":`left-end`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`}),s(l,{class:`a_btn a_btn_success`,"is-title-html":!0,"title-attributes":{maxWidth:150},text:`placement: auto, html-title max-width 150`,"title-placement":`auto`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_`})])]),_:1},8,[`code-html`,`code-js`])}var rn=m(en,[[`render`,nn]]);function an(){return{codeHtml:`<a-button
  :extra="{ number: 2 }"
  :is-title-html="true"
  class="a_btn a_btn_success"
  text="extra"
  title="_A_BUTTON_EXAMPLE_BIG_TITLE_{{number}}_"
></a-button>`}}function on(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonTitleHtml",
  components: {
    AButton,
  },
};`}}var sn={name:`PageButtonTitleHtmlExtra`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=an(),{codeJs:t}=on();return{codeHtml:e,codeJs:t}}};function cn(e,t,n,r,i,a){let o=p(`a-button`),l=p(`aloha-example`);return f(),c(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_TITLE_HTML_EXTRA_HEADER_`,description:`_A_BUTTON_GROUP_TITLE_HTML_EXTRA_DESCRIPTION_`,props:[`is-title-html`,`title`,`extra`]},{default:d(()=>[s(o,{class:`a_btn a_btn_success`,extra:{number:2},"is-title-html":!0,text:`extra`,title:`_A_BUTTON_EXAMPLE_BIG_TITLE_{{number}}_`})]),_:1},8,[`code-html`,`code-js`])}var $=m(sn,[[`render`,cn]]);function ln(){return{codeHtml:`<div 
  class="a_d_flex a_flex_wrap a_align_items_start gap_1"
>
  <a-button
    class="a_btn a_btn_transparent_primary"
    text="transparent-primary"
    @click="onAlert('transparent-primary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_secondary"
    text="transparent-secondary"
    @click="onAlert('transparent-secondary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_tertiary"
    text="transparent-tertiary"
    @click="onAlert('transparent-tertiary')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_success"
    text="transparent-success"
    @click="onAlert('transparent-success')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_info"
    text="transparent-info"
    @click="onAlert('transparent-info')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_warning"
    text="transparent-warning"
    @click="onAlert('transparent-warning')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_danger"
    text="transparent-danger"
    @click="onAlert('transparent-danger')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_dark"
    text="transparent-dark"
    @click="onAlert('transparent-dark')"
  ></a-button>
  <a-button
    class="a_btn a_btn_transparent_light"
    text="transparent-light"
    @click="onAlert('transparent-light')"
  ></a-button>
</div>`}}function un(){return{codeJs:`import { 
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageButtonTransparent",
  components: {
    AButton,
  },
  setup() {
    const onAlert = type => {
      alert(type);
    };
    
     return {
      onAlert,
    };
  },
};`}}var dn={name:`PageButtonTransparent`,components:{AButton:a,AlohaExample:i},setup(){let{codeHtml:e}=ln(),{codeJs:t}=un();return{codeHtml:e,codeJs:t,onAlert:e=>{alert(e)}}}},fn={class:`a_d_flex a_flex_wrap a_align_items_start gap_1`};function pn(e,t,n,r,i,a){let l=p(`a-button`),u=p(`aloha-example`);return f(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BUTTON_GROUP_TRANSPARENT_HEADER_`,description:`_A_BUTTON_GROUP_TRANSPARENT_DESCRIPTION_`,props:`class`},{default:d(()=>[o(`div`,fn,[s(l,{class:`a_btn a_btn_transparent_primary`,text:`transparent-primary`,onClick:t[0]||=t=>e.onAlert(`transparent-primary`)}),s(l,{class:`a_btn a_btn_transparent_secondary`,text:`transparent-secondary`,onClick:t[1]||=t=>e.onAlert(`transparent-secondary`)}),s(l,{class:`a_btn a_btn_transparent_tertiary`,text:`transparent-tertiary`,onClick:t[2]||=t=>e.onAlert(`transparent-tertiary`)}),s(l,{class:`a_btn a_btn_transparent_success`,text:`transparent-success`,onClick:t[3]||=t=>e.onAlert(`transparent-success`)}),s(l,{class:`a_btn a_btn_transparent_info`,text:`transparent-info`,onClick:t[4]||=t=>e.onAlert(`transparent-info`)}),s(l,{class:`a_btn a_btn_transparent_warning`,text:`transparent-warning`,onClick:t[5]||=t=>e.onAlert(`transparent-warning`)}),s(l,{class:`a_btn a_btn_transparent_danger`,text:`transparent-danger`,onClick:t[6]||=t=>e.onAlert(`transparent-danger`)}),s(l,{class:`a_btn a_btn_transparent_dark`,text:`transparent-dark`,onClick:t[7]||=t=>e.onAlert(`transparent-dark`)}),s(l,{class:`a_btn a_btn_transparent_light`,text:`transparent-light`,onClick:t[8]||=t=>e.onAlert(`transparent-light`)})])]),_:1},8,[`code-html`,`code-js`])}var mn=m(dn,[[`render`,pn]]);function hn(){return{dataEvents:[{name:`click`,description:`_A_BUTTON_EVENTS_CLICK_DESCRIPTION_`,type:`Function`}]}}function gn(){return{dataExposes:[{name:`buttonRef`,description:`_A_SHOW_MORE_EXPOSES_BUTTON_REF_DESCRIPTION_`,type:`Object`},{name:`containerRef`,description:`_A_SHOW_MORE_EXPOSES_CONTAINER_REF_DESCRIPTION_`,type:`Object`},{name:`isButtonVisible`,description:`_A_SHOW_MORE_EXPOSES_IS_BUTTON_VISIBLE_DESCRIPTION_`,type:`Boolean`},{name:`isOpen`,description:`_A_SHOW_MORE_EXPOSES_IS_OPEN_DESCRIPTION_`,type:`Boolean`},{name:`toggleButton`,description:`_A_SHOW_MORE_EXPOSES_TOGGLE_BUTTON_DESCRIPTION_`,type:`Function`}]}}function _n(){let e=l(()=>h({placeholder:`_A_BUTTON_COMPONENT_NAME_`}));return{pageTitle:l(()=>`AButton${e.value?` (${e.value})`:``}`)}}function vn(){return{dataProps:[{name:`hide-without-translation`,description:`_DOCS_TRANSLATION_HIDE_COMPONENT_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`aria-disabled`,description:`_A_BUTTON_PROPS_ARIA_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`aria-label`,description:`_A_BUTTON_PROPS_ARIA_LABEL_DESCRIPTION_`,type:`String / Number / Object`,default:void 0,required:!1},{name:`attributes`,description:`_A_BUTTON_PROPS_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`class`,description:`_A_BUTTON_PROPS_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`class-default`,description:`_A_BUTTON_PROPS_CLASS_DEFAULT_DESCRIPTION_`,type:`String`,default:`a_element`,required:!1},{name:`class-default-hidden`,description:`_A_BUTTON_PROPS_CLASS_DEFAULT_HIDDEN_DESCRIPTION_`,type:`String`,default:`a_element__hidden`,required:!1},{name:`class-disabled`,description:`_A_BUTTON_PROPS_CLASS_DISABLED_DESCRIPTION_`,type:`String`,default:`disabled`,required:!1},{name:`disabled`,description:`_A_BUTTON_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_BUTTON_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`extraData`,description:`_A_BUTTON_PROPS_EXTRA_DATA_DESCRIPTION_`,type:`Any`,default:void 0,required:!1},{name:`html`,description:`_A_BUTTON_PROPS_HTML_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`html-screen-reader`,description:`_A_BUTTON_PROPS_HTML_SCREEN_READER_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`icon-attributes`,description:`_A_BUTTON_PROPS_ICON_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`icon-class`,description:`_A_BUTTON_PROPS_ICON_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`icon-left`,description:`_A_BUTTON_PROPS_ICON_LEFT_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`icon-right`,description:`_A_BUTTON_PROPS_ICON_RIGHT_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`icon-tag`,description:`_A_BUTTON_PROPS_ICON_TAG_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_BUTTON_PROPS_ID_DESCRIPTION_`,type:`String`,default:`() => uniqueId("a_btn_")`,required:!1},{name:`is-switch`,description:`_A_BUTTON_PROPS_IS_SWITCH_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-title-html`,description:`_A_BUTTON_PROPS_IS_TITLE_HTML_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`loading`,description:`_A_BUTTON_PROPS_LOADING_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`loading-align`,description:`_A_BUTTON_PROPS_LOADING_ALIGN_DESCRIPTION_`,type:`String`,default:`right`,required:!1},{name:`loading-class`,description:`_A_BUTTON_PROPS_LOADING_CLASS_DESCRIPTION_`,type:`String / Object`,default:`a_spinner_small`,required:!1},{name:`model-switch`,description:`_A_BUTTON_PROPS_MODEL_SWITCH_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`prevent-keyboard-repeat`,description:`_A_ELEMENT_PROPS_PREVENT_KEYBOARD_REPEAT_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`prevent`,description:`_A_BUTTON_PROPS_PREVENT_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`safe-html`,description:`_A_BUTTON_PROPS_SAFE_HTML_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`safe-html-screen-reader`,description:`_A_BUTTON_PROPS_SAFE_HTML_SCREEN_READER_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`stop`,description:`_A_BUTTON_PROPS_STOP_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`tabindex`,description:`_A_BUTTON_PROPS_TABINDEX_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`tag`,description:`_A_BUTTON_PROPS_TAG_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text`,description:`_A_BUTTON_PROPS_TEXT_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`text-after`,description:`_A_BUTTON_PROPS_TEXT_AFTER_DESCRIPTION_`,type:`String / Number / Object`,default:void 0,required:!1},{name:`text-aria-hidden`,description:`_A_BUTTON_PROPS_TEXT_ARIA_HIDDEN_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`text-before`,description:`_A_BUTTON_PROPS_TEXT_BEFORE_DESCRIPTION_`,type:`String / Number / Object`,default:void 0,required:!1},{name:`text-class`,description:`_A_BUTTON_PROPS_TEXT_CLASS_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text-screen-reader`,description:`_A_BUTTON_PROPS_TEXT_SCREEN_READER_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`text-tag`,description:`_A_BUTTON_PROPS_TEXT_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1},{name:`title`,description:`_A_BUTTON_PROPS_TITLE_DESCRIPTION_`,type:`String / Number / Object / Array`,default:void 0,required:!1},{name:`title-attributes`,description:`_A_BUTTON_PROPS_TITLE_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`title-placement`,description:`_A_BUTTON_PROPS_TITLE_PLACEMENT_DESCRIPTION_`,type:`String`,default:`top`,required:!1},{name:`title-z-index`,description:`_A_BUTTON_PROPS_TITLE_Z_INDEX_DESCRIPTION_`,type:`String / Number`,default:`auto`,required:!1},{name:`type`,description:`_A_BUTTON_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`button`,required:!1}]}}function yn(){return{dataSlots:[{name:`buttonAppend`,description:`_A_BUTTON_SLOT_BUTTON_APPEND_DESCRIPTION_`},{name:`buttonPrepend`,description:`_A_BUTTON_SLOT_BUTTON_PREPEND_DESCRIPTION_`},{name:`buttonTitle`,description:`_A_BUTTON_SLOT_BUTTON_TITLE_DESCRIPTION_`},{name:`default`,description:`_A_BUTTON_SLOT_DEFAULT_DESCRIPTION_`}]}}var bn={name:`PageButton`,components:{AlohaTranslationVisibilityExample:r,AlohaHighlightjs:e,AlohaPage:t,AlohaTableProps:n,ATranslation:g,PageButtonAriaDisabled:S,PageButtonBasic:O,PageButtonComplex:N,PageButtonDisabled:z,PageButtonGroup:G,PageButtonGroupHorizontalVertical:re,PageButtonGroupSizes:de,PageButtonGroupVertical:ye,PageButtonHtml:Te,PageButtonIcons:je,PageButtonLoading:Le,PageButtonOutline:Ue,PageButtonSafeHtml:Ye,PageButtonSizes:tt,PageButtonSlotAppend:ot,PageButtonSlotDefault:dt,PageButtonSlotPrepend:gt,PageButtonSlotTitle:xt,PageButtonStop:Et,PageButtonSwitch:jt,PageButtonTextAfterBefore:It,PageButtonTextObject:Vt,PageButtonTextTag:Kt,PageButtonTitleArray:Zt,PageButtonTitleHtml:rn,PageButtonTitleHtmlExtra:$,PageButtonTransparent:mn},setup(){let{pageTitle:e}=_n(),{dataProps:t}=vn(),{dataSlots:n}=yn(),{dataEvents:r}=hn(),{dataExposes:i}=gn();return{dataExposes:i,dataEvents:r,dataProps:t,dataSlots:n,pageTitle:e}}};function xn(e,t,n,r,i,a){let o=p(`a-translation`),l=p(`aloha-translation-visibility-example`),u=p(`page-button-basic`),m=p(`page-button-outline`),h=p(`page-button-transparent`),g=p(`page-button-sizes`),_=p(`page-button-group`),v=p(`page-button-group-vertical`),y=p(`page-button-group-horizontal-vertical`),b=p(`page-button-group-sizes`),x=p(`page-button-icons`),S=p(`page-button-disabled`),C=p(`page-button-aria-disabled`),w=p(`page-button-loading`),T=p(`page-button-text-after-before`),E=p(`page-button-text-tag`),D=p(`page-button-safe-html`),O=p(`page-button-html`),k=p(`page-button-text-object`),A=p(`page-button-title-array`),j=p(`page-button-title-html`),M=p(`page-button-title-html-extra`),N=p(`page-button-stop`),P=p(`page-button-slot-default`),F=p(`page-button-slot-prepend`),I=p(`page-button-slot-append`),L=p(`page-button-slot-title`),R=p(`page-button-switch`),z=p(`page-button-complex`),B=p(`aloha-highlightjs`),V=p(`aloha-table-props`),H=p(`aloha-table-css-vars`),U=p(`aloha-page`);return f(),c(U,{"page-title":e.pageTitle},{body:d(()=>[s(o,{tag:`p`,html:`_A_BUTTON_COMPONENT_DESCRIPTION_`}),s(l,{"component-name":`AButton`}),s(u),s(m),s(h),s(g),s(_),s(v),s(y),s(b),s(x),s(S),s(C),s(w),s(T),s(E),s(D),s(O),s(k),s(A),s(j),s(M),s(N),s(P),s(F),s(I),s(L),s(R),s(z),s(V,{data:e.dataProps},{"class-default":d(({row:e})=>[s(B,{code:e.scss},null,8,[`code`])]),_:1},8,[`data`]),s(V,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),s(V,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),s(H,{files:[`utils/button`,`utils/button_close`]})]),_:1},8,[`page-title`])}var Sn=m(bn,[[`render`,xn]]);export{Sn as default};