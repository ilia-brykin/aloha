import{t as e}from"./chunk.AlohaPage.C6foIcTe.js";import{t}from"./chunk.AlohaTableProps.Bc1XzSIp.js";import{t as n}from"./chunk.AlohaTableTranslate.DY_aX_us.js";import{t as r}from"./chunk.AlohaExample.CgeyHRVA.js";import{l as i,t as a}from"./chunk.ATranslation.D4jANxcB.js";import{t as o}from"./chunk.AWizard.BN8hR1vP.js";import{Jt as s,Xt as c,Yt as l,Zt as u,_n as d,jn as f,ln as p,pn as m,tn as h,wn as g,xn as _}from"./chunk.vendor.DfDYYihs.js";import{t as v}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{t as y}from"./chunk.ASwitch.CO96VLAB.js";import{t as b}from"./chunk.AButton.D4_DFHdM.js";import{t as x}from"./chunk.AInput.CJTgQqjr.js";import{t as S}from"./chunk.ASelect.h7HzLZhA.js";import{n as C,q as w}from"./chunk.vendor-lodash.6GKqynKW.js";function T(){return{codeHtml:`<a-wizard
  :steps="wizardSteps"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function E(){return{codeJs:`import {
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardBasic",
  components: {
    ATranslation,
    AWizard,
  },
  setup() {
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_WIZARD_STEP_1_",
        title: "_A_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_WIZARD_STEP_2_",
        title: "_A_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_WIZARD_STEP_3_",
        title: "_A_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_WIZARD_STEP_4_",
        title: "_A_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      text,
      wizardSteps,
    };
  },
};`}}var D={name:`PageWizardBasic`,components:{AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=T(),{codeJs:t}=E();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function O(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:`wizard-steps`},{default:_(()=>[h(s,{steps:e.wizardSteps},{step1:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`])]),_:1},8,[`code-html`,`code-js`])}var k=v(D,[[`render`,O]]);function A(){return{codeHtml:`<a-wizard
  :steps="wizardSteps"
  :back-button-attributes="{ stop: true }"
  back-button-class="a_btn a_btn_warning"
  back-button-icon-left="ChevronLeft"
  back-button-icon-right="ChevronLeft"
  back-button-text="_A_WIZARD_PAGE_BACK_BTN_TEXT_"
  back-button-title="_A_WIZARD_PAGE_BACK_BTN_TEXT_"
  :forward-button-attributes="{ stop: true }"
  forward-button-class="a_btn a_btn_primary"
  forward-button-icon-left="ChevronRight"
  forward-button-icon-right="ChevronRight"
  forward-button-text="_A_WIZARD_PAGE_FORWARD_BTN_TEXT_"
  forward-button-title="_A_WIZARD_PAGE_FORWARD_BTN_TEXT_"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function j(){return{codeJs:`import {
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardButtons",
  components: {
    ATranslation,
    AWizard,
  },
  setup() {    
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      text,
      wizardSteps,
    };
  },
};`}}var M={name:`PageWizardButtons`,components:{AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=A(),{codeJs:t}=j();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function N(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_BUTTONS_HEADER_`,description:`_A_WIZARD_GROUP_BUTTONS_DESCRIPTION_`,props:[`back-button-attributes`,`back-button-class`,`back-button-icon-left`,`back-button-icon-right`,`back-button-text`,`back-button-title`,`forward-button-attributes`,`forward-button-class`,`forward-button-icon-left`,`forward-button-icon-right`,`forward-button-text`,`forward-button-title`]},{default:_(()=>[h(s,{steps:e.wizardSteps,"back-button-attributes":{stop:!0},"back-button-class":`a_btn a_btn_warning`,"back-button-icon-left":`ChevronLeft`,"back-button-icon-right":`ChevronLeft`,"back-button-text":`_A_WIZARD_PAGE_BACK_BTN_TEXT_`,"back-button-title":`_A_WIZARD_PAGE_BACK_BTN_TEXT_`,"forward-button-attributes":{stop:!0},"forward-button-class":`a_btn a_btn_primary`,"forward-button-icon-left":`ChevronRight`,"forward-button-icon-right":`ChevronRight`,"forward-button-text":`_A_WIZARD_PAGE_FORWARD_BTN_TEXT_`,"forward-button-title":`_A_WIZARD_PAGE_FORWARD_BTN_TEXT_`},{step1:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`])]),_:1},8,[`code-html`,`code-js`])}var P=v(M,[[`render`,N]]);function F(){return{codeHtml:`<div
  class="a_columns a_columns_count_12"
>
  <div
    class="a_column.a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-switch
      v-model="isBackButtonDisabled"
      label="is-back-button-disabled"
    ></a-switch>
    <a-switch
      v-model="isBackStepButtonDisabled"
      label="is-back-step-button-disabled"
    ></a-switch>
    <a-switch
      v-model="isForwardButtonDisabled"
      label="is-forward-button-disabled"
    ></a-switch>
    <a-switch
      v-model="isForwardStepButtonDisabled"
      label="is-forward-step-button-disabled"
    ></a-switch>
  </div>
</div>
<a-wizard
  :steps="wizardSteps"
  :is-back-button-disabled="isBackButtonDisabled"
  :is-back-step-button-disabled="isBackStepButtonDisabled"
  :is-forward-button-disabled="isForwardButtonDisabled"
  :is-forward-step-button-disabled="isForwardStepButtonDisabled"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function I(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASwitch,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardButtonsDisabled",
  components: {
    ASwitch,
    ATranslation,
    AWizard,
  },
  setup() {
    const isBackButtonDisabled = ref(true);
    const isBackStepButtonDisabled = ref(true);
    const isForwardButtonDisabled = ref(true);
    const isForwardStepButtonDisabled = ref(true);
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      isBackButtonDisabled,
      isBackStepButtonDisabled,
      isForwardButtonDisabled,
      isForwardStepButtonDisabled,
      text,
      wizardSteps,
    };
  },
};`}}var L={name:`PageWizardButtonsDisabled`,components:{AlohaExample:r,ASwitch:y,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=F(),{codeJs:t}=I();return{codeHtml:e,codeJs:t,isBackButtonDisabled:g(!0),isBackStepButtonDisabled:g(!0),isForwardButtonDisabled:g(!0),isForwardStepButtonDisabled:g(!0),text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}},R={class:`a_columns a_columns_count_12`},z={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`};function ee(e,t,n,r,i,a){let o=d(`a-switch`),s=d(`a-translation`),u=d(`a-wizard`),p=d(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_BUTTONS_DISABLED_HEADER_`,description:`_A_WIZARD_GROUP_BUTTONS_DISABLED_DESCRIPTION_`,props:[`is-back-button-disabled`,`is-back-step-button-disabled`,`is-forward-button-disabled`,`is-forward-step-button-disabled`]},{default:_(()=>[l(`div`,R,[l(`div`,z,[h(o,{modelValue:e.isBackButtonDisabled,"onUpdate:modelValue":t[0]||=t=>e.isBackButtonDisabled=t,label:`is-back-button-disabled`},null,8,[`modelValue`]),h(o,{modelValue:e.isBackStepButtonDisabled,"onUpdate:modelValue":t[1]||=t=>e.isBackStepButtonDisabled=t,label:`is-back-step-button-disabled`},null,8,[`modelValue`]),h(o,{modelValue:e.isForwardButtonDisabled,"onUpdate:modelValue":t[2]||=t=>e.isForwardButtonDisabled=t,label:`is-forward-button-disabled`},null,8,[`modelValue`]),h(o,{modelValue:e.isForwardStepButtonDisabled,"onUpdate:modelValue":t[3]||=t=>e.isForwardStepButtonDisabled=t,label:`is-forward-step-button-disabled`},null,8,[`modelValue`])])]),h(u,{steps:e.wizardSteps,"is-back-button-disabled":e.isBackButtonDisabled,"is-back-step-button-disabled":e.isBackStepButtonDisabled,"is-forward-button-disabled":e.isForwardButtonDisabled,"is-forward-step-button-disabled":e.isForwardStepButtonDisabled},{step1:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`is-back-button-disabled`,`is-back-step-button-disabled`,`is-forward-button-disabled`,`is-forward-step-button-disabled`])]),_:1},8,[`code-html`,`code-js`])}var te=v(L,[[`render`,ee]]);function B(){return{codeHtml:`<div
  class="a_columns a_columns_count_12"
>
  <div
    class="a_column.a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-switch
      v-model="isBackButtonHide"
      label="is-back-button-hide"
    ></a-switch>
    <a-switch
      v-model="isBackFirstButtonHide"
      label="is-back-first-button-hide"
    ></a-switch>
    <a-switch
      v-model="isForwardButtonHide"
      label="is-forward-button-hide"
    ></a-switch>
    <a-switch
      v-model="isForwardLastButtonHide"
      label="is-forward-last-button-hide"
    ></a-switch>
  </div>
</div>
<a-wizard
  :steps="wizardSteps"
  :is-back-button-hide="isBackButtonHide"
  :is-back-first-button-hide="isBackFirstButtonHide"
  :is-forward-button-hide="isForwardButtonHide"
  :is-forward-last-button-hide="isForwardLastButtonHide"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function V(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardButtonsHide",
  components: {
    ASwitch,
    ATranslation,
    AWizard,
  },
  setup() {
    const isBackButtonHide = ref(true);
    const isBackFirstButtonHide = ref(true);
    const isForwardButtonHide = ref(false);
    const isForwardLastButtonHide = ref(true);
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      isBackButtonHide,
      isBackFirstButtonHide,
      isForwardButtonHide,
      isForwardLastButtonHide,
      text,
      wizardSteps,
    };
  },
};`}}var H={name:`PageWizardButtonsHide`,components:{AlohaExample:r,ASwitch:y,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=B(),{codeJs:t}=V();return{codeHtml:e,codeJs:t,isBackButtonHide:g(!0),isBackFirstButtonHide:g(!0),isForwardButtonHide:g(!1),isForwardLastButtonHide:g(!0),text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}},U={class:`a_columns a_columns_count_12`},W={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`};function G(e,t,n,r,i,a){let o=d(`a-switch`),s=d(`a-translation`),u=d(`a-wizard`),p=d(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_BUTTONS_HIDE_HEADER_`,description:`_A_WIZARD_GROUP_BUTTONS_HIDE_DESCRIPTION_`,props:[`is-back-button-hide`,`is-back-first-button-hide`,`is-forward-button-hide`,`is-forward-last-button-hide`]},{default:_(()=>[l(`div`,U,[l(`div`,W,[h(o,{modelValue:e.isBackButtonHide,"onUpdate:modelValue":t[0]||=t=>e.isBackButtonHide=t,label:`is-back-button-hide`},null,8,[`modelValue`]),h(o,{modelValue:e.isBackFirstButtonHide,"onUpdate:modelValue":t[1]||=t=>e.isBackFirstButtonHide=t,label:`is-back-first-button-hide`},null,8,[`modelValue`]),h(o,{modelValue:e.isForwardButtonHide,"onUpdate:modelValue":t[2]||=t=>e.isForwardButtonHide=t,label:`is-forward-button-hide`},null,8,[`modelValue`]),h(o,{modelValue:e.isForwardLastButtonHide,"onUpdate:modelValue":t[3]||=t=>e.isForwardLastButtonHide=t,label:`is-forward-last-button-hide`},null,8,[`modelValue`])])]),h(u,{steps:e.wizardSteps,"is-back-button-hide":e.isBackButtonHide,"is-back-first-button-hide":e.isBackFirstButtonHide,"is-forward-button-hide":e.isForwardButtonHide,"is-forward-last-button-hide":e.isForwardLastButtonHide},{step1:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`is-back-button-hide`,`is-back-first-button-hide`,`is-forward-button-hide`,`is-forward-last-button-hide`])]),_:1},8,[`code-html`,`code-js`])}var K=v(H,[[`render`,G]]);function q(){return{codeHtml:`<div 
  class="a_columns a_columns_count_12"
>
  <div 
    class="a_column a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-switch 
      v-model="isStepsJustified" 
      label="is-steps-justified"
    ></a-switch>
    <a-select 
      v-model="modelType" 
      class="a_mt_4" 
      label="_A_WIZARD_LABEL_TYPE_" 
      key-id="value" 
      key-label="label" 
      :data="types" 
      :deselectable="false" 
      :translate-data="true"
    ></a-select>
    <div 
      class="a_d_flex a_mt_4"
    >
      <a-input 
        v-model="modelStepName" 
        label="_A_WIZARD_STEP_NAME_" 
        :required="true"
      ></a-input>
      <a-button 
        class="a_btn a_btn_primary a_ml_2" 
        :disabled="!modelStepName" 
        text="_A_WIZARD_BTN_ADD_STEP_" 
        @click="addStep"
      ></a-button>
    </div>
    <div 
      class="a_d_flex a_mt_4"
    >
      <a-select 
        v-model="modelStepId" 
        label="_A_WIZARD_LABEL_STEPS_" 
        key-id="id" 
        key-label="label" 
        :data="wizardSteps" 
        :search="true"
      ></a-select>
      <a-button 
        class="a_btn a_btn_primary a_ml_2" 
        :disabled="!modelStepId || wizardSteps.length < 2" 
        text="_A_WIZARD_BTN_DELETE_STEP_" 
        @click="deleteStep"
      ></a-button>
    </div>
  </div>
</div>
<a-wizard
  key-id="id"
  :is-steps-justified="isStepsJustified"
  :steps="wizardSteps"
  :type="modelType"
>
  <template
    v-slot:step="{ step }"
  >
    <h2>{{ step.label }}</h2>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function J(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
  AInput,
  ASelect,
  ASwitch,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardDemo",
  components: {
    AButton,
    AInput,
    ASelect,
    ASwitch,
    AWizard,
  },
  setup() {
    const modelType = ref("line");
    const modelStepName = ref("");
    const modelStepId = ref(undefined);
    const isStepsJustified = ref(true);
    const types = [
      {
        label: "_A_WIZARD_TYPE_BASIC_",
        value: "basic",
      },
      {
        label: "_A_WIZARD_TYPE_ARROWS_",
        value: "arrows",
      },
      {
        label: "_A_WIZARD_TYPE_LINE_",
        value: "line",
      },
      {
        label: "_A_WIZARD_TYPE_ROUND_",
        value: "round",
      },
    ];
    const wizardSteps = ref([
      {
        id: "1",
        slot: "step",
        label: "Lorem",
      },
      {
        id: "2",
        slot: "step",
        label: "ipsum",
      },
      {
        id: "3",
        slot: "step",
        label: "dolor",
      },
      {
        id: "4",
        slot: "step",
        label: "sit",
      },
      {
        id: "5",
        slot: "step",
        label: "amet",
      },
      {
        id: "6",
        slot: "step",
        label: "consectetur",
      },
      {
        id: "7",
        slot: "step",
        label: "adipiscing",
      },
      {
        id: "8",
        slot: "step",
        label: "elit",
      },
      {
        id: "9",
        slot: "step",
        label: "Quisque",
      },
      {
        id: "10",
        slot: "step",
        label: "nisl",
      },
    ]);
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    const addStep = () => {
      wizardSteps.value.push({
        id: uniqueId("wizard_demo_"),
        slot: "step",
        label: modelStepName.value,
      });
    };

    const deleteStep = () => {
      const STEP_INDEX = findIndex(wizardSteps.value, ["id", modelStepId.value]);
      wizardSteps.value.splice(STEP_INDEX, 1);
      modelStepId.value = undefined;
    };

    return {
      addStep,
      deleteStep,
      isStepsJustified,
      modelStepId,
      modelStepName,
      modelType,
      text,
      types,
      wizardSteps,
    };
  },
};`}}var Y={name:`PageWizardDemo`,components:{AButton:b,AInput:x,AlohaExample:r,ASelect:S,ASwitch:y,AWizard:o},setup(){let{codeHtml:e}=q(),{codeJs:t}=J(),n=g(`line`),r=g(``),i=g(void 0),a=g(!0),o=[{label:`_A_WIZARD_TYPE_BASIC_`,value:`basic`},{label:`_A_WIZARD_TYPE_ARROWS_`,value:`arrows`},{label:`_A_WIZARD_TYPE_LINE_`,value:`line`},{label:`_A_WIZARD_TYPE_ROUND_`,value:`round`}],s=g([{id:`1`,slot:`step`,label:`Lorem`},{id:`2`,slot:`step`,label:`ipsum`},{id:`3`,slot:`step`,label:`dolor`},{id:`4`,slot:`step`,label:`sit`},{id:`5`,slot:`step`,label:`amet`},{id:`6`,slot:`step`,label:`consectetur`},{id:`7`,slot:`step`,label:`adipiscing`},{id:`8`,slot:`step`,label:`elit`},{id:`9`,slot:`step`,label:`Quisque`},{id:`10`,slot:`step`,label:`nisl`}]);return{addStep:()=>{s.value.push({id:C(`wizard_demo_`),slot:`step`,label:r.value})},codeHtml:e,codeJs:t,deleteStep:()=>{let e=w(s.value,[`id`,i.value]);s.value.splice(e,1),i.value=void 0},isStepsJustified:a,modelStepId:i,modelStepName:r,modelType:n,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,types:o,wizardSteps:s}}},X={class:`a_columns a_columns_count_12`},Z={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`},Q={class:`a_d_flex a_mt_4`},ne={class:`a_d_flex a_mt_4`};function re(e,t,n,r,i,a){let o=d(`a-switch`),s=d(`a-select`),u=d(`a-input`),p=d(`a-button`),g=d(`a-wizard`),v=d(`aloha-example`);return m(),c(v,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_DEMO_HEADER_`,description:`_A_WIZARD_GROUP_DEMO_DESCRIPTION_`,props:[`steps`,`type`]},{default:_(()=>[l(`div`,X,[l(`div`,Z,[h(o,{modelValue:e.isStepsJustified,"onUpdate:modelValue":t[0]||=t=>e.isStepsJustified=t,label:`is-steps-justified`},null,8,[`modelValue`]),h(s,{class:`a_mt_4`,modelValue:e.modelType,"onUpdate:modelValue":t[1]||=t=>e.modelType=t,label:`_A_WIZARD_LABEL_TYPE_`,"key-id":`value`,"key-label":`label`,data:e.types,deselectable:!1,"translate-data":!0},null,8,[`modelValue`,`data`]),l(`div`,Q,[h(u,{modelValue:e.modelStepName,"onUpdate:modelValue":t[2]||=t=>e.modelStepName=t,label:`_A_WIZARD_STEP_NAME_`,required:!0},null,8,[`modelValue`]),h(p,{class:`a_btn a_btn_primary a_ml_2`,disabled:!e.modelStepName,text:`_A_WIZARD_BTN_ADD_STEP_`,onClick:e.addStep},null,8,[`disabled`,`onClick`])]),l(`div`,ne,[h(s,{modelValue:e.modelStepId,"onUpdate:modelValue":t[3]||=t=>e.modelStepId=t,label:`_A_WIZARD_LABEL_STEPS_`,"key-id":`id`,"key-label":`label`,data:e.wizardSteps,search:!0},null,8,[`modelValue`,`data`]),h(p,{class:`a_btn a_btn_primary a_ml_2`,disabled:!e.modelStepId||e.wizardSteps.length<2,text:`_A_WIZARD_BTN_DELETE_STEP_`,onClick:e.deleteStep},null,8,[`disabled`,`onClick`])])])]),h(g,{"key-id":`id`,"is-steps-justified":e.isStepsJustified,steps:e.wizardSteps,type:e.modelType},{step:_(({step:t})=>[l(`h2`,null,f(t.label),1),l(`p`,null,f(e.text),1)]),_:1},8,[`is-steps-justified`,`steps`,`type`])]),_:1},8,[`code-html`,`code-js`])}var ie=v(Y,[[`render`,re]]);function ae(){return{codeHtml:`<div
  class="a_columns a_columns_count_12"
>
  <div
    class="a_column.a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-switch
      v-model="hasFocusJump"
      label="has-focus-jump"
    ></a-switch>
  </div>
</div>
<a-wizard
  :steps="wizardSteps"
  :has-focus-jump="hasFocusJump"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function oe(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardHasFocusJump",
  components: {
    ASwitch,
    ATranslation,
    AWizard,
  },
  setup() {
    const hasFocusJump = ref(false);
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      hasFocusJump,
      text,
      wizardSteps,
    };
  },
};`}}var se={name:`PageWizardHasFocusJump`,components:{AlohaExample:r,ASwitch:y,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=ae(),{codeJs:t}=oe();return{codeHtml:e,codeJs:t,hasFocusJump:g(!1),text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}},ce={class:`a_columns a_columns_count_12`},le={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`};function ue(e,t,n,r,i,a){let o=d(`a-switch`),s=d(`a-translation`),u=d(`a-wizard`),p=d(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_HAS_FOCUS_JUMP_HEADER_`,description:`_A_WIZARD_GROUP_HAS_FOCUS_JUMP_DESCRIPTION_`,props:[`has-focus-jump`]},{default:_(()=>[l(`div`,ce,[l(`div`,le,[h(o,{modelValue:e.hasFocusJump,"onUpdate:modelValue":t[0]||=t=>e.hasFocusJump=t,label:`has-focus-jump`},null,8,[`modelValue`])])]),h(u,{steps:e.wizardSteps,"has-focus-jump":e.hasFocusJump},{step1:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`has-focus-jump`])]),_:1},8,[`code-html`,`code-js`])}var de=v(se,[[`render`,ue]]);function fe(){return{codeHtml:`<h3 class="a_my_3">type="basic"</h3>
<a-wizard
  :steps="wizardSteps"
  type="basic"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>

<h3 class="a_my_3">type="line"</h3>
<a-wizard
  :steps="wizardSteps"
  type="line"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>

<h3 class="a_my_3">type="round"</h3>
<a-wizard
  :steps="wizardSteps"
  type="round"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>

<h3 class="a_my_3">type="arrows"</h3>
<a-wizard
  :steps="wizardSteps"
  type="arrows"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function pe(){return{codeJs:`import {
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardIcon",
  components: {
    ATranslation,
    AWizard,
  },
  setup() {
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_WIZARD_STEP_1_",
        title: "_A_WIZARD_STEP_1_",
        icon: "Gear",
      },
      {
        slot: "step2",
        label: "_A_WIZARD_STEP_2_",
        title: "_A_WIZARD_STEP_2_",
        icon: "Boxes",
      },
      {
        slot: "step3",
        label: "_A_WIZARD_STEP_3_",
        title: "_A_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_WIZARD_STEP_4_",
        title: "_A_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      text,
      wizardSteps,
    };
  },
};`}}var me={name:`PageWizardIcon`,components:{AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=fe(),{codeJs:t}=pe();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`,icon:`Gear`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`,icon:`Boxes`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function he(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_ICON_HEADER_`,description:`_A_WIZARD_GROUP_ICON_DESCRIPTION_`,props:`steps.icon`},{default:_(()=>[t[0]||=l(`h3`,{class:`a_my_3`},`type="basic"`,-1),h(s,{steps:e.wizardSteps,type:`basic`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`]),t[1]||=l(`h3`,{class:`a_my_3`},`type="line"`,-1),h(s,{steps:e.wizardSteps,type:`line`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`]),t[2]||=l(`h3`,{class:`a_my_3`},`type="round"`,-1),h(s,{steps:e.wizardSteps,type:`round`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`]),t[3]||=l(`h3`,{class:`a_my_3`},`type="arrows"`,-1),h(s,{steps:e.wizardSteps,type:`arrows`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`])]),_:1},8,[`code-html`,`code-js`])}var ge=v(me,[[`render`,he]]);function _e(){return{codeHtml:`<div
  class="a_columns a_columns_count_12"
>
  <div
    class="a_column.a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-switch
      v-model="isButtonsLoading"
      label="is-buttons-loading"
    ></a-switch>
  </div>
</div>
<a-wizard
  :steps="wizardSteps"
  :is-buttons-loading="isButtonsLoading"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function ve(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASwitch,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardIsButtonsLoading",
  components: {
    ASwitch,
    ATranslation,
    AWizard,
  },
  setup() {
    const isButtonsLoading = ref(false);
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      isButtonsLoading,
      text,
      wizardSteps,
    };
  },
};`}}var ye={name:`PageWizardIsButtonsLoading`,components:{AlohaExample:r,ASwitch:y,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=_e(),{codeJs:t}=ve();return{codeHtml:e,codeJs:t,isButtonsLoading:g(!1),text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}},be={class:`a_columns a_columns_count_12`},xe={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`};function Se(e,t,n,r,i,a){let o=d(`a-switch`),s=d(`a-translation`),u=d(`a-wizard`),p=d(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_IS_BUTTONS_LOADING_HEADER_`,description:`_A_WIZARD_GROUP_IS_BUTTONS_LOADING_DESCRIPTION_`,props:[`is-buttons-loading`]},{default:_(()=>[l(`div`,be,[l(`div`,xe,[h(o,{modelValue:e.isButtonsLoading,"onUpdate:modelValue":t[0]||=t=>e.isButtonsLoading=t,label:`is-buttons-loading`},null,8,[`modelValue`])])]),h(u,{steps:e.wizardSteps,"is-buttons-loading":e.isButtonsLoading},{step1:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`is-buttons-loading`])]),_:1},8,[`code-html`,`code-js`])}var Ce=v(ye,[[`render`,Se]]);function we(){return{codeHtml:`<a-wizard
  :steps="wizardSteps"
  :is-control-outside="true"
  :step-active="stepActive"
  :steps-visited="stepsVisited"
  @go-step-back="goStepBack"
  @go-step-forward="goStepForward"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function Te(){return{codeJs:`import {
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardIsControlOutside",
  components: {
    ATranslation,
    AWizard,
  },
  setup() {    
    const stepActive = ref(0);
    const stepsVisited = ref({
      0: true,
    });
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_WIZARD_STEP_1_",
        title: "_A_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_WIZARD_STEP_2_",
        title: "_A_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_WIZARD_STEP_3_",
        title: "_A_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_WIZARD_STEP_4_",
        title: "_A_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    const goStepBack = ({ targetStepIndex, currentStepIndex, step }) => {
      console.log("currentStepIndex", currentStepIndex);
      console.log("step", step);
      stepActive.value = targetStepIndex;
      stepsVisited.value[targetStepIndex] = true;
    };

    const goStepForward = ({ targetStepIndex, currentStepIndex, step }) => {
      console.log("currentStepIndex", currentStepIndex);
      console.log("step", step);
      stepActive.value = targetStepIndex;
      stepsVisited.value[targetStepIndex] = true;
    };

    return {
      goStepBack,
      goStepForward,
      stepActive,
      stepsVisited,
      text,
      wizardSteps,
    };
  },
};`}}var Ee={name:`PageWizardIsControlOutside`,components:{AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=we(),{codeJs:t}=Te(),n=g(0),r=g({0:!0});return{codeHtml:e,codeJs:t,goStepBack:({targetStepIndex:e,currentStepIndex:t,step:i})=>{console.log(`currentStepIndex`,t),console.log(`step`,i),n.value=e,r.value[e]=!0},goStepForward:({targetStepIndex:e,currentStepIndex:t,step:i})=>{console.log(`currentStepIndex`,t),console.log(`step`,i),n.value=e,r.value[e]=!0},stepActive:n,stepsVisited:r,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function De(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_IS_CONTROL_OUTSIDE_HEADER_`,description:`_A_WIZARD_GROUP_IS_CONTROL_OUTSIDE_DESCRIPTION_`,props:[`is-control-outside`,`step-active`,`steps-visited`],emits:[`go-step-back`,`go-step-forward`]},{default:_(()=>[h(s,{steps:e.wizardSteps,"is-control-outside":!0,"step-active":e.stepActive,"steps-visited":e.stepsVisited,onGoStepBack:e.goStepBack,onGoStepForward:e.goStepForward},{step1:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`step-active`,`steps-visited`,`onGoStepBack`,`onGoStepForward`])]),_:1},8,[`code-html`,`code-js`])}var Oe=v(Ee,[[`render`,De]]);function ke(){return{codeHtml:`<div
  class="a_columns a_columns_count_12"
>
  <div
    class="a_column.a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-switch
      v-model="isStepNumberVisible"
      label="is-step-number-visible"
    ></a-switch>
  </div>
</div>
<a-wizard
  :steps="wizardSteps"
  :is-step-number-visible="isStepNumberVisible"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function Ae(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASwitch,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardIsStepNumberVisible",
  components: {
    ASwitch,
    ATranslation,
    AWizard,
  },
  setup() {
    const isStepNumberVisible = ref(false);
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      isStepNumberVisible,
      text,
      wizardSteps,
    };
  },
};`}}var je={name:`PageWizardIsStepNumberVisible`,components:{AlohaExample:r,ASwitch:y,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=ke(),{codeJs:t}=Ae();return{codeHtml:e,codeJs:t,isStepNumberVisible:g(!1),text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}},Me={class:`a_columns a_columns_count_12`},Ne={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`};function Pe(e,t,n,r,i,a){let o=d(`a-switch`),s=d(`a-translation`),u=d(`a-wizard`),p=d(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_IS_STEP_NUMBER_VISIBLE_HEADER_`,description:`_A_WIZARD_GROUP_IS_STEP_NUMBER_VISIBLE_DESCRIPTION_`,props:[`is-step-number-visible`]},{default:_(()=>[l(`div`,Me,[l(`div`,Ne,[h(o,{modelValue:e.isStepNumberVisible,"onUpdate:modelValue":t[0]||=t=>e.isStepNumberVisible=t,label:`is-step-number-visible`},null,8,[`modelValue`])])]),h(u,{steps:e.wizardSteps,"is-step-number-visible":e.isStepNumberVisible},{step1:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`is-step-number-visible`])]),_:1},8,[`code-html`,`code-js`])}var Fe=v(je,[[`render`,Pe]]);function Ie(){return{codeHtml:`<div
  class="a_columns a_columns_count_12"
>
  <div
    class="a_column.a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-switch
      v-model="isStepsJustified"
      label="is-steps-justified"
    ></a-switch>
  </div>
</div>
<a-wizard
  :steps="wizardSteps"
  :is-steps-justified="isStepsJustified"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function Le(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASwitch,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardIsStepsJustified",
  components: {
    ASwitch,
    ATranslation,
    AWizard,
  },
  setup() {
    const isStepsJustified = ref(false);
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      isStepsJustified,
      text,
      wizardSteps,
    };
  },
};`}}var Re={name:`PageWizardIsStepsJustified`,components:{AlohaExample:r,ASwitch:y,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=Ie(),{codeJs:t}=Le();return{codeHtml:e,codeJs:t,isStepsJustified:g(!1),text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}},ze={class:`a_columns a_columns_count_12`},Be={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`};function Ve(e,t,n,r,i,a){let o=d(`a-switch`),s=d(`a-translation`),u=d(`a-wizard`),p=d(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_IS_STEPS_JUSTIFIED_HEADER_`,description:`_A_WIZARD_GROUP_IS_STEPS_JUSTIFIED_DESCRIPTION_`,props:[`is-steps-justified`]},{default:_(()=>[l(`div`,ze,[l(`div`,Be,[h(o,{modelValue:e.isStepsJustified,"onUpdate:modelValue":t[0]||=t=>e.isStepsJustified=t,label:`is-steps-justified`},null,8,[`modelValue`])])]),h(u,{steps:e.wizardSteps,"is-steps-justified":e.isStepsJustified},{step1:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`is-steps-justified`])]),_:1},8,[`code-html`,`code-js`])}var He=v(Re,[[`render`,Ve]]);function Ue(){return{codeHtml:`<div
  class="a_columns a_columns_count_12"
>
  <div
    class="a_column.a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-switch
      v-model="isToolbarBottom"
      label="is-toolbar-bottom"
    ></a-switch>
    <a-switch
      v-model="isToolbarTop"
      label="is-toolbar-top"
    ></a-switch>
  </div>
</div>
<a-wizard
  :steps="wizardSteps"
  :is-toolbar-bottom="isToolbarBottom"
  :is-toolbar-top="isToolbarTop"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function We(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASwitch,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardIsToolbar",
  components: {
    ASwitch,
    ATranslation,
    AWizard,
  },
  setup() {
    const isToolbarBottom = ref(true);
    const isToolbarTop = ref(true);
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      isToolbarBottom,
      isToolbarTop,
      text,
      wizardSteps,
    };
  },
};`}}var Ge={name:`PageWizardIsToolbar`,components:{AlohaExample:r,ASwitch:y,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=Ue(),{codeJs:t}=We();return{codeHtml:e,codeJs:t,isToolbarBottom:g(!0),isToolbarTop:g(!0),text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}},Ke={class:`a_columns a_columns_count_12`},qe={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`};function Je(e,t,n,r,i,a){let o=d(`a-switch`),s=d(`a-translation`),u=d(`a-wizard`),p=d(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_IS_TOOLBAR_HEADER_`,description:`_A_WIZARD_GROUP_IS_TOOLBAR_DESCRIPTION_`,props:[`is-toolbar-bottom`,`is-toolbar-top`]},{default:_(()=>[l(`div`,Ke,[l(`div`,qe,[h(o,{modelValue:e.isToolbarBottom,"onUpdate:modelValue":t[0]||=t=>e.isToolbarBottom=t,label:`is-toolbar-bottom`},null,8,[`modelValue`]),h(o,{modelValue:e.isToolbarTop,"onUpdate:modelValue":t[1]||=t=>e.isToolbarTop=t,label:`is-toolbar-top`},null,8,[`modelValue`])])]),h(u,{steps:e.wizardSteps,"is-toolbar-bottom":e.isToolbarBottom,"is-toolbar-top":e.isToolbarTop},{step1:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`is-toolbar-bottom`,`is-toolbar-top`])]),_:1},8,[`code-html`,`code-js`])}var Ye=v(Ge,[[`render`,Je]]);function Xe(){return{codeHtml:`<a-wizard
  :steps="wizardSteps"
  key-id="id"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function Ze(){return{codeJs:`import {
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardKeyId",
  components: {
    ATranslation,
    AWizard,
  },
  setup() {    
    const wizardSteps = [
      {
        id: "0",
        slot: "step1",
        label: "_A_WIZARD_STEP_1_",
        title: "_A_WIZARD_STEP_1_",
      },
      {
        id: "1",
        slot: "step2",
        label: "_A_WIZARD_STEP_2_",
        title: "_A_WIZARD_STEP_2_",
      },
      {
        id: "2",
        slot: "step3",
        label: "_A_WIZARD_STEP_3_",
        title: "_A_WIZARD_STEP_3_",
      },
      {
        id: "3",
        slot: "step4",
        label: "_A_WIZARD_STEP_4_",
        title: "_A_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      text,
      wizardSteps,
    };
  },
};`}}var Qe={name:`PageWizardKeyId`,components:{AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=Xe(),{codeJs:t}=Ze();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{id:`0`,slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{id:`1`,slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{id:`2`,slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{id:`3`,slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function $e(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_KEY_ID_HEADER_`,description:`_A_WIZARD_GROUP_KEY_ID_DESCRIPTION_`,props:[`key-id`]},{default:_(()=>[h(s,{steps:e.wizardSteps,"key-id":`id`},{step1:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`])]),_:1},8,[`code-html`,`code-js`])}var et=v(Qe,[[`render`,$e]]);function tt(){return{codeHtml:`<div
  class="a_columns a_columns_count_12"
>
  <div
    class="a_column.a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-switch
      v-model="showOnlyActiveStepMobile"
        label="show-only-active-step-mobile"
    ></a-switch>
    <a-select
      v-model="modelType"
      class="a_mt_4"
      label="_A_WIZARD_LABEL_TYPE_"
      key-id="value"
      key-label="label"
      :data="types"
      :deselectable="false"
      :translate-data="true"
    ></a-select>
  </div>
</div>
<a-wizard
  :steps="wizardSteps"
  :is-mobile="true"
  :show-only-active-step-mobile="showOnlyActiveStepMobile"
  :type="modelType"
>
  <template
    v-slot:step="{ step }"
  >
    <h2>{{ step.label }}</h2>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function nt(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASwitch,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardShowOnlyActiveStepMobile",
  components: {
    ASwitch,
    ATranslation,
    AWizard,
  },
  setup() {
    const showOnlyActiveStepMobile = ref(true);
    const modelType = ref("line");
    const types = [
      {
        label: "_A_WIZARD_TYPE_BASIC_",
        value: "basic",
      },
      {
        label: "_A_WIZARD_TYPE_ARROWS_",
        value: "arrows",
      },
      {
        label: "_A_WIZARD_TYPE_LINE_",
        value: "line",
      },
      {
        label: "_A_WIZARD_TYPE_ROUND_",
        value: "round",
      },
    ];
    const wizardSteps = [
      {
        id: "1",
        slot: "step",
        label: "Lorem",
      },
      {
        id: "2",
        slot: "step",
        label: "ipsum",
      },
      {
        id: "3",
        slot: "step",
        label: "dolor",
      },
      {
        id: "4",
        slot: "step",
        label: "sit",
      },
      {
        id: "5",
        slot: "step",
        label: "amet",
      },
      {
        id: "6",
        slot: "step",
        label: "consectetur",
      },
      {
        id: "7",
        slot: "step",
        label: "adipiscing",
      },
      {
        id: "8",
        slot: "step",
        label: "elit",
      },
      {
        id: "9",
        slot: "step",
        label: "Quisque",
      },
      {
        id: "10",
        slot: "step",
        label: "nisl",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      modelType,
      showOnlyActiveStepMobile,
      text,
      types,
      wizardSteps,
    };
  },
};`}}var rt={name:`PageWizardShowOnlyActiveStepMobile`,components:{AlohaExample:r,ASelect:S,ASwitch:y,AWizard:o},setup(){let{codeHtml:e}=tt(),{codeJs:t}=nt(),n=g(!0);return{codeHtml:e,codeJs:t,modelType:g(`line`),showOnlyActiveStepMobile:n,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,types:[{label:`_A_WIZARD_TYPE_BASIC_`,value:`basic`},{label:`_A_WIZARD_TYPE_ARROWS_`,value:`arrows`},{label:`_A_WIZARD_TYPE_LINE_`,value:`line`},{label:`_A_WIZARD_TYPE_ROUND_`,value:`round`}],wizardSteps:[{id:`1`,slot:`step`,label:`Lorem`},{id:`2`,slot:`step`,label:`ipsum`},{id:`3`,slot:`step`,label:`dolor`},{id:`4`,slot:`step`,label:`sit`},{id:`5`,slot:`step`,label:`amet`},{id:`6`,slot:`step`,label:`consectetur`},{id:`7`,slot:`step`,label:`adipiscing`},{id:`8`,slot:`step`,label:`elit`},{id:`9`,slot:`step`,label:`Quisque`},{id:`10`,slot:`step`,label:`nisl`}]}}},it={class:`a_columns a_columns_count_12`},at={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`};function ot(e,t,n,r,i,a){let o=d(`a-switch`),s=d(`a-select`),u=d(`a-wizard`),p=d(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_SHOW_ONLY_ACTIVE_STEP_MOBILE_HEADER_`,description:`_A_WIZARD_GROUP_SHOW_ONLY_ACTIVE_STEP_MOBILE_DESCRIPTION_`,props:[`show-only-active-step-mobile`,`is-mobile`]},{default:_(()=>[l(`div`,it,[l(`div`,at,[h(o,{modelValue:e.showOnlyActiveStepMobile,"onUpdate:modelValue":t[0]||=t=>e.showOnlyActiveStepMobile=t,label:`show-only-active-step-mobile`},null,8,[`modelValue`]),h(s,{class:`a_mt_4`,modelValue:e.modelType,"onUpdate:modelValue":t[1]||=t=>e.modelType=t,label:`_A_WIZARD_LABEL_TYPE_`,"key-id":`value`,"key-label":`label`,data:e.types,deselectable:!1,"translate-data":!0},null,8,[`modelValue`,`data`])])]),h(u,{steps:e.wizardSteps,"is-mobile":!0,"show-only-active-step-mobile":e.showOnlyActiveStepMobile,type:e.modelType},{step:_(({step:t})=>[l(`h2`,null,f(t.label),1),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`show-only-active-step-mobile`,`type`])]),_:1},8,[`code-html`,`code-js`])}var st=v(rt,[[`render`,ot]]);function ct(){return{codeHtml:`<a-button class="a_btn a_btn_secondary a_mb_3" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="load"></a-button>
<a-wizard :steps="steps" :loading="loading" :skeleton="true">
  <template v-slot:step1>
    <p>Lorem ipsum dolor sit amet.</p>
  </template>
  <template v-slot:step2>
    <p>Consectetur adipiscing elit.</p>
  </template>
</a-wizard>`}}function lt(){return{codeJs:`import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AWizard,
} from "aloha-vue";

export default {
  name: "PageWizardSkeleton",
  components: {
    AButton,
    AWizard,
  },
  setup() {
    const loading = ref(false);
    let timer;

    const load = () => {
      loading.value = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        loading.value = false;
      }, 5000);
    };

    onBeforeUnmount(() => {
      clearTimeout(timer);
    });
    const steps = [
      { slot: "step1", label: "Step 1", title: "Step 1" },
      { slot: "step2", label: "Step 2", title: "Step 2" },
    ];

    return {
      load,
      loading,
      steps,
    };
  },
};`}}var ut={name:`PageWizardSkeleton`,components:{AButton:b,AlohaExample:r,AWizard:o},setup(){let e=g(!1),t,n=()=>{e.value=!0,clearTimeout(t),t=setTimeout(()=>{e.value=!1},5e3)};p(()=>{clearTimeout(t)});let r=[{slot:`step1`,label:`Step 1`,title:`Step 1`},{slot:`step2`,label:`Step 2`,title:`Step 2`}],{codeHtml:i}=ct(),{codeJs:a}=lt();return{codeHtml:i,codeJs:a,load:n,loading:e,steps:r}}};function dt(e,t,n,r,i,a){let o=d(`a-button`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SKELETON_EXAMPLE_HEADER_`,description:`_A_SKELETON_EXAMPLE_DESCRIPTION_`,props:[`loading`,`skeleton`]},{default:_(()=>[h(o,{class:`a_btn a_btn_secondary a_mb_3`,text:`_A_SKELETON_EXAMPLE_BTN_LOAD_`,disabled:e.loading,onClick:e.load},null,8,[`disabled`,`onClick`]),h(s,{steps:e.steps,loading:e.loading,skeleton:!0},{step1:_(()=>[...t[0]||=[l(`p`,null,`Lorem ipsum dolor sit amet.`,-1)]]),step2:_(()=>[...t[1]||=[l(`p`,null,`Consectetur adipiscing elit.`,-1)]]),_:1},8,[`steps`,`loading`])]),_:1},8,[`code-html`,`code-js`])}var ft=v(ut,[[`render`,dt]]);function pt(){return{codeHtml:`<a-wizard
  :steps="wizardSteps"
>
  <template
    v-slot:step="{ step, stepIndex }"
  >
    <a-translation
      tag="h3"
      :text="step.label"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
 
  <template
    v-slot:step4
  >
    <h2>ALOHA</h2>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function mt(){return{codeJs:`import {
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardSlot",
  components: {
    ATranslation,
    AWizard,
  },
  setup() {    
    const wizardSteps = [
      {
        slot: "step",
        label: "_A_WIZARD_STEP_1_",
        title: "_A_WIZARD_STEP_1_",
      },
      {
        slot: "step",
        label: "_A_WIZARD_STEP_2_",
        title: "_A_WIZARD_STEP_2_",
      },
      {
        slot: "step",
        label: "_A_WIZARD_STEP_3_",
        title: "_A_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_WIZARD_STEP_4_",
        title: "_A_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      text,
      wizardSteps,
    };
  },
};`}}var ht={name:`PageWizardSlot`,components:{AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=pt(),{codeJs:t}=mt();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function gt(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_SLOT_HEADER_`,description:`_A_WIZARD_GROUP_SLOT_DESCRIPTION_`,slots:[`slot`],props:`steps.slot`},{default:_(()=>[h(s,{steps:e.wizardSteps},{step:_(({step:t,stepIndex:n})=>[h(o,{tag:`h3`,text:t.label},null,8,[`text`]),l(`p`,null,f(e.text),1)]),step4:_(()=>[t[0]||=l(`h2`,null,`ALOHA`,-1),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`])]),_:1},8,[`code-html`,`code-js`])}var _t=v(ht,[[`render`,gt]]);function vt(){return{codeHtml:`<a-wizard
  :steps="wizardSteps"
>
  <template
    v-slot:stepLabel="{ step, stepNumber, stepIndex, isStepDisabled, isStepActive }"
  >
    <a-translation
      tag="span"
      :text="step.label"
    ></a-translation>
  </template>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function yt(){return{codeJs:`import {
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardSlotLabel",
  components: {
    ATranslation,
    AWizard,
  },
  setup() {    
    const wizardSteps = [
      {
        slot: "step1",
        slotLabel: "stepLabel",
        label: "_A_WIZARD_STEP_1_",
        title: "_A_WIZARD_STEP_1_",
      },
      {
        slotLabel: "stepLabel",
        slot: "step2",
        label: "_A_WIZARD_STEP_2_",
        title: "_A_WIZARD_STEP_2_",
      },
      {
        slotLabel: "stepLabel",
        slot: "step3",
        label: "_A_WIZARD_STEP_3_",
        title: "_A_WIZARD_STEP_3_",
      },
      {
        slotLabel: "stepLabel4",
        slot: "step4",
        label: "_A_WIZARD_STEP_4_",
        title: "_A_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      text,
      wizardSteps,
    };
  },
};`}}var bt={name:`PageWizardSlotLabel`,components:{AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=vt(),{codeJs:t}=yt();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,slotLabel:`stepLabel`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slotLabel:`stepLabel`,slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slotLabel:`stepLabel`,slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slotLabel:`stepLabel4`,slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function xt(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_SLOT_LABEL_HEADER_`,description:`_A_WIZARD_GROUP_SLOT_LABEL_DESCRIPTION_`,slots:[`slotLabel`],props:`steps.slotLabel`},{default:_(()=>[h(s,{steps:e.wizardSteps},{stepLabel:_(({step:e,stepNumber:t,stepIndex:n,isStepDisabled:r,isStepActive:i})=>[h(o,{tag:`span`,text:e.label},null,8,[`text`])]),stepLabel4:_(()=>[...t[0]||=[l(`span`,null,`ALOHA`,-1)]]),step1:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`])]),_:1},8,[`code-html`,`code-js`])}var St=v(bt,[[`render`,xt]]);function Ct(){return{codeHtml:`<a-wizard
  :steps="wizardSteps"
>
  <template
    v-slot:toolbar
  >
    <a-button
      class="a_btn a_btn_primary"
      text="aloha"
    ></a-button>
  </template>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function wt(){return{codeJs:`import {
  AButton,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardSlotToolbar",
  components: {
    AButton,
    ATranslation,
    AWizard,
  },
  setup() {    
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      text,
      wizardSteps,
    };
  },
};`}}var Tt={name:`PageWizardSlotToolbar`,components:{AButton:b,AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=Ct(),{codeJs:t}=wt();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function Et(e,t,n,r,i,a){let o=d(`a-button`),s=d(`a-translation`),u=d(`a-wizard`),p=d(`aloha-example`);return m(),c(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_SLOT_TOOLBAR_HEADER_`,description:`_A_WIZARD_GROUP_SLOT_TOOLBAR_DESCRIPTION_`,slots:[`toolbar`]},{default:_(()=>[h(u,{steps:e.wizardSteps},{toolbar:_(()=>[h(o,{class:`a_btn a_btn_primary`,text:`aloha`})]),step1:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(s,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`])]),_:1},8,[`code-html`,`code-js`])}var Dt=v(Tt,[[`render`,Et]]);function Ot(){return{codeHtml:`<a-wizard
  :steps="wizardSteps"
  :step-active="2"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function kt(){return{codeJs:`import {
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardStepActive",
  components: {
    ATranslation,
    AWizard,
  },
  setup() {    
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      text,
      wizardSteps,
    };
  },
};`}}var At={name:`PageWizardStepActive`,components:{AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=Ot(),{codeJs:t}=kt();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function jt(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_STEP_ACTIVE_HEADER_`,description:`_A_WIZARD_GROUP_STEP_ACTIVE_DESCRIPTION_`,props:[`step-active`]},{default:_(()=>[h(s,{steps:e.wizardSteps,"step-active":2},{step1:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`])]),_:1},8,[`code-html`,`code-js`])}var Mt=v(At,[[`render`,jt]]);function Nt(){return{codeHtml:`<div
  class="a_columns a_columns_count_12"
>
  <div
    class="a_column.a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-select
      v-model="modelType"
      label="_A_WIZARD_LABEL_TYPE_"
      key-id="value"
      key-label="label"
      :data="types"
      :deselectable="false"
      :translate-data="true"
    ></a-select>
    <a-switch
      v-model="wizardSteps[0].error"
      class="a_mt_3"
      label="_A_WIZARD_STEP_1_"
    ></a-switch>
    <a-switch
      v-model="wizardSteps[1].error"
      label="_A_WIZARD_STEP_2_"
    ></a-switch>
    <a-switch
      v-model="wizardSteps[2].error"
      label="_A_WIZARD_STEP_3_"
    ></a-switch>
    <a-switch
      v-model="wizardSteps[3].error"
      label="_A_WIZARD_STEP_4_"
    ></a-switch>
  </div>
</div>
<a-wizard
  :steps="wizardSteps"
  :type="modelType"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function Pt(){return{codeJs:`import {
  ref,
} from "vue";

import {
  ASelect,
  ASwitch,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardStepsErrors",
  components: {
    ASelect,
    ASwitch,
    ATranslation,
    AWizard,
  },
  setup() {
    const modelType = ref("basic");
    const types = [
      {
        label: "_A_WIZARD_TYPE_BASIC_",
        value: "basic",
      },
      {
        label: "_A_WIZARD_TYPE_ARROWS_",
        value: "arrows",
      },
      {
        label: "_A_WIZARD_TYPE_LINE_",
        value: "line",
      },
      {
        label: "_A_WIZARD_TYPE_ROUND_",
        value: "round",
      },
    ];
    const wizardSteps = ref([
      {
        slot: "step1",
        label: "_A_WIZARD_STEP_1_",
        title: "_A_WIZARD_STEP_1_",
        error: false,
      },
      {
        slot: "step2",
        label: "_A_WIZARD_STEP_2_",
        title: "_A_WIZARD_STEP_2_",
        error: false,
      },
      {
        slot: "step3",
        label: "_A_WIZARD_STEP_3_",
        title: "_A_WIZARD_STEP_3_",
        error: true,
      },
      {
        slot: "step4",
        label: "_A_WIZARD_STEP_4_",
        title: "_A_WIZARD_STEP_4_",
        error: false,
      },
    ]);
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      modelType,
      text,
      types,
      wizardSteps,
    };
  },
};`}}var Ft={name:`PageWizardStepsErrors`,components:{AlohaExample:r,ASelect:S,ASwitch:y,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=Nt(),{codeJs:t}=Pt();return{codeHtml:e,codeJs:t,modelType:g(`basic`),text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,types:[{label:`_A_WIZARD_TYPE_BASIC_`,value:`basic`},{label:`_A_WIZARD_TYPE_ARROWS_`,value:`arrows`},{label:`_A_WIZARD_TYPE_LINE_`,value:`line`},{label:`_A_WIZARD_TYPE_ROUND_`,value:`round`}],wizardSteps:g([{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`,error:!1},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`,error:!1},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`,error:!0},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`,error:!1}])}}},It={class:`a_columns a_columns_count_12`},Lt={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`};function Rt(e,t,n,r,i,a){let o=d(`a-select`),s=d(`a-switch`),u=d(`a-translation`),p=d(`a-wizard`),g=d(`aloha-example`);return m(),c(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_STEPS_ERRORS_HEADER_`,description:`_A_WIZARD_GROUP_STEPS_ERRORS_DESCRIPTION_`,props:`steps.error`},{default:_(()=>[l(`div`,It,[l(`div`,Lt,[h(o,{modelValue:e.modelType,"onUpdate:modelValue":t[0]||=t=>e.modelType=t,label:`_A_WIZARD_LABEL_TYPE_`,"key-id":`value`,"key-label":`label`,data:e.types,deselectable:!1,"translate-data":!0},null,8,[`modelValue`,`data`]),h(s,{class:`a_mt_3`,modelValue:e.wizardSteps[0].error,"onUpdate:modelValue":t[1]||=t=>e.wizardSteps[0].error=t,label:`_A_WIZARD_STEP_1_`},null,8,[`modelValue`]),h(s,{modelValue:e.wizardSteps[1].error,"onUpdate:modelValue":t[2]||=t=>e.wizardSteps[1].error=t,label:`_A_WIZARD_STEP_2_`},null,8,[`modelValue`]),h(s,{modelValue:e.wizardSteps[2].error,"onUpdate:modelValue":t[3]||=t=>e.wizardSteps[2].error=t,label:`_A_WIZARD_STEP_3_`},null,8,[`modelValue`]),h(s,{modelValue:e.wizardSteps[3].error,"onUpdate:modelValue":t[4]||=t=>e.wizardSteps[3].error=t,label:`_A_WIZARD_STEP_4_`},null,8,[`modelValue`])])]),h(p,{steps:e.wizardSteps,type:e.modelType},{step1:_(()=>[h(u,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(u,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(u,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(u,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`type`])]),_:1},8,[`code-html`,`code-js`])}var zt=v(Ft,[[`render`,Rt]]);function Bt(){return{codeHtml:`<div
  class="a_columns a_columns_count_12"
>
  <div
    class="a_column.a_column_6 a_columns_count_12_touch a_mb_5"
  >
    <a-select
      v-model="modelType"
      label="_A_WIZARD_LABEL_TYPE_"
      key-id="value"
      key-label="label"
      :data="types"
      :deselectable="false"
      :translate-data="true"
    ></a-select>
    <a-switch
      v-model="wizardSteps[0].warning"
      class="a_mt_3"
      label="_A_WIZARD_STEP_1_"
    ></a-switch>
    <a-switch
      v-model="wizardSteps[1].warning"
      label="_A_WIZARD_STEP_2_"
    ></a-switch>
    <a-switch
      v-model="wizardSteps[2].warning"
      label="_A_WIZARD_STEP_3_"
    ></a-switch>
    <a-switch
      v-model="wizardSteps[3].warning"
      label="_A_WIZARD_STEP_4_"
    ></a-switch>
  </div>
</div>
<a-wizard
  :steps="wizardSteps"
  :type="modelType"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h3"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function Vt(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  ASelect,
  ASwitch,
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardStepsWarnings",
  components: {
    ASelect,
    ASwitch,
    ATranslation,
    AWizard,
  },
  setup() {
    const modelType = ref("basic");
    const types = [
      {
        label: "_A_WIZARD_TYPE_BASIC_",
        value: "basic",
      },
      {
        label: "_A_WIZARD_TYPE_ARROWS_",
        value: "arrows",
      },
      {
        label: "_A_WIZARD_TYPE_LINE_",
        value: "line",
      },
      {
        label: "_A_WIZARD_TYPE_ROUND_",
        value: "round",
      },
    ];
    const wizardSteps = ref([
      {
        slot: "step1",
        label: "_A_WIZARD_STEP_1_",
        title: "_A_WIZARD_STEP_1_",
        warning: false,
      },
      {
        slot: "step2",
        label: "_A_WIZARD_STEP_2_",
        title: "_A_WIZARD_STEP_2_",
        warning: false,
      },
      {
        slot: "step3",
        label: "_A_WIZARD_STEP_3_",
        title: "_A_WIZARD_STEP_3_",
        warning: true,
      },
      {
        slot: "step4",
        label: "_A_WIZARD_STEP_4_",
        title: "_A_WIZARD_STEP_4_",
        warning: false,
      },
    ]);
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      modelType,
      text,
      types,
      wizardSteps,
    };
  },
};`}}var Ht={name:`PageWizardStepsWarnings`,components:{AlohaExample:r,ASelect:S,ASwitch:y,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=Bt(),{codeJs:t}=Vt();return{codeHtml:e,codeJs:t,modelType:g(`basic`),text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,types:[{label:`_A_WIZARD_TYPE_BASIC_`,value:`basic`},{label:`_A_WIZARD_TYPE_ARROWS_`,value:`arrows`},{label:`_A_WIZARD_TYPE_LINE_`,value:`line`},{label:`_A_WIZARD_TYPE_ROUND_`,value:`round`}],wizardSteps:g([{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`,warning:!1},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`,warning:!1},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`,warning:!0},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`,warning:!1}])}}},Ut={class:`a_columns a_columns_count_12`},Wt={class:`a_column a_column_6 a_columns_count_12_touch a_mb_5`};function Gt(e,t,n,r,i,a){let o=d(`a-select`),s=d(`a-switch`),u=d(`a-translation`),p=d(`a-wizard`),g=d(`aloha-example`);return m(),c(g,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_STEPS_WARNINGS_HEADER_`,description:`_A_WIZARD_GROUP_STEPS_WARNINGS_DESCRIPTION_`,props:`steps.warning`},{default:_(()=>[l(`div`,Ut,[l(`div`,Wt,[h(o,{modelValue:e.modelType,"onUpdate:modelValue":t[0]||=t=>e.modelType=t,label:`_A_WIZARD_LABEL_TYPE_`,"key-id":`value`,"key-label":`label`,data:e.types,deselectable:!1,"translate-data":!0},null,8,[`modelValue`,`data`]),h(s,{class:`a_mt_3`,modelValue:e.wizardSteps[0].warning,"onUpdate:modelValue":t[1]||=t=>e.wizardSteps[0].warning=t,label:`_A_WIZARD_STEP_1_`},null,8,[`modelValue`]),h(s,{modelValue:e.wizardSteps[1].warning,"onUpdate:modelValue":t[2]||=t=>e.wizardSteps[1].warning=t,label:`_A_WIZARD_STEP_2_`},null,8,[`modelValue`]),h(s,{modelValue:e.wizardSteps[2].warning,"onUpdate:modelValue":t[3]||=t=>e.wizardSteps[2].warning=t,label:`_A_WIZARD_STEP_3_`},null,8,[`modelValue`]),h(s,{modelValue:e.wizardSteps[3].warning,"onUpdate:modelValue":t[4]||=t=>e.wizardSteps[3].warning=t,label:`_A_WIZARD_STEP_4_`},null,8,[`modelValue`])])]),h(p,{steps:e.wizardSteps,type:e.modelType},{step1:_(()=>[h(u,{tag:`h3`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(u,{tag:`h3`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(u,{tag:`h3`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(u,{tag:`h3`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`,`type`])]),_:1},8,[`code-html`,`code-js`])}var Kt=v(Ht,[[`render`,Gt]]);function qt(){return{codeHtml:`<h3 class="a_my_3">type="line", sub-type="square"</h3>
<a-wizard
  :steps="wizardSteps"
  type="line"
  sub-type="square"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>

<h3 class="a_my_3">type="line", sub-type="circle"</h3>
<a-wizard
  :steps="wizardSteps"
  type="line"
  sub-type="circle"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>

<h3 class="a_my_3">type="line", sub-type="square-bordered"</h3>
<a-wizard
  :steps="wizardSteps"
  type="line"
  sub-type="square-bordered"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>

<h3 class="a_my_3">type="line", sub-type="circle-bordered"</h3>
<a-wizard
  :steps="wizardSteps"
  type="line"
  sub-type="circle-bordered"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function Jt(){return{codeJs:`import {
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardSubType",
  components: {
    ATranslation,
    AWizard,
  },
  setup() {
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      text,
      wizardSteps,
    };
  },
};`}}var Yt={name:`PageWizardSubType`,components:{AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=qt(),{codeJs:t}=Jt();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function Xt(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_SUB_TYPE_HEADER_`,description:`_A_WIZARD_GROUP_SUB_TYPE_DESCRIPTION_`,props:[`sub-type`,`type`]},{default:_(()=>[t[0]||=l(`h3`,{class:`a_my_3`},`type="line", sub-type="square"`,-1),h(s,{steps:e.wizardSteps,type:`line`,"sub-type":`square`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`]),t[1]||=l(`h3`,{class:`a_my_3`},`type="line", sub-type="circle"`,-1),h(s,{steps:e.wizardSteps,type:`line`,"sub-type":`circle`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`]),t[2]||=l(`h3`,{class:`a_my_3`},`type="line", sub-type="square-bordered"`,-1),h(s,{steps:e.wizardSteps,type:`line`,"sub-type":`square-bordered`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`]),t[3]||=l(`h3`,{class:`a_my_3`},`type="line", sub-type="circle-bordered"`,-1),h(s,{steps:e.wizardSteps,type:`line`,"sub-type":`circle-bordered`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`])]),_:1},8,[`code-html`,`code-js`])}var Zt=v(Yt,[[`render`,Xt]]);function Qt(){return{codeHtml:`<h3 class="a_my_3">type="basic"</h3>
<a-wizard
  :steps="wizardSteps"
  type="basic"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>

<h3 class="a_my_3">type="line"</h3>
<a-wizard
  :steps="wizardSteps"
  type="line"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>

<h3 class="a_my_3">type="round"</h3>
<a-wizard
  :steps="wizardSteps"
  type="round"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>

<h3 class="a_my_3">type="arrows"</h3>
<a-wizard
  :steps="wizardSteps"
  type="arrows"
>
  <template
    v-slot:step1
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_1_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step2
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_2_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step3
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_3_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
  <template
    v-slot:step4
  >
    <a-translation
      tag="h4"
      text="_A_MODAL_WIZARD_STEP_4_"
    ></a-translation>
    <p>{{ text }}</p>
  </template>
</a-wizard>`}}function $t(){return{codeJs:`import {
  ATranslation,
  AWizard,
} from "aloha-vue";
    
export default {
  name: "PageWizardType",
  components: {
    ATranslation,
    AWizard,
  },
  setup() {
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_MODAL_WIZARD_STEP_1_",
        title: "_A_MODAL_WIZARD_STEP_1_",
      },
      {
        slot: "step2",
        label: "_A_MODAL_WIZARD_STEP_2_",
        title: "_A_MODAL_WIZARD_STEP_2_",
      },
      {
        slot: "step3",
        label: "_A_MODAL_WIZARD_STEP_3_",
        title: "_A_MODAL_WIZARD_STEP_3_",
      },
      {
        slot: "step4",
        label: "_A_MODAL_WIZARD_STEP_4_",
        title: "_A_MODAL_WIZARD_STEP_4_",
      },
    ];
    const text = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent\`;

    return {
      text,
      wizardSteps,
    };
  },
};`}}var en={name:`PageWizardType`,components:{AlohaExample:r,ATranslation:a,AWizard:o},setup(){let{codeHtml:e}=Qt(),{codeJs:t}=$t();return{codeHtml:e,codeJs:t,text:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
        pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
        Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
        in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent`,wizardSteps:[{slot:`step1`,label:`_A_WIZARD_STEP_1_`,title:`_A_WIZARD_STEP_1_`},{slot:`step2`,label:`_A_WIZARD_STEP_2_`,title:`_A_WIZARD_STEP_2_`},{slot:`step3`,label:`_A_WIZARD_STEP_3_`,title:`_A_WIZARD_STEP_3_`},{slot:`step4`,label:`_A_WIZARD_STEP_4_`,title:`_A_WIZARD_STEP_4_`}]}}};function $(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`a-wizard`),u=d(`aloha-example`);return m(),c(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_GROUP_TYPE_HEADER_`,description:`_A_WIZARD_GROUP_TYPE_DESCRIPTION_`,props:`type`},{default:_(()=>[t[0]||=l(`h3`,{class:`a_my_3`},`type="basic"`,-1),h(s,{steps:e.wizardSteps,type:`basic`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`]),t[1]||=l(`h3`,{class:`a_my_3`},`type="line"`,-1),h(s,{steps:e.wizardSteps,type:`line`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`]),t[2]||=l(`h3`,{class:`a_my_3`},`type="round"`,-1),h(s,{steps:e.wizardSteps,type:`round`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`]),t[3]||=l(`h3`,{class:`a_my_3`},`type="arrows"`,-1),h(s,{steps:e.wizardSteps,type:`arrows`},{step1:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_1_`}),l(`p`,null,f(e.text),1)]),step2:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_2_`}),l(`p`,null,f(e.text),1)]),step3:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_3_`}),l(`p`,null,f(e.text),1)]),step4:_(()=>[h(o,{tag:`h4`,text:`_A_WIZARD_STEP_4_`}),l(`p`,null,f(e.text),1)]),_:1},8,[`steps`])]),_:1},8,[`code-html`,`code-js`])}var tn=v(en,[[`render`,$]]);function nn(){return{codeHtml:`<a-wizard
  :steps="wizardSteps"
  :before-step-change="beforeStepChange"
  is-step-heading-visible
  finish-button-text="_A_WIZARD_FINISH_"
  @finish="onFinish"
>
  <template v-slot:step1>
    <a-input
      v-model="name"
      label="_A_WIZARD_EXAMPLE_NAME_"
      required
      :errors="errors"
    />
  </template>
  <template v-slot:step2>
    <a-translation
      tag="p"
      text="_A_WIZARD_EXAMPLE_CHECK_"
    />
  </template>
</a-wizard>
<a-translation
  v-if="isFinished"
  tag="p"
  role="status"
  text="_A_WIZARD_EXAMPLE_FINISHED_"
/>`}}function rn(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInput,
  ATranslation,
  AWizard,
} from "aloha-vue";

export default {
  components: {
    AInput,
    ATranslation,
    AWizard,
  },
  setup() {
    const wizardSteps = [
      {
        slot: "step1",
        label: "_A_WIZARD_EXAMPLE_STEP_PERSON_",
      },
      {
        slot: "step2",
        label: "_A_WIZARD_EXAMPLE_STEP_CHECK_",
      },
    ];
    const name = ref("");
    const errors = ref([]);
    const isFinished = ref(false);

    // false keeps the step, the focus goes to the invalid field; going back is always allowed
    const beforeStepChange = ({ direction, from }) => {
      if (direction === "back" || from !== 0) {
        return true;
      }
      errors.value = name.value.trim() ? [] : ["_A_WIZARD_EXAMPLE_NAME_REQUIRED_"];
      return errors.value.length === 0;
    };

    const onFinish = () => {
      isFinished.value = true;
    };

    return {
      beforeStepChange,
      errors,
      isFinished,
      name,
      onFinish,
      wizardSteps,
    };
  },
};`}}var an={name:`PageWizardValidation`,components:{AInput:x,ATranslation:a,AWizard:o,AlohaExample:r},setup(){let{codeHtml:e}=nn(),{codeJs:t}=rn(),n=[{slot:`step1`,label:`_A_WIZARD_EXAMPLE_STEP_PERSON_`},{slot:`step2`,label:`_A_WIZARD_EXAMPLE_STEP_CHECK_`}],r=g(``),i=g([]),a=g(!1);return{codeHtml:e,codeJs:t,beforeStepChange:({direction:e,from:t})=>e===`back`||t!==0||(i.value=r.value.trim()?[]:[`_A_WIZARD_EXAMPLE_NAME_REQUIRED_`],i.value.length===0),errors:i,isFinished:a,name:r,onFinish:()=>{a.value=!0},wizardSteps:n}}};function on(e,t,n,r,i,a){let o=d(`a-input`),s=d(`a-translation`),l=d(`a-wizard`),f=d(`aloha-example`);return m(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_WIZARD_VALIDATION_HEADER_`,description:`_A_WIZARD_VALIDATION_DESCRIPTION_`},{default:_(()=>[h(l,{steps:e.wizardSteps,"before-step-change":e.beforeStepChange,"is-step-heading-visible":``,"finish-button-text":`_A_WIZARD_FINISH_`,onFinish:e.onFinish},{step1:_(()=>[h(o,{modelValue:e.name,"onUpdate:modelValue":t[0]||=t=>e.name=t,label:`_A_WIZARD_EXAMPLE_NAME_`,required:``,errors:e.errors},null,8,[`modelValue`,`errors`])]),step2:_(()=>[h(s,{tag:`p`,text:`_A_WIZARD_EXAMPLE_CHECK_`})]),_:1},8,[`steps`,`before-step-change`,`onFinish`]),e.isFinished?(m(),c(s,{key:0,class:`a_mt_3`,tag:`p`,role:`status`,text:`_A_WIZARD_EXAMPLE_FINISHED_`})):u(``,!0)]),_:1},8,[`code-html`,`code-js`])}var sn=v(an,[[`render`,on]]);function cn(){return{dataEvents:[{name:`change-step`,description:`_A_WIZARD_EVENTS_CHANGE_STEP_DESCRIPTION_`,type:`Function`},{name:`finish`,description:`_A_WIZARD_EVENTS_FINISH_DESCRIPTION_`,type:`Function`},{name:`go-step-back`,description:`_A_WIZARD_EVENTS_GO_STEP_BACK_DESCRIPTION_`,type:`Function`},{name:`go-step-forward`,description:`_A_WIZARD_EVENTS_GO_STEP_FORWARD_DESCRIPTION_`,type:`Function`}]}}function ln(){return{dataExposes:[{name:`buttonRef`,description:`_A_SHOW_MORE_EXPOSES_BUTTON_REF_DESCRIPTION_`,type:`Object`},{name:`containerRef`,description:`_A_SHOW_MORE_EXPOSES_CONTAINER_REF_DESCRIPTION_`,type:`Object`},{name:`isButtonVisible`,description:`_A_SHOW_MORE_EXPOSES_IS_BUTTON_VISIBLE_DESCRIPTION_`,type:`Boolean`},{name:`isOpen`,description:`_A_SHOW_MORE_EXPOSES_IS_OPEN_DESCRIPTION_`,type:`Boolean`},{name:`toggleButton`,description:`_A_SHOW_MORE_EXPOSES_TOGGLE_BUTTON_DESCRIPTION_`,type:`Function`}]}}function un(){let e=s(()=>i({placeholder:`_A_WIZARD_COMPONENT_NAME_`}));return{pageTitle:s(()=>`AWizard${e.value?` (${e.value})`:``}`)}}function dn(){return{dataProps:[{name:`aria-label`,description:`_A_WIZARD_PROPS_ARIA_LABEL_DESCRIPTION_`,type:`String`,default:`_A_WIZARD_ARIA_LABEL_`,required:!1},{name:`aria-label-steps`,description:`_A_WIZARD_PROPS_ARIA_LABEL_STEPS_DESCRIPTION_`,type:`String`,default:`_A_WIZARD_STEPS_ARIA_LABEL_`,required:!1},{name:`back-button-attributes`,description:`_A_WIZARD_PROPS_BACK_BUTTON_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`back-button-class`,description:`_A_WIZARD_PROPS_BACK_BUTTON_CLASS_DESCRIPTION_`,type:`String / Array / Object`,default:`a_btn a_btn_secondary`,required:!1},{name:`back-button-icon-left`,description:`_A_WIZARD_PROPS_BACK_BUTTON_ICON_LEFT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`back-button-icon-right`,description:`_A_WIZARD_PROPS_BACK_BUTTON_ICON_RIGHT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`back-button-text`,description:`_A_WIZARD_PROPS_BACK_BUTTON_TEXT_DESCRIPTION_`,type:`String`,default:`_A_WIZARD_PREVIOUS_`,required:!1},{name:`back-button-title`,description:`_A_WIZARD_PROPS_BACK_BUTTON_TITLE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`before-step-change`,description:`_A_WIZARD_PROPS_BEFORE_STEP_CHANGE_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`class-extra`,description:`_A_WIZARD_PROPS_CLASS_EXTRA_DESCRIPTION_`,type:`String / Object`,default:`a_wizard_class_extra`,required:!1},{name:`extra`,description:`_A_WIZARD_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`finish-button-attributes`,description:`_A_WIZARD_PROPS_FINISH_BUTTON_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`finish-button-class`,description:`_A_WIZARD_PROPS_FINISH_BUTTON_CLASS_DESCRIPTION_`,type:`String / Array / Object`,default:`a_btn a_btn_primary`,required:!1},{name:`finish-button-text`,description:`_A_WIZARD_PROPS_FINISH_BUTTON_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`forward-button-attributes`,description:`_A_WIZARD_PROPS_FORWARD_BUTTON_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`forward-button-class`,description:`_A_WIZARD_PROPS_FORWARD_BUTTON_CLASS_DESCRIPTION_`,type:`String / Array / Object`,default:`a_btn a_btn_secondary`,required:!1},{name:`forward-button-icon-left`,description:`_A_WIZARD_PROPS_FORWARD_BUTTON_ICON_LEFT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`forward-button-icon-right`,description:`_A_WIZARD_PROPS_FORWARD_BUTTON_ICON_RIGHT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`forward-button-text`,description:`_A_WIZARD_PROPS_FORWARD_BUTTON_TEXT_DESCRIPTION_`,type:`String`,default:`_A_WIZARD_PREVIOUS_`,required:!1},{name:`forward-button-title`,description:`_A_WIZARD_PROPS_FORWARD_BUTTON_TITLE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`has-focus-jump`,description:`_A_WIZARD_PROPS_HAS_FOCUS_JUMP_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`id`,description:`_A_WIZARD_PROPS_ID_DESCRIPTION_`,type:`String`,default:`() => uniqueId("a_wizard_")`,required:!1},{name:`is-back-button-disabled`,description:`_A_WIZARD_PROPS_IS_BACK_BUTTON_DISABLED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-back-button-hide`,description:`_A_WIZARD_PROPS_IS_BACK_BUTTON_HIDE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-back-first-button-hide`,description:`_A_WIZARD_PROPS_IS_BACK_FIRST_BUTTON_HIDE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-back-step-button-disabled`,description:`_A_WIZARD_PROPS_IS_BACK_STEP_BUTTON_DISABLED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-buttons-loading`,description:`_A_WIZARD_PROPS_IS_BUTTONS_LOADING_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-control-outside`,description:`_A_WIZARD_PROPS_IS_CONTROL_OUTSIDE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-forward-button-disabled`,description:`_A_WIZARD_PROPS_IS_FORWARD_BUTTON_DISABLED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-forward-button-hide`,description:`_A_WIZARD_PROPS_IS_FORWARD_BUTTON_HIDE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-forward-last-button-hide`,description:`_A_WIZARD_PROPS_IS_FORWARD_LAST_BUTTON_HIDE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-forward-step-button-disabled`,description:`_A_WIZARD_PROPS_IS_FORWARD_STEP_BUTTON_DISABLED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-mobile`,description:`_A_WIZARD_PROPS_IS_MOBILE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-step-heading-visible`,description:`_A_WIZARD_PROPS_IS_STEP_HEADING_VISIBLE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`is-step-number-visible`,description:`_A_WIZARD_PROPS_IS_STEP_NUMBER_VISIBLE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-steps-justified`,description:`_A_WIZARD_PROPS_IS_STEPS_JUSTIFIED_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-toolbar-bottom`,description:`_A_WIZARD_PROPS_IS_TOOLBAR_BOTTOM_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-toolbar-top`,description:`_A_WIZARD_PROPS_IS_TOOLBAR_TOP_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`key-id`,description:`_A_WIZARD_PROPS_KEY_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`loading`,description:`_ALOHA_PROP_LOADING_SKELETON_`,type:`Boolean`,default:`false`,required:!1,since:`3.0.0`},{name:`show-only-active-step-mobile`,description:`_A_WIZARD_PROPS_SHOW_ONLY_ACTIVE_STEP_MOBILE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`skeleton`,description:`_ALOHA_PROP_SKELETON_`,type:`Boolean / Object`,default:`false`,required:!1,since:`3.0.0`},{name:`step-active`,description:`_A_WIZARD_PROPS_STEP_ACTIVE_DESCRIPTION_`,type:`Number`,default:void 0,required:!1},{name:`step-heading-tag`,description:`_A_WIZARD_PROPS_STEP_HEADING_TAG_DESCRIPTION_`,type:`String`,default:`h3`,required:!1},{name:`steps-icon-error`,description:`_A_WIZARD_PROPS_STEP_ICON_ERROR_DESCRIPTION_`,type:`String`,default:`AlertDanger`,required:!1},{name:`steps-icon-error-text`,description:`_A_WIZARD_PROPS_STEP_ICON_ERROR_TEXT_DESCRIPTION_`,type:`String`,default:`_A_WIZARD_STEP_ERROR_`,required:!1},{name:`steps-icon-warning`,description:`_A_WIZARD_PROPS_STEP_ICON_WARNING_DESCRIPTION_`,type:`String`,default:`AlertWarning`,required:!1},{name:`steps-icon-warning-text`,description:`_A_WIZARD_PROPS_STEP_ICON_WARNING_TEXT_DESCRIPTION_`,type:`String`,default:`_A_WIZARD_STEP_WARNING_`,required:!1},{name:`steps`,description:`_A_WIZARD_PROPS_STEPS_DESCRIPTION_`,type:`Array`,default:`() => []`,required:!1},{name:`steps-progressbar-text`,description:`_A_WIZARD_PROPS_STEP_PROGRESSBAR_TEXT_DESCRIPTION_`,type:`String`,default:`_A_WIZARD_STEPS_PROGRESSBAR_TEXT_{{stepActive}}_{{stepsCount}}_{{stepActiveLabel}}_`,required:!1},{name:`steps-visited`,description:`_A_WIZARD_PROPS_STEPS_VISITED_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`sub-type`,description:`_A_WIZARD_PROPS_SUB_TYPE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`toolbar-bottom-teleport-id`,description:`_A_WIZARD_PROPS_TOOLBAR_BOTTOM_TELEPORT_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`type`,description:`_A_WIZARD_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`basic`,required:!1}]}}function fn(){return{dataSlots:[{name:`toolbar`,description:`_A_WIZARD_SLOTS_TOOLBAR_DESCRIPTION_`},{name:`slot`,description:`_A_WIZARD_SLOTS_SLOT_DESCRIPTION_`},{name:`slotLabel`,description:`_A_WIZARD_SLOTS_SLOT_LABEL_DESCRIPTION_`}]}}function pn(){return{dataTranslate:[`_A_WIZARD_ARIA_LABEL_`,`_A_WIZARD_FINISH_`,`_A_WIZARD_NEXT_`,`_A_WIZARD_NEXT_TITLE_`,`_A_WIZARD_PREVIOUS_`,`_A_WIZARD_PREVIOUS_TITLE_`,`_A_WIZARD_STEP_ACTIVE_`,`_A_WIZARD_STEP_ERROR_`,`_A_WIZARD_STEP_HEADING_{{stepNumber}}_{{stepsCount}}_{{label}}_`,`_A_WIZARD_STEP_NUMBER_OF_{{stepActive}}_{{stepsCount}}_`,`_A_WIZARD_STEP_UPCOMING_`,`_A_WIZARD_STEP_VISITED_`,`_A_WIZARD_STEP_WARNING_`,`_A_WIZARD_STEPS_ARIA_LABEL_`,`_A_WIZARD_STEPS_PROGRESSBAR_TEXT_{{stepActive}}_{{stepsCount}}_`]}}var mn={name:`PageWizard`,components:{AlohaPage:e,PageWizardSkeleton:ft,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:a,PageWizardBasic:k,PageWizardButtons:P,PageWizardButtonsDisabled:te,PageWizardButtonsHide:K,PageWizardDemo:ie,PageWizardHasFocusJump:de,PageWizardValidation:sn,PageWizardIcon:ge,PageWizardIsButtonsLoading:Ce,PageWizardIsControlOutside:Oe,PageWizardIsStepNumberVisible:Fe,PageWizardIsStepsJustified:He,PageWizardIsToolbar:Ye,PageWizardKeyId:et,PageWizardShowOnlyActiveStepMobile:st,PageWizardSlot:_t,PageWizardSlotLabel:St,PageWizardSlotToolbar:Dt,PageWizardStepActive:Mt,PageWizardStepsErrors:zt,PageWizardStepsWarnings:Kt,PageWizardSubType:Zt,PageWizardType:tn},setup(){let{pageTitle:e}=un(),{dataProps:t}=dn(),{dataSlots:n}=fn(),{dataExposes:r}=ln(),{dataEvents:i}=cn(),{dataTranslate:a}=pn();return{dataExposes:r,dataEvents:i,dataProps:t,dataSlots:n,dataTranslate:a,pageTitle:e}}};function hn(e,t,n,r,i,a){let o=d(`a-translation`),s=d(`page-wizard-basic`),l=d(`page-wizard-type`),u=d(`page-wizard-sub-type`),f=d(`page-wizard-icon`),p=d(`page-wizard-buttons`),g=d(`page-wizard-buttons-disabled`),v=d(`page-wizard-buttons-hide`),y=d(`page-wizard-is-steps-justified`),b=d(`page-wizard-is-buttons-loading`),x=d(`page-wizard-is-toolbar`),S=d(`page-wizard-is-step-number-visible`),C=d(`page-wizard-step-active`),w=d(`page-wizard-steps-errors`),T=d(`page-wizard-steps-warnings`),E=d(`page-wizard-key-id`),D=d(`page-wizard-has-focus-jump`),O=d(`page-wizard-validation`),k=d(`page-wizard-is-control-outside`),A=d(`page-wizard-slot-toolbar`),j=d(`page-wizard-slot-label`),M=d(`page-wizard-slot`),N=d(`page-wizard-show-only-active-step-mobile`),P=d(`page-wizard-demo`),F=d(`page-wizard-skeleton`),I=d(`aloha-table-props`),L=d(`aloha-table-translate`),R=d(`aloha-table-css-vars`),z=d(`aloha-page`);return m(),c(z,{"page-title":e.pageTitle},{body:_(()=>[h(o,{tag:`p`,html:`_A_WIZARD_COMPONENT_DESCRIPTION_`}),h(o,{class:`a_mb_4`,tag:`div`,html:`_A_WIZARD_ACCESSIBILITY_DESCRIPTION_`}),h(s),h(l),h(u),h(f),h(p),h(g),h(v),h(y),h(b),h(x),h(S),h(C),h(w),h(T),h(E),h(D),h(O),h(k),h(A),h(j),h(M),h(N),h(P),h(F),h(I,{data:e.dataProps},null,8,[`data`]),h(I,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),h(I,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),h(L,{data:e.dataTranslate},null,8,[`data`]),h(R,{files:`components/AWizard`})]),_:1},8,[`page-title`])}var gn=v(mn,[[`render`,hn]]);export{gn as default};