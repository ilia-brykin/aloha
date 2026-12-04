import{t as e}from"./chunk.AlohaPage.CSukKDLO.js";import{t}from"./chunk.AlohaTableProps.Z771qRzK.js";import{t as n}from"./chunk.AlohaTranslationVisibilityExample.Ch7VcDgz.js";import{Ht as r,Jt as i,Ut as a,Vt as o,Wt as ee,_n as s,mn as c,on as l,un as u}from"./chunk.vendor.DbolJ89Z.js";import{t as d}from"./chunk.AlohaExample.DzqpArTl.js";import{st as f}from"./chunk.ASelect.IIXYAOjn.js";import{t as p}from"./chunk.AButton.Cym-CWGs.js";import{t as m}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as h,t as g}from"./chunk.ATranslation.CNjMTgJ7.js";function _(){return{codeHtml:`<a-button
  class="a_btn a_btn_primary"
  :text="isAlertVisible ? '_A_ALERT_GROUP_ANNOUNCE_BTN_HIDE_' : '_A_ALERT_GROUP_ANNOUNCE_BTN_SHOW_'"
  @click="toggleAlerts"
/>

<!-- default announce="alert": role="alert" aria-atomic="true" -->
<a-alert
  :is-visible="isAlertVisible"
  type="danger"
  text="_A_ALERT_GROUP_ANNOUNCE_TEXT_ALERT_"
/>

<!-- role="status" aria-atomic="true" -->
<a-alert
  :is-visible="isAlertVisible"
  announce="status"
  type="success"
  text="_A_ALERT_GROUP_ANNOUNCE_TEXT_STATUS_"
/>

<!-- no role and no aria-atomic -->
<a-alert
  :is-visible="isAlertVisible"
  announce="none"
  type="info"
  text="_A_ALERT_GROUP_ANNOUNCE_TEXT_NONE_"
/>

<!-- role and aria-atomic win over announce: role="status" aria-atomic="false" -->
<a-alert
  :is-visible="isAlertVisible"
  announce="alert"
  role="status"
  :aria-atomic="false"
  text="..."
/>`}}function v(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AAlert,
  AButton,
} from "aloha-vue";

export default {
  components: {
    AAlert,
    AButton,
  },
  setup() {
    const isAlertVisible = ref(false);

    const toggleAlerts = () => {
      isAlertVisible.value = !isAlertVisible.value;
    };

    return {
      isAlertVisible,
      toggleAlerts,
    };
  },
};`}}var y={name:`PageAlertAnnounce`,components:{AAlert:f,AButton:p,AlohaExample:d},setup(){let{codeHtml:e}=_(),{codeJs:t}=v(),n=s(!1);return{codeHtml:e,codeJs:t,isAlertVisible:n,toggleAlerts:()=>{n.value=!n.value}}}};function b(e,t,n,o,ee,s){let d=u(`a-button`),f=u(`a-alert`),p=u(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_ANNOUNCE_HEADER_`,description:`_A_ALERT_GROUP_ANNOUNCE_DESCRIPTION_`,props:[`announce`,`role`,`aria-atomic`]},{default:c(()=>[r(`div`,null,[i(d,{class:`a_btn a_btn_primary`,text:e.isAlertVisible?`_A_ALERT_GROUP_ANNOUNCE_BTN_HIDE_`:`_A_ALERT_GROUP_ANNOUNCE_BTN_SHOW_`,onClick:e.toggleAlerts},null,8,[`text`,`onClick`])]),i(f,{"is-visible":e.isAlertVisible,type:`danger`,text:`_A_ALERT_GROUP_ANNOUNCE_TEXT_ALERT_`},null,8,[`is-visible`]),i(f,{"is-visible":e.isAlertVisible,announce:`status`,type:`success`,text:`_A_ALERT_GROUP_ANNOUNCE_TEXT_STATUS_`},null,8,[`is-visible`]),i(f,{"is-visible":e.isAlertVisible,announce:`none`,type:`info`,text:`_A_ALERT_GROUP_ANNOUNCE_TEXT_NONE_`},null,8,[`is-visible`])]),_:1},8,[`code-html`,`code-js`])}var x=m(y,[[`render`,b]]);function S(){return{codeHtml:`<a-alert
  html="AAlert"
  :is-visible="true"
></a-alert>`}}function C(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertTypes",
  components: {
    AAlert,
  },
};`}}var w={name:`PageAlertBasic`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=S(),{codeJs:t}=C();return{codeHtml:e,codeJs:t,html:`<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
      pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
      Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
      in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent
      per conubia nostra, per inceptos himenaeos. Duis pharetra luctus lacus ut 
      vestibulum. Maecenas ipsum lacus, lacinia quis posuere ut, pulvinar vitae dolor.
      Integer eu nibh at nisi ullamcorper sagittis id vel leo. Integer feugiat 
      faucibus libero, at maximus nisl suscipit posuere. Morbi nec enim nunc. 
      Phasellus bibendum turpis ut ipsum egestas, sed sollicitudin elit convallis. 
      Cras pharetra mi tristique sapien vestibulum lobortis. Nam eget bibendum metus, 
      non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.</p>`}}};function T(e,t,n,r,o,ee){let s=u(`a-alert`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:`is-visible`},{default:c(()=>[i(s,{html:`AAlert`,"is-visible":!0})]),_:1},8,[`code-html`,`code-js`])}var E=m(w,[[`render`,T]]);function D(){return{codeHtml:`<a-alert 
  text="Aloha"
  :is-visible="true"
  type="success"
  :btn-close-attributes="{ class: 'a_btn_close a_fs_3' }"
  :closable="true"
></a-alert>`}}function O(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertBtnClose",
  components: {
    AAlert,
  },
};`}}var te={name:`PageAlertBtnClose`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=D(),{codeJs:t}=O();return{codeHtml:e,codeJs:t}}};function k(e,t,n,r,o,ee){let s=u(`a-alert`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_BTN_CLOSE_HEADER_`,description:`_A_ALERT_GROUP_BTN_CLOSE_DESCRIPTION_`,props:[`btn-close-attributes`,`closable`]},{default:c(()=>[i(s,{text:`Aloha`,"is-visible":!0,type:`success`,"btn-close-attributes":{class:`a_btn_close a_fs_3`},closable:!0})]),_:1},8,[`code-html`,`code-js`])}var A=m(te,[[`render`,k]]);function j(){return{codeHtml:`<div>
  <a-button
    v-if="!isAlertVisible"
    text="_A_ALERT_GROUP_CLOSABLE_FROM_OUTSIDE_SHOW_ALERT_"
    @click="showAlert"
  >
  </a-button>
</div>
<a-alert 
  html="Alert success"
  :is-visible="isAlertVisible"
  type="success"
  :closable="true"
  @close="hideAlert"
>
</a-alert>`}}function M(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AAlert,
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageAlertClosable",
  components: {
    AAlert,
    AButton,
  },
  setup() {
    const isAlertVisible = ref(true);

    const showAlert = () => {
      isAlertVisible.value = true;
    };

    const hideAlert = () => {
      isAlertVisible.value = false;
    };
    
    return {
      hideAlert,
      isAlertVisible,
      showAlert,
    };
  },
};`}}var N={name:`PageAlertClosable`,components:{AAlert:f,AButton:p,AlohaExample:d},setup(){let{codeHtml:e}=j(),{codeJs:t}=M(),n=s(!0);return{codeHtml:e,codeJs:t,hideAlert:()=>{n.value=!1},isAlertVisible:n,showAlert:()=>{n.value=!0}}}};function P(e,t,n,o,s,d){let f=u(`a-button`),p=u(`a-alert`),m=u(`aloha-example`);return l(),a(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_CLOSABLE_HEADER_`,description:`_A_ALERT_GROUP_CLOSABLE_DESCRIPTION_`,props:`closable`,emits:`close`},{default:c(()=>[r(`div`,null,[e.isAlertVisible?ee(``,!0):(l(),a(f,{key:0,class:`a_btn a_btn_primary`,text:`_A_ALERT_GROUP_CLOSABLE_FROM_OUTSIDE_SHOW_ALERT_`,onClick:e.showAlert},null,8,[`onClick`]))]),i(p,{html:`Alert success`,"is-visible":e.isAlertVisible,type:`success`,closable:!0,onClose:e.hideAlert},null,8,[`is-visible`,`onClose`])]),_:1},8,[`code-html`,`code-js`])}var F=m(N,[[`render`,P]]);function I(){return{codeHtml:`<a-alert 
  html="Alert success"
  :is-visible="true"
  type="success"
  :show-icon="true"
  icon-class="a_width_6 a_height_6"
  alert-class="a_p_5"
  alert-content-class="a_text_center"
>
</a-alert>`}}function L(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertCss",
  components: {
    AAlert,
  },
};`}}var R={name:`PageAlertCss`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=I(),{codeJs:t}=L();return{codeHtml:e,codeJs:t}}};function z(e,t,n,r,o,ee){let s=u(`a-alert`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_CSS_HEADER_`,description:`_A_ALERT_GROUP_CSS_DESCRIPTION_`,props:[`icon-class`,`alert-class`,`alert-content-class`]},{default:c(()=>[i(s,{html:`Alert success`,"is-visible":!0,type:`success`,"show-icon":!0,"icon-class":`a_width_6 a_height_6`,"alert-class":`a_p_5`,"alert-content-class":`a_text_center`})]),_:1},8,[`code-html`,`code-js`])}var B=m(R,[[`render`,z]]);function V(){return{codeHtml:`<div
  class="a_btn_group"
>
  <a-button
    class="a_btn a_btn_outline_primary"
    text="_A_ALERT_GROUP_EXPOSES_BTN_CLOSE_"
    @click="closeAlert"
  ></a-button>
  <a-button
    class="a_btn a_btn_outline_primary"
    text="_A_ALERT_GROUP_EXPOSES_BTN_SHOW_"
    @click="showAlert"
  ></a-button>
</div>
<a-alert 
  ref="alertRef"
  alert-class="a_mt_3"
  html="Alert success"
  :is-visible="true"
  type="success"
  :closable="true"
  :remove-alert-on-close="true"
>
</a-alert>`}}function H(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AAlert,
  AButton,
} from "aloha-vue";
    
export default {
  name: "PageAlertExposes",
  components: {
    AAlert,
    AButton,
  },
  setup() {
    const alertRef = ref(undefined);

    const closeAlert = () => {
      alertRef.value.close();
    };

    const showAlert = () => {
      alertRef.value.isHidden = false;
    };
    
    return {
      closeAlert,
      showAlert,
    };
  },
};`}}var U={name:`PageAlertExposes`,components:{AAlert:f,AButton:p,AlohaExample:d},setup(){let{codeHtml:e}=V(),{codeJs:t}=H(),n=s(void 0);return{alertRef:n,closeAlert:()=>{n.value.close()},codeHtml:e,codeJs:t,showAlert:()=>{n.value.isHidden=!1}}}},W={class:`a_btn_group`};function G(e,t,n,o,ee,s){let d=u(`a-button`),f=u(`a-alert`),p=u(`aloha-example`);return l(),a(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_EXPOSES_HEADER_`,exposes:[`close`,`isHidden`]},{default:c(()=>[r(`div`,W,[i(d,{class:`a_btn a_btn_outline_primary`,text:`_A_ALERT_GROUP_EXPOSES_BTN_CLOSE_`,onClick:e.closeAlert},null,8,[`onClick`]),i(d,{class:`a_btn a_btn_outline_primary`,text:`_A_ALERT_GROUP_EXPOSES_BTN_SHOW_`,onClick:e.showAlert},null,8,[`onClick`])]),i(f,{ref:`alertRef`,"alert-class":`a_mt_3`,html:`Alert success`,"is-visible":!0,type:`success`,closable:!0,"remove-alert-on-close":!0},null,512)]),_:1},8,[`code-html`,`code-js`])}var K=m(U,[[`render`,G]]);function q(){return{codeHtml:`<a-alert 
  :html="html"
  :is-visible="true"
  type="primary"
>
</a-alert>`}}function J(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertHtml",
  components: {
    AAlert,
  },
  setup() {
    const html = \`<p onclick="alert('Aloha')">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
      pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
      Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
      in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent
      per conubia nostra, per inceptos himenaeos. Duis pharetra luctus lacus ut 
      vestibulum. Maecenas ipsum lacus, lacinia quis posuere ut, pulvinar vitae dolor.
      Integer eu nibh at nisi ullamcorper sagittis id vel leo. Integer feugiat 
      faucibus libero, at maximus nisl suscipit posuere. Morbi nec enim nunc. 
      Phasellus bibendum turpis ut ipsum egestas, sed sollicitudin elit convallis. 
      Cras pharetra mi tristique sapien vestibulum lobortis. Nam eget bibendum metus, 
      non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.</p>\`;
      
    return {
      html,
    };  
  },
};`}}var Y={name:`PageAlertHtml`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=q(),{codeJs:t}=J();return{codeHtml:e,codeJs:t,html:`<p onclick="alert('Aloha')">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
      pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
      Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
      in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent
      per conubia nostra, per inceptos himenaeos. Duis pharetra luctus lacus ut 
      vestibulum. Maecenas ipsum lacus, lacinia quis posuere ut, pulvinar vitae dolor.
      Integer eu nibh at nisi ullamcorper sagittis id vel leo. Integer feugiat 
      faucibus libero, at maximus nisl suscipit posuere. Morbi nec enim nunc. 
      Phasellus bibendum turpis ut ipsum egestas, sed sollicitudin elit convallis. 
      Cras pharetra mi tristique sapien vestibulum lobortis. Nam eget bibendum metus, 
      non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.</p>`}}};function X(e,t,n,r,o,ee){let s=u(`a-alert`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_HTML_HEADER_`,description:`_A_ALERT_GROUP_HTML_DESCRIPTION_`,props:`html`},{default:c(()=>[i(s,{html:e.html,"is-visible":!0,type:`primary`},null,8,[`html`])]),_:1},8,[`code-html`,`code-js`])}var Z=m(Y,[[`render`,X]]);function Q(){return{codeHtml:`<a-alert 
  html="Alert success" 
  :is-visible="true" 
  type="success"
  :show-icon="true"
  icon="Boxes"
>
</a-alert>
<a-alert 
  html="Alert info" 
  :is-visible="true" 
  type="info"
  :show-icon="true"
  icon="EyeFill"
>
</a-alert>
<a-alert 
  html="Alert warning" 
  :is-visible="true" 
  type="warning"
  :show-icon="true"
  icon="EyeSlash"
>
</a-alert>
<a-alert 
  html="Alert danger" 
  :is-visible="true" 
  type="danger"
  :show-icon="true"
  icon="House"
>
</a-alert>
<a-alert 
  html="Alert primary" 
  :is-visible="true" 
  type="primary"
  :show-icon="true"
  icon="Bell"
>
</a-alert>`}}function ne(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertIconsCustom",
  components: {
    AAlert,
  },
};`}}var re={name:`PageAlertIconsCustom`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=Q(),{codeJs:t}=ne();return{codeHtml:e,codeJs:t}}};function ie(e,t,n,r,o,ee){let s=u(`a-alert`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_ICONS_CUSTOM_HEADER_`,description:`_A_ALERT_GROUP_ICONS_CUSTOM_DESCRIPTION_`,props:[`icon`,`show-icon`]},{default:c(()=>[i(s,{html:`Alert success`,"is-visible":!0,type:`success`,"show-icon":!0,icon:`Boxes`}),i(s,{html:`Alert info`,"is-visible":!0,type:`info`,"show-icon":!0,icon:`EyeFill`}),i(s,{html:`Alert warning`,"is-visible":!0,type:`warning`,"show-icon":!0,icon:`EyeSlash`}),i(s,{html:`Alert danger`,"is-visible":!0,type:`danger`,"show-icon":!0,icon:`House`}),i(s,{html:`Alert primary`,"is-visible":!0,type:`primary`,"show-icon":!0,icon:`Bell`})]),_:1},8,[`code-html`,`code-js`])}var ae=m(re,[[`render`,ie]]);function oe(){return{codeHtml:`<a-alert 
  html="Alert success" 
  :is-visible="true" 
  type="success"
  :show-icon="true"
>
</a-alert>
<a-alert 
  html="Alert info" 
  :is-visible="true" 
  type="info"
  :show-icon="true"
>
</a-alert>
<a-alert 
  html="Alert warning" 
  :is-visible="true" 
  type="warning"
  :show-icon="true"
>
</a-alert>
<a-alert 
  html="Alert danger" 
  :is-visible="true" 
  type="danger"
  :show-icon="true"
>
</a-alert>`}}function se(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertIconsDefault",
  components: {
    AAlert,
  },
};`}}var ce={name:`PageAlertIconsDefault`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=oe(),{codeJs:t}=se();return{codeHtml:e,codeJs:t}}};function le(e,t,n,r,o,ee){let s=u(`a-alert`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_ICONS_DEFAULT_HEADER_`,description:`_A_ALERT_GROUP_ICONS_DEFAULT_DESCRIPTION_`,props:`show-icon`},{default:c(()=>[i(s,{html:`Alert success`,"is-visible":!0,type:`success`,"show-icon":!0}),i(s,{html:`Alert info`,"is-visible":!0,type:`info`,"show-icon":!0}),i(s,{html:`Alert warning`,"is-visible":!0,type:`warning`,"show-icon":!0}),i(s,{html:`Alert danger`,"is-visible":!0,type:`danger`,"show-icon":!0})]),_:1},8,[`code-html`,`code-js`])}var ue=m(ce,[[`render`,le]]);function de(){return{codeHtml:`<a-alert 
  :closable="true"
  :is-visible="true"
  :remove-alert-on-close="true"
  html="Alert success"
  type="success"
></a-alert>
<a-alert 
  :closable="true"
  :is-visible="true"
  :remove-alert-on-close="true"
  html="Alert info"
  type="info"
></a-alert>
<a-alert 
  :closable="true"
  :is-visible="true"
  :remove-alert-on-close="true"
  html="Alert warning"
  type="warning"
></a-alert>
<a-alert 
  :closable="true"
  :is-visible="true"
  :remove-alert-on-close="true"
  html="Alert danger"
  type="danger"
></a-alert>
<a-alert 
  :closable="true"
  :is-visible="true"
  :remove-alert-on-close="true"
  html="Alert primary"
  type="primary"
></a-alert>
<a-alert 
  :closable="true"
  :is-visible="true"
  :remove-alert-on-close="true"
  html="Alert secondary"
  type="secondary"
></a-alert>
<a-alert 
  :closable="true"
  :is-visible="true"
  :remove-alert-on-close="true"
  html="Alert tertiary"
  type="tertiary"
></a-alert>
<a-alert 
  :closable="true"
  :is-visible="true"
  :remove-alert-on-close="true"
  html="Alert dark"
  type="dark"
></a-alert>
<a-alert 
  :closable="true"
  :is-visible="true"
  :remove-alert-on-close="true"
  html="Alert light"
  type="light"
></a-alert>`}}function fe(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertRemoveOnClose",
  components: {
    AAlert,
  },
};`}}var pe={name:`PageAlertRemoveOnClose`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=de(),{codeJs:t}=fe();return{codeHtml:e,codeJs:t}}};function me(e,t,n,r,o,ee){let s=u(`a-alert`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_CLOSABLE_FROM_OUTSIDE_HEADER_`,description:`_A_ALERT_GROUP_CLOSABLE_FROM_OUTSIDE_DESCRIPTION_`,props:[`closable`,`remove-alert-on-close`]},{default:c(()=>[i(s,{closable:!0,"is-visible":!0,"remove-alert-on-close":!0,html:`Alert success`,type:`success`}),i(s,{closable:!0,"is-visible":!0,"remove-alert-on-close":!0,html:`Alert info`,type:`info`}),i(s,{closable:!0,"is-visible":!0,"remove-alert-on-close":!0,html:`Alert warning`,type:`warning`}),i(s,{closable:!0,"is-visible":!0,"remove-alert-on-close":!0,html:`Alert danger`,type:`danger`}),i(s,{closable:!0,"is-visible":!0,"remove-alert-on-close":!0,html:`Alert primary`,type:`primary`}),i(s,{closable:!0,"is-visible":!0,"remove-alert-on-close":!0,html:`Alert secondary`,type:`secondary`}),i(s,{closable:!0,"is-visible":!0,"remove-alert-on-close":!0,html:`Alert tertiary`,type:`tertiary`}),i(s,{closable:!0,"is-visible":!0,"remove-alert-on-close":!0,html:`Alert dark`,type:`dark`}),i(s,{closable:!0,"is-visible":!0,"remove-alert-on-close":!0,html:`Alert light`,type:`light`})]),_:1},8,[`code-html`,`code-js`])}var he=m(pe,[[`render`,me]]);function ge(){return{codeHtml:`<a-alert 
  :html="html"
  :is-visible="true"
  type="primary"
>
</a-alert>`}}function _e(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertSafeHtml",
  components: {
    AAlert,
  },
  setup() {
    const html = \`<p onclick="alert('Aloha')">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
      pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
      Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
      in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent
      per conubia nostra, per inceptos himenaeos. Duis pharetra luctus lacus ut 
      vestibulum. Maecenas ipsum lacus, lacinia quis posuere ut, pulvinar vitae dolor.
      Integer eu nibh at nisi ullamcorper sagittis id vel leo. Integer feugiat 
      faucibus libero, at maximus nisl suscipit posuere. Morbi nec enim nunc. 
      Phasellus bibendum turpis ut ipsum egestas, sed sollicitudin elit convallis. 
      Cras pharetra mi tristique sapien vestibulum lobortis. Nam eget bibendum metus, 
      non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.</p>\`;
      
    return {
      html,
    };  
  },
};`}}var ve={name:`PageAlertSafeHtml`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=ge(),{codeJs:t}=_e();return{codeHtml:e,codeJs:t,html:`<p onclick="alert('Aloha')">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
      pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
      Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
      in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent
      per conubia nostra, per inceptos himenaeos. Duis pharetra luctus lacus ut 
      vestibulum. Maecenas ipsum lacus, lacinia quis posuere ut, pulvinar vitae dolor.
      Integer eu nibh at nisi ullamcorper sagittis id vel leo. Integer feugiat 
      faucibus libero, at maximus nisl suscipit posuere. Morbi nec enim nunc. 
      Phasellus bibendum turpis ut ipsum egestas, sed sollicitudin elit convallis. 
      Cras pharetra mi tristique sapien vestibulum lobortis. Nam eget bibendum metus, 
      non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.</p>`}}};function ye(e,t,n,r,o,ee){let s=u(`a-alert`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_SAFE_HTML_HEADER_`,description:`_A_ALERT_GROUP_SAFE_HTML_DESCRIPTION_`,props:`safe-html`},{default:c(()=>[i(s,{"safe-html":e.html,"is-visible":!0,type:`primary`},null,8,[`safe-html`])]),_:1},8,[`code-html`,`code-js`])}var be=m(ve,[[`render`,ye]]);function xe(){return{codeHtml:`<a-alert 
  :is-visible="true"
  type="success"
>
  <ul>
    <li>Aloha 1</li>
    <li>Aloha 2</li>
    <li>Aloha 3</li>
    <li>Aloha 4</li>
  </ul>
</a-alert>`}}function Se(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertSlot",
  components: {
    AAlert,
  },
};`}}var Ce={name:`PageAlertSlot`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=xe(),{codeJs:t}=Se();return{codeHtml:e,codeJs:t}}};function we(e,t,n,o,ee,s){let d=u(`a-alert`),f=u(`aloha-example`);return l(),a(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_SLOT_HEADER_`,description:`_A_ALERT_GROUP_SLOT_DESCRIPTION_`,slots:`default`},{default:c(()=>[i(d,{"is-visible":!0,type:`success`},{default:c(()=>[...t[0]||=[r(`ul`,null,[r(`li`,null,`Aloha 1`),r(`li`,null,`Aloha 2`),r(`li`,null,`Aloha 3`),r(`li`,null,`Aloha 4`)],-1)]]),_:1})]),_:1},8,[`code-html`,`code-js`])}var Te=m(Ce,[[`render`,we]]);function Ee(){return{codeHtml:`<a-alert 
  :text="text"
  :is-visible="true"
  type="primary"
>
</a-alert>`}}function De(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertText",
  components: {
    AAlert,
  },
  setup() {
    const text = "Lorem ipsum dolor sit amet";
      
    return {
      text,
    };  
  },
};`}}var Oe={name:`PageAlertText`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=Ee(),{codeJs:t}=De();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet`}}};function ke(e,t,n,r,o,ee){let s=u(`a-alert`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_TEXT_HEADER_`,description:`_A_ALERT_GROUP_TEXT_DESCRIPTION_`,props:`text`},{default:c(()=>[i(s,{text:e.text,"is-visible":!0,type:`primary`},null,8,[`text`])]),_:1},8,[`code-html`,`code-js`])}var Ae=m(Oe,[[`render`,ke]]);function je(){return{codeHtml:`<a-alert 
  html="Alert success" 
  :is-visible="true" 
  type="success"
>
</a-alert>
<a-alert 
  html="Alert info" 
  :is-visible="true" 
  type="info"
>
</a-alert>
<a-alert 
  html="Alert warning" 
  :is-visible="true" 
  type="warning"
>
</a-alert>
<a-alert 
  html="Alert danger" 
  :is-visible="true" 
  type="danger"
>
</a-alert>
<a-alert 
  html="Alert primary" 
  :is-visible="true" 
  type="primary"
>
</a-alert>
<a-alert 
  html="Alert secondary" 
  :is-visible="true" 
  type="secondary"
>
</a-alert>
<a-alert 
  html="Alert tertiary"
  :is-visible="true"
  type="tertiary"
>
</a-alert>
<a-alert 
  html="Alert dark" 
  :is-visible="true" 
  type="dark"
></a-alert>
<a-alert 
  html="Alert light" 
  :is-visible="true" 
  type="light"
></a-alert>`}}function Me(){return{codeJs:`import { 
  AAlert,
} from "aloha-vue";
    
export default {
  name: "PageAlertBasic",
  components: {
    AAlert,
  },
};`}}var Ne={name:`PageAlertTypes`,components:{AAlert:f,AlohaExample:d},setup(){let{codeHtml:e}=je(),{codeJs:t}=Me();return{codeHtml:e,codeJs:t}}};function Pe(e,t,n,r,o,ee){let s=u(`a-alert`),d=u(`aloha-example`);return l(),a(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_ALERT_GROUP_TYPES_HEADER_`,description:`_A_ALERT_GROUP_TYPES_DESCRIPTION_`,props:`type`},{default:c(()=>[i(s,{html:`Alert success`,"is-visible":!0,type:`success`}),i(s,{html:`Alert info`,"is-visible":!0,type:`info`}),i(s,{html:`Alert warning`,"is-visible":!0,type:`warning`}),i(s,{html:`Alert danger`,"is-visible":!0,type:`danger`}),i(s,{html:`Alert primary`,"is-visible":!0,type:`primary`}),i(s,{html:`Alert secondary`,"is-visible":!0,type:`secondary`}),i(s,{html:`Alert tertiary`,"is-visible":!0,type:`tertiary`}),i(s,{html:`Alert dark`,"is-visible":!0,type:`dark`}),i(s,{html:`Alert light`,"is-visible":!0,type:`light`})]),_:1},8,[`code-html`,`code-js`])}var $=m(Ne,[[`render`,Pe]]);function Fe(){return{dataEvents:[{name:`close`,description:`_A_ALERT_EVENTS_CLOSE_DESCRIPTION_`,type:`Function`}]}}function Ie(){return{dataExposes:[{name:`close`,description:`_A_ALERT_EXPOSES_CLOSE_DESCRIPTION_`,type:`Function`},{name:`isHidden`,description:`_A_ALERT_EXPOSES_IS_HIDDEN_DESCRIPTION_`,type:`Boolean`}]}}function Le(){let e=o(()=>h({placeholder:`_A_ALERT_COMPONENT_NAME_`}));return{pageTitle:o(()=>`Alert${e.value?` (${e.value})`:``}`)}}function Re(){return{dataProps:[{name:`hide-without-translation`,description:`_DOCS_TRANSLATION_HIDE_COMPONENT_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`alert-class`,description:`_A_ALERT_PROPS_ALERT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`alert-content-class`,description:`_A_ALERT_PROPS_ALERT_CONTENT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`announce`,description:`_A_ALERT_PROPS_ANNOUNCE_DESCRIPTION_`,type:`String`,default:`alert`,required:!1},{name:`aria-atomic`,description:`_A_ALERT_PROPS_ARIA_ATOMIC_DESCRIPTION_`,type:`Boolean / String`,default:void 0,required:!1},{name:`btn-close-attributes`,description:`_A_ALERT_PROPS_BTN_CLOSE_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`btn-close-icon`,description:`_A_ALERT_PROPS_BTN_CLOSE_ICON_DESCRIPTION_`,type:`String`,default:`XLg`,required:!1},{name:`closable`,description:`_A_ALERT_PROPS_CLOSABLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`html`,description:`_A_ALERT_PROPS_HTML_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon`,description:`_A_ALERT_PROPS_ICON_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`icon-class`,description:`_A_ALERT_PROPS_ICON_CLASS_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`is-visible`,description:`_A_ALERT_PROPS_IS_VISIBLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`removeAlertOnClose`,description:`_A_ALERT_PROPS_REMOVE_ALERT_ON_CLOSE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`role`,description:`_A_ALERT_PROPS_ROLE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`safe-html`,description:`_A_ALERT_PROPS_SAFE_HTML_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`show-icon`,description:`_A_ALERT_PROPS_SHOW_ICON_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`text`,description:`_A_ALERT_PROPS_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`text-close`,description:`_A_ALERT_PROPS_TEXT_CLOSE_DESCRIPTION_`,type:`String`,default:`_A_ALERT_CLOSE_`,required:!1},{name:`type`,description:`_A_ALERT_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`danger`,required:!1}]}}function ze(){return{dataSlots:[{name:`default`,description:`_A_ALERT_SLOTS_DEFAULT_DESCRIPTION_`}]}}var Be={name:`PageAlert`,components:{AlohaTranslationVisibilityExample:n,AlohaPage:e,AlohaTableProps:t,ATranslation:g,PageAlertAnnounce:x,PageAlertBasic:E,PageAlertBtnClose:A,PageAlertClosable:F,PageAlertCss:B,PageAlertExposes:K,PageAlertHtml:Z,PageAlertIconsCustom:ae,PageAlertIconsDefault:ue,PageAlertRemoveOnClose:he,PageAlertSafeHtml:be,PageAlertSlot:Te,PageAlertText:Ae,PageAlertTypes:$},setup(){let{pageTitle:e}=Le(),{dataProps:t}=Re(),{dataSlots:n}=ze(),{dataEvents:r}=Fe(),{dataExposes:i}=Ie();return{dataEvents:r,dataExposes:i,dataProps:t,dataSlots:n,pageTitle:e}}};function Ve(e,t,n,r,o,ee){let s=u(`a-translation`),d=u(`aloha-translation-visibility-example`),f=u(`page-alert-basic`),p=u(`page-alert-types`),m=u(`page-alert-icons-default`),h=u(`page-alert-icons-custom`),g=u(`page-alert-css`),_=u(`page-alert-closable`),v=u(`page-alert-announce`),y=u(`page-alert-remove-on-close`),b=u(`page-alert-text`),x=u(`page-alert-html`),S=u(`page-alert-safe-html`),C=u(`page-alert-btn-close`),w=u(`page-alert-slot`),T=u(`page-alert-exposes`),E=u(`aloha-table-props`),D=u(`aloha-table-css-vars`),O=u(`aloha-page`);return l(),a(O,{"page-title":e.pageTitle},{body:c(()=>[i(s,{tag:`p`,html:`_A_ALERT_COMPONENT_DESCRIPTION_`}),i(d,{"component-name":`AAlert`}),i(f),i(p),i(m),i(h),i(g),i(_),i(v),i(y),i(b),i(x),i(S),i(C),i(w),i(T),i(E,{data:e.dataProps},null,8,[`data`]),i(E,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),i(E,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),i(E,{"table-label":`Exposes`,data:e.dataExposes,columns:[`name`,`type`,`description`]},null,8,[`data`]),i(D,{files:`utils/alert`})]),_:1},8,[`page-title`])}var He=m(Be,[[`render`,Ve]]);export{He as default};