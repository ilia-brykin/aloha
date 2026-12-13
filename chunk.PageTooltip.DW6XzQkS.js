import{t as e}from"./chunk.AlohaPage.Bjrg3jTz.js";import{t}from"./chunk.AlohaTableProps.CgAspy7k.js";import{t as n}from"./chunk.AlohaExample.CvNnoriR.js";import{o as r,t as i}from"./chunk.AButton.Zqif4C8n.js";import{$t as a,Kt as o,Mn as s,Sn as c,Tn as l,Xt as u,Yt as d,Zt as f,gn as p,mn as m,nn as h,vn as g}from"./chunk.vendor.BtQAk4eC.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as v,t as y}from"./chunk.ATranslation.BS_RhtrQ.js";import{_ as b}from"./chunk.AFieldset.DatYOCD5.js";function x(){return{codeHtml:`<a-tooltip
  class="a_btn a_btn_primary"
  tag="button"
  :arrow-padding="35"
>
  <span>Aloha</span>
  
  <template
    v-slot:title
  >
    <div>Aloha</div>
  </template>
</a-tooltip>`}}function S(){return{codeJs:`import { 
  ATooltip,
} from "aloha-vue";
    
export default {
  name: "PageTooltipArrowPadding",
  components: {
    ATooltip,
  },
};`}}var C={name:`PageTooltipArrowPadding`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=x(),{codeJs:t}=S();return{codeHtml:e,codeJs:t}}};function w(e,t,n,r,i,a){let o=g(`a-tooltip`),s=g(`aloha-example`);return m(),f(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_ARROW_PADDING_HEADER_`,description:`_A_TOOLTIP_GROUP_ARROW_PADDING_DESCRIPTION_`,props:`arrow-padding`},{default:c(()=>[h(o,{class:`a_btn a_btn_primary`,tag:`button`,"arrow-padding":35},{title:c(()=>[...t[0]||=[u(`div`,null,`Aloha`,-1)]]),default:c(()=>[t[1]||=u(`span`,null,`Aloha`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var T=_(C,[[`render`,w]]);function E(){return{codeHtml:`<a-tooltip
  class="a_btn a_btn_primary"
  tag="button"
  :arrow-padding="arrowPaddingCallback"
>
  <span>Aloha</span>
  
  <template
    v-slot:title
  >
    <div>{{ title }}</div>
  </template>
</a-tooltip>`}}function D(){return{codeJs:`import { 
  ATooltip,
} from "aloha-vue";
    
export default {
  name: "PageTooltipArrowPaddingFunction",
  components: {
    ATooltip,
  },
  setup() {
    const arrowPaddingCallback = ({ popper, reference, placement }) => {
      console.log("placement", placement);
      console.log("popper", popper);
      console.log("reference", reference);
      return popper.width / reference.width + 400;
    };

    const title = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus.\`;

    return {
      arrowPaddingCallback,
      title,
    };
  },
};`}}var ee={name:`PageTooltipArrowPaddingFunction`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=E(),{codeJs:t}=D();return{arrowPaddingCallback:({popper:e,reference:t,placement:n})=>(console.log(`placement`,n),console.log(`popper`,e),console.log(`reference`,t),e.width/t.width+400),codeHtml:e,codeJs:t,title:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus.`}}};function te(e,t,n,r,i,a){let o=g(`a-tooltip`),l=g(`aloha-example`);return m(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_ARROW_PADDING_FUNCTION_HEADER_`,description:`_A_TOOLTIP_GROUP_ARROW_PADDING_FUNCTION_DESCRIPTION_`,props:`arrow-padding`},{default:c(()=>[h(o,{class:`a_btn a_btn_primary`,tag:`button`,"arrow-padding":e.arrowPaddingCallback},{title:c(()=>[u(`div`,null,s(e.title),1)]),default:c(()=>[t[0]||=u(`span`,null,`Aloha`,-1)]),_:1},8,[`arrow-padding`])]),_:1},8,[`code-html`,`code-js`])}var O=_(ee,[[`render`,te]]);function k(){return{codeHtml:`<a-tooltip>
  <a-button
    class="a_btn a_btn_primary"
    text="_A_TOOLTIP_EXAMPLE_SAVE_"
  />

  <template v-slot:title>
    <a-translation
      text="_A_TOOLTIP_EXAMPLE_SAVE_TITLE_"
    />
  </template>
</a-tooltip>`}}function A(){return{codeJs:`import {
  AButton,
  ATooltip,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    AButton,
    ATooltip,
    ATranslation,
  },
};`}}var j={name:`PageTooltipBasic`,components:{AlohaExample:n,AButton:i,ATooltip:r,ATranslation:y},setup(){let{codeHtml:e}=k(),{codeJs:t}=A();return{codeHtml:e,codeJs:t}}};function M(e,t,n,r,i,a){let o=g(`a-button`),s=g(`a-translation`),l=g(`a-tooltip`),u=g(`aloha-example`);return m(),f(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_TOOLTIP_BASIC_DESCRIPTION_`,slots:[`default`,`title`]},{default:c(()=>[h(l,null,{title:c(()=>[h(s,{text:`_A_TOOLTIP_EXAMPLE_SAVE_TITLE_`})]),default:c(()=>[h(o,{class:`a_btn a_btn_primary`,text:`_A_TOOLTIP_EXAMPLE_SAVE_`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var N=_(j,[[`render`,M]]);function P(){return{codeHtml:`<a-tooltip
  class="a_btn a_btn_primary"
  tag="button"
  :show-arrow="false"
>
  <span>Aloha</span>
  
  <template
    v-slot:title
  >
    <div>Aloha</div>
  </template>
</a-tooltip>`}}function F(){return{codeJs:`import { 
  ATooltip,
} from "aloha-vue";
    
export default {
  name: "PageTooltipHideArrow",
  components: {
    ATooltip,
  },
};`}}var I={name:`PageTooltipHideArrow`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=P(),{codeJs:t}=F();return{codeHtml:e,codeJs:t}}};function L(e,t,n,r,i,a){let o=g(`a-tooltip`),s=g(`aloha-example`);return m(),f(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_HIDE_ARROW_HEADER_`,description:`_A_TOOLTIP_GROUP_HIDE_ARROW_DESCRIPTION_`,props:`show-arrow`},{default:c(()=>[h(o,{class:`a_btn a_btn_primary`,tag:`button`,"show-arrow":!1},{title:c(()=>[...t[0]||=[u(`div`,null,`Aloha`,-1)]]),default:c(()=>[t[1]||=u(`span`,null,`Aloha`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var R=_(I,[[`render`,L]]);function z(){return{codeHtml:`<a-tooltip
  :without-aria-describedby="true"
>
  <a-button
    aria-label="_A_TOOLTIP_EXAMPLE_SETTINGS_"
    class="a_btn a_btn_secondary"
    icon-left="Gear"
  />

  <template v-slot:title>
    <a-translation
      text="_A_TOOLTIP_EXAMPLE_SETTINGS_"
    />
  </template>
</a-tooltip>`}}function B(){return{codeJs:`import {
  AButton,
  ATooltip,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    AButton,
    ATooltip,
    ATranslation,
  },
};`}}var V={name:`PageTooltipIconButton`,components:{AlohaExample:n,AButton:i,ATooltip:r,ATranslation:y},setup(){let{codeHtml:e}=z(),{codeJs:t}=B();return{codeHtml:e,codeJs:t}}};function H(e,t,n,r,i,a){let o=g(`a-button`),s=g(`a-translation`),l=g(`a-tooltip`),u=g(`aloha-example`);return m(),f(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_ICON_BUTTON_HEADER_`,description:`_A_TOOLTIP_GROUP_ICON_BUTTON_DESCRIPTION_`,props:[`without-aria-describedby`]},{default:c(()=>[h(l,{"without-aria-describedby":!0},{title:c(()=>[h(s,{text:`_A_TOOLTIP_EXAMPLE_SETTINGS_`})]),default:c(()=>[h(o,{class:`a_btn a_btn_secondary`,"aria-label":`_A_TOOLTIP_EXAMPLE_SETTINGS_`,"icon-left":`Gear`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var U=_(V,[[`render`,H]]);function W(){return{codeHtml:`<a-one-checkbox
  v-model="isHide"
  class="a_mb_3"
  label="is-hide"
/>
<a-tooltip
  :is-hide="isHide"
>
  <a-button
    class="a_btn a_btn_primary"
    text="_A_TOOLTIP_EXAMPLE_SAVE_"
  />

  <template v-slot:title>
    <a-translation
      text="_A_TOOLTIP_EXAMPLE_SAVE_TITLE_"
    />
  </template>
</a-tooltip>`}}function G(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AOneCheckbox,
  ATooltip,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AOneCheckbox,
    ATooltip,
    ATranslation,
  },
  setup() {
    const isHide = ref(false);

    return {
      isHide,
    };
  },
};`}}var K={name:`PageTooltipIsHide`,components:{AlohaExample:n,AButton:i,AOneCheckbox:b,ATooltip:r,ATranslation:y},setup(){let e=l(!1),{codeHtml:t}=W(),{codeJs:n}=G();return{codeHtml:t,codeJs:n,isHide:e}}};function q(e,t,n,r,i,a){let o=g(`a-one-checkbox`),s=g(`a-button`),l=g(`a-translation`),u=g(`a-tooltip`),d=g(`aloha-example`);return m(),f(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_IS_HIDE_HEADER_`,description:`_A_TOOLTIP_GROUP_IS_HIDE_DESCRIPTION_`,props:[`is-hide`]},{default:c(()=>[h(o,{class:`a_mb_3`,modelValue:e.isHide,"onUpdate:modelValue":t[0]||=t=>e.isHide=t,label:`is-hide`},null,8,[`modelValue`]),h(u,{"is-hide":e.isHide},{title:c(()=>[h(l,{text:`_A_TOOLTIP_EXAMPLE_SAVE_TITLE_`})]),default:c(()=>[h(s,{class:`a_btn a_btn_primary`,text:`_A_TOOLTIP_EXAMPLE_SAVE_`})]),_:1},8,[`is-hide`])]),_:1},8,[`code-html`,`code-js`])}var J=_(K,[[`render`,q]]);function Y(){return{codeHtml:`<a-tooltip
  class="a_btn a_btn_secondary"
  tag="button"
  :floating-offset="30"
>
  <span>:floating-offset="30"</span>

  <template
    v-slot:title
  >
    <div>:floating-offset="30"</div>
  </template>
</a-tooltip>

<a-tooltip
  class="a_btn a_btn_secondary a_ml_3"
  tag="button"
  :floating-offset="0"
>
  <span>:floating-offset="0"</span>

  <template
    v-slot:title
  >
    <div>:floating-offset="0"</div>
  </template>
</a-tooltip>

<a-tooltip
  class="a_btn a_btn_secondary a_ml_3"
  tag="button"
  :floating-offset="{ crossAxis: 30 }"
>
  <span>:floating-offset="{ crossAxis: 30 }"</span>

  <template
    v-slot:title
  >
    <div>:floating-offset="{ crossAxis: 30 }"</div>
  </template>
</a-tooltip>

<a-tooltip
  class="a_btn a_btn_secondary a_ml_3"
  tag="button"
  :floating-offset="{ mainAxis: 16, crossAxis: -30 }"
>
  <span>:floating-offset="{ mainAxis: 16, crossAxis: -30 }"</span>

  <template
    v-slot:title
  >
    <div>:floating-offset="{ mainAxis: 16, crossAxis: -30 }"</div>
  </template>
</a-tooltip>`}}function X(){return{codeJs:`import { 
  ATooltip,
} from "aloha-vue";
    
export default {
  name: "PageTooltipFloatingOffset",
  components: {
    ATooltip,
  },
};`}}var Z={name:`PageTooltipFloatingOffset`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=Y(),{codeJs:t}=X();return{codeHtml:e,codeJs:t}}};function Q(e,t,n,r,i,a){let o=g(`a-tooltip`),s=g(`aloha-example`);return m(),f(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_FLOATING_OFFSET_HEADER_`,description:`_A_TOOLTIP_GROUP_FLOATING_OFFSET_DESCRIPTION_`,props:`floating-offset`},{default:c(()=>[h(o,{class:`a_btn a_btn_secondary`,tag:`button`,"floating-offset":30},{title:c(()=>[...t[0]||=[u(`div`,null,`:floating-offset="30"`,-1)]]),default:c(()=>[t[1]||=u(`span`,null,`:floating-offset="30"`,-1)]),_:1}),h(o,{class:`a_btn a_btn_secondary a_ml_3`,tag:`button`,"floating-offset":0},{title:c(()=>[...t[2]||=[u(`div`,null,`:floating-offset="0"`,-1)]]),default:c(()=>[t[3]||=u(`span`,null,`:floating-offset="0"`,-1)]),_:1}),h(o,{class:`a_btn a_btn_secondary a_ml_3`,tag:`button`,"floating-offset":{crossAxis:30}},{title:c(()=>[...t[4]||=[u(`div`,null,`:floating-offset="{ crossAxis: 30 }"`,-1)]]),default:c(()=>[t[5]||=u(`span`,null,`:floating-offset="{ crossAxis: 30 }"`,-1)]),_:1}),h(o,{class:`a_btn a_btn_secondary a_ml_3`,tag:`button`,"floating-offset":{mainAxis:16,crossAxis:-30}},{title:c(()=>[...t[6]||=[u(`div`,null,`:floating-offset="{ mainAxis: 16, crossAxis: -30 }"`,-1)]]),default:c(()=>[t[7]||=u(`span`,null,`:floating-offset="{ mainAxis: 16, crossAxis: -30 }"`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var ne=_(Z,[[`render`,Q]]);function re(){return{codeHtml:`<a-tooltip
  class="a_btn a_btn_primary"
  tag="button"
  :max-width="300"
>
  <span>Aloha</span>
  
  <template
    v-slot:title
  >
    <div>{{ title }}</div>
  </template>
</a-tooltip>`}}function ie(){return{codeJs:`import { 
  ATooltip,
} from "aloha-vue";
    
export default {
  name: "PageTooltipMaxWidth",
  components: {
    ATooltip,
  },
  setup() {
    const title = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent
per conubia nostra, per inceptos himenaeos. Duis pharetra luctus lacus ut 
vestibulum. Maecenas ipsum lacus, lacinia quis posuere ut, pulvinar vitae dolor.
Integer eu nibh at nisi ullamcorper sagittis id vel leo. Integer feugiat 
faucibus libero, at maximus nisl suscipit posuere. Morbi nec enim nunc. 
Phasellus bibendum turpis ut ipsum egestas, sed sollicitudin elit convallis. 
Cras pharetra mi tristique sapien vestibulum lobortis. Nam eget bibendum metus, 
non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.\`;

    return {
      title,
    };
  },
};`}}var ae={name:`PageTooltipMaxWidth`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=re(),{codeJs:t}=ie();return{codeHtml:e,codeJs:t,title:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent
per conubia nostra, per inceptos himenaeos. Duis pharetra luctus lacus ut 
vestibulum. Maecenas ipsum lacus, lacinia quis posuere ut, pulvinar vitae dolor.
Integer eu nibh at nisi ullamcorper sagittis id vel leo. Integer feugiat 
faucibus libero, at maximus nisl suscipit posuere. Morbi nec enim nunc. 
Phasellus bibendum turpis ut ipsum egestas, sed sollicitudin elit convallis. 
Cras pharetra mi tristique sapien vestibulum lobortis. Nam eget bibendum metus, 
non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.`}}};function oe(e,t,n,r,i,a){let o=g(`a-tooltip`),l=g(`aloha-example`);return m(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_MAX_WIDTH_HEADER_`,description:`_A_TOOLTIP_GROUP_MAX_WIDTH_DESCRIPTION_`,props:`max-width`},{default:c(()=>[h(o,{class:`a_btn a_btn_primary`,tag:`button`,"max-width":300},{title:c(()=>[u(`div`,null,s(e.title),1)]),default:c(()=>[t[0]||=u(`span`,null,`Aloha`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var se=_(ae,[[`render`,oe]]);function ce(){return{codeHtml:`<div class="a_d_flex a_flex_wrap a_gap_3">
  <a-tooltip
    v-for="placement in placements"
    :key="placement"
    :placement="placement"
  >
    <a-button
      class="a_btn a_btn_secondary"
      :text="placement"
    />

    <template v-slot:title>
      <span>{{ placement }}</span>
    </template>
  </a-tooltip>
</div>`}}function le(){return{codeJs:`import {
  AButton,
  ATooltip,
} from "aloha-vue";

export default {
  components: {
    AButton,
    ATooltip,
  },
  setup() {
    const placements = ["top", "right", "bottom", "left", "top-start", "bottom-end"];

    return {
      placements,
    };
  },
};`}}var ue={name:`PageTooltipPlacement`,components:{AlohaExample:n,AButton:i,ATooltip:r},setup(){let e=[`top`,`right`,`bottom`,`left`,`top-start`,`bottom-end`],{codeHtml:t}=ce(),{codeJs:n}=le();return{codeHtml:t,codeJs:n,placements:e}}},de={class:`a_d_flex a_flex_wrap a_gap_3`};function fe(e,t,n,r,i,l){let d=g(`a-button`),_=g(`a-tooltip`),v=g(`aloha-example`);return m(),f(v,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_PLACEMENT_HEADER_`,description:`_A_TOOLTIP_GROUP_PLACEMENT_DESCRIPTION_`,props:[`placement`]},{default:c(()=>[u(`div`,de,[(m(!0),a(o,null,p(e.placements,e=>(m(),f(_,{key:e,placement:e},{title:c(()=>[u(`span`,null,s(e),1)]),default:c(()=>[h(d,{class:`a_btn a_btn_secondary`,text:e},null,8,[`text`])]),_:2},1032,[`placement`]))),128))])]),_:1},8,[`code-html`,`code-js`])}var pe=_(ue,[[`render`,fe]]);function me(){return{codeHtml:`<a-tooltip
  class="a_btn a_btn_primary"
  tag="button"
>
  <span>Aloha</span>
  
  <template
    v-slot:title
  >
    <div>{{ title }}</div>
  </template>
</a-tooltip>`}}function he(){return{codeJs:`import { 
  ATooltip,
} from "aloha-vue";
    
export default {
  name: "PageTooltipTag",
  components: {
    ATooltip,
  },
  setup() {
    const title = \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent
per conubia nostra, per inceptos himenaeos. Duis pharetra luctus lacus ut 
vestibulum. Maecenas ipsum lacus, lacinia quis posuere ut, pulvinar vitae dolor.
Integer eu nibh at nisi ullamcorper sagittis id vel leo. Integer feugiat 
faucibus libero, at maximus nisl suscipit posuere. Morbi nec enim nunc. 
Phasellus bibendum turpis ut ipsum egestas, sed sollicitudin elit convallis. 
Cras pharetra mi tristique sapien vestibulum lobortis. Nam eget bibendum metus, 
non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.\`;

    return {
      title,
    };
  },
};`}}var ge={name:`PageTooltipTag`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=me(),{codeJs:t}=he();return{codeHtml:e,codeJs:t,title:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, 
pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus. 
Donec scelerisque sollicitudin enim eu venenatis. Duis tincidunt laoreet ex, 
in pretium orci vestibulum eget. Class aptent taciti sociosqu ad litora torquent
per conubia nostra, per inceptos himenaeos. Duis pharetra luctus lacus ut 
vestibulum. Maecenas ipsum lacus, lacinia quis posuere ut, pulvinar vitae dolor.
Integer eu nibh at nisi ullamcorper sagittis id vel leo. Integer feugiat 
faucibus libero, at maximus nisl suscipit posuere. Morbi nec enim nunc. 
Phasellus bibendum turpis ut ipsum egestas, sed sollicitudin elit convallis. 
Cras pharetra mi tristique sapien vestibulum lobortis. Nam eget bibendum metus, 
non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.`}}};function _e(e,t,n,r,i,a){let o=g(`a-tooltip`),l=g(`aloha-example`);return m(),f(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_TAG_HEADER_`,description:`_A_TOOLTIP_GROUP_TAG_DESCRIPTION_`,props:`tag`},{default:c(()=>[h(o,{class:`a_btn a_btn_primary`,tag:`button`},{title:c(()=>[u(`div`,null,s(e.title),1)]),default:c(()=>[t[0]||=u(`span`,null,`Aloha`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var ve=_(ge,[[`render`,_e]]);function ye(){return{codeHtml:`<a-tooltip
  class="a_btn a_btn_primary"
  tag="button"
  :time-close="0"
>
  <span>0</span>
  
  <template
    v-slot:title
  >
    <div>0</div>
  </template>
</a-tooltip>

<a-tooltip
  class="a_btn a_btn_primary a_ml_3"
  tag="button"
  :time-close="100"
>
  <span>100</span>
  
  <template
    v-slot:title
  >
    <div>100</div>
  </template>
</a-tooltip>
<a-tooltip
  class="a_btn a_btn_primary a_ml_3"
  tag="button"
  :time-close="1000"
>
  <span>1000</span>
  
  <template
    v-slot:title
  >
    <div>1000</div>
  </template>
</a-tooltip>`}}function be(){return{codeJs:`import { 
  ATooltip,
} from "aloha-vue";
    
export default {
  name: "PageTooltipTimeClose",
  components: {
    ATooltip,
  },
};`}}var xe={name:`PageTooltipTag`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=ye(),{codeJs:t}=be();return{codeHtml:e,codeJs:t}}};function Se(e,t,n,r,i,a){let o=g(`a-tooltip`),s=g(`aloha-example`);return m(),f(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_TIME_CLOSE_HEADER_`,description:`_A_TOOLTIP_GROUP_TIME_CLOSE_DESCRIPTION_`,props:`time-close`},{default:c(()=>[h(o,{class:`a_btn a_btn_primary`,tag:`button`,"time-close":0},{title:c(()=>[...t[0]||=[u(`div`,null,`0`,-1)]]),default:c(()=>[t[1]||=u(`span`,null,`0`,-1)]),_:1}),h(o,{class:`a_btn a_btn_primary a_ml_3`,tag:`button`,"time-close":100},{title:c(()=>[...t[2]||=[u(`div`,null,`100`,-1)]]),default:c(()=>[t[3]||=u(`span`,null,`100`,-1)]),_:1}),h(o,{class:`a_btn a_btn_primary a_ml_3`,tag:`button`,"time-close":1e3},{title:c(()=>[...t[4]||=[u(`div`,null,`1000`,-1)]]),default:c(()=>[t[5]||=u(`span`,null,`1000`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var Ce=_(xe,[[`render`,Se]]);function we(){return{codeHtml:`<div class="a_d_flex a_flex_wrap a_gap_3">
  <a-tooltip
    v-for="time in times"
    :key="time"
    :time-open="time"
  >
    <a-button
      class="a_btn a_btn_secondary"
      :text="\`time-open: \${ time }\`"
    />

    <template v-slot:title>
      <span>{{ time }} ms</span>
    </template>
  </a-tooltip>
</div>`}}function Te(){return{codeJs:`import {
  AButton,
  ATooltip,
} from "aloha-vue";

export default {
  components: {
    AButton,
    ATooltip,
  },
  setup() {
    const times = [0, 300, 800];

    return {
      times,
    };
  },
};`}}var Ee={name:`PageTooltipTimeOpen`,components:{AlohaExample:n,AButton:i,ATooltip:r},setup(){let e=[0,300,800],{codeHtml:t}=we(),{codeJs:n}=Te();return{codeHtml:t,codeJs:n,times:e}}},De={class:`a_d_flex a_flex_wrap a_gap_3`};function $(e,t,n,r,i,l){let d=g(`a-button`),_=g(`a-tooltip`),v=g(`aloha-example`);return m(),f(v,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_TIME_OPEN_HEADER_`,description:`_A_TOOLTIP_GROUP_TIME_OPEN_DESCRIPTION_`,props:[`time-open`]},{default:c(()=>[u(`div`,De,[(m(!0),a(o,null,p(e.times,e=>(m(),f(_,{key:e,"time-open":e},{title:c(()=>[u(`span`,null,s(e)+` ms`,1)]),default:c(()=>[h(d,{class:`a_btn a_btn_secondary`,text:`time-open: ${e}`},null,8,[`text`])]),_:2},1032,[`time-open`]))),128))])]),_:1},8,[`code-html`,`code-js`])}var Oe=_(Ee,[[`render`,$]]);function ke(){return{codeHtml:`<a-tooltip
  class="a_btn a_btn_primary"
  tag="button"
  :width="200"
>
  <span>Aloha</span>
  
  <template
    v-slot:title
  >
    <div>Aloha</div>
  </template>
</a-tooltip>

<a-tooltip
  class="a_btn a_btn_primary a_ml_3"
  tag="button"
  :width="200"
>
  <span>a_text_center</span>
  
  <template
    v-slot:title
  >
    <div
      class="a_text_center"
    >Aloha</div>
  </template>
</a-tooltip>
<a-tooltip
  class="a_btn a_btn_primary a_ml_3"
  tag="button"
  width="20rem"
>
  <span>width="20rem"</span>

  <template v-slot:title>
    <div>Aloha</div>
  </template>
</a-tooltip>`}}function Ae(){return{codeJs:`import { 
  ATooltip,
} from "aloha-vue";
    
export default {
  name: "PageTooltipWidth",
  components: {
    ATooltip,
  },
};`}}var je={name:`PageTooltipWidth`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=ke(),{codeJs:t}=Ae();return{codeHtml:e,codeJs:t}}};function Me(e,t,n,r,i,a){let o=g(`a-tooltip`),s=g(`aloha-example`);return m(),f(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_WIDTH_HEADER_`,description:`_A_TOOLTIP_GROUP_WIDTH_DESCRIPTION_`,props:`width`},{default:c(()=>[h(o,{class:`a_btn a_btn_primary`,tag:`button`,width:200},{title:c(()=>[...t[0]||=[u(`div`,null,`Aloha`,-1)]]),default:c(()=>[t[1]||=u(`span`,null,`Aloha`,-1)]),_:1}),h(o,{class:`a_btn a_btn_primary a_ml_3`,tag:`button`,width:200},{title:c(()=>[...t[2]||=[u(`div`,{class:`a_text_center`},`Aloha`,-1)]]),default:c(()=>[t[3]||=u(`span`,null,`a_text_center`,-1)]),_:1}),h(o,{class:`a_btn a_btn_primary a_ml_3`,tag:`button`,width:`20rem`},{title:c(()=>[...t[4]||=[u(`div`,null,`Aloha`,-1)]]),default:c(()=>[t[5]||=u(`span`,null,`width="20rem"`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var Ne=_(je,[[`render`,Me]]);function Pe(){let e=d(()=>v({placeholder:`_A_TOOLTIP_COMPONENT_NAME_`}));return{pageTitle:d(()=>`ATooltip${e.value?` (${e.value})`:``}`)}}function Fe(){return{dataProps:[{name:`arrow-padding`,description:`_A_TOOLTIP_PROPS_ARROW_PADDING_DESCRIPTION_`,type:`Number / Function`,default:void 0,required:!1},{name:`floating-flip`,description:`_A_GLOBAL_PROPS_FLOATING_FLIP_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true })`,required:!1},{name:`floating-offset`,description:`_A_GLOBAL_PROPS_FLOATING_OFFSET_DESCRIPTION_`,type:`Number / Object`,default:6,required:!1},{name:`floating-shift`,description:`_A_GLOBAL_PROPS_FLOATING_SHIFT_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true, limiter: true })`,required:!1},{name:`id`,description:`_A_TOOLTIP_PROPS_ID_DESCRIPTION_`,type:`String`,default:`a_tooltip_{n}`,required:!1},{name:`is-close-by-button-invisible-in-viewport`,description:`_A_GLOBAL_PROPS_IS_CLOSE_BY_BUTTON_INVISIBLE_IN_VIEWPORT_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-hide`,description:`_A_TOOLTIP_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`max-width`,description:`_A_TOOLTIP_PROPS_MAX_WIDTH_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`min-width`,description:`_A_TOOLTIP_PROPS_MIN_WIDTH_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`placement`,description:`_A_TOOLTIP_PROPS_PLACEMENT_DESCRIPTION_`,type:`String`,default:`top`,required:!1},{name:`popper-container-id`,description:`_A_TOOLTIP_PROPS_POPPER_CONTAINER_ID_DESCRIPTION_`,type:`String`,default:`a_tooltip_container`,required:!1},{name:`render-description`,description:`_A_TOOLTIP_PROPS_RENDER_DESCRIPTION_DESCRIPTION_`,type:`String`,default:`always`,required:!1},{name:`show-arrow`,description:`_A_TOOLTIP_PROPS_SHOW_ARROW_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`tag`,description:`_A_TOOLTIP_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1},{name:`time-open`,description:`_A_TOOLTIP_PROPS_TIME_OPEN_DESCRIPTION_`,type:`Number`,default:0,required:!1},{name:`time-close`,description:`_A_TOOLTIP_PROPS_TIME_CLOSE_DESCRIPTION_`,type:`Number`,default:100,required:!1},{name:`width`,description:`_A_TOOLTIP_PROPS_WIDTH_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`without-aria-describedby`,description:`_A_TOOLTIP_PROPS_WITHOUT_ARIA_DESCRIBEDBY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1}]}}function Ie(){return{dataSlots:[{name:`default`,description:`_A_TOOLTIP_SLOT_DEFAULT_DESCRIPTION_`},{name:`title`,description:`_A_TOOLTIP_SLOT_TITLE_DESCRIPTION_`}]}}var Le={name:`PageTooltip`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:y,PageTooltipBasic:N,PageTooltipTimeOpen:Oe,PageTooltipPlacement:pe,PageTooltipIsHide:J,PageTooltipIconButton:U,PageTooltipTag:ve,PageTooltipMaxWidth:se,PageTooltipWidth:Ne,PageTooltipTimeClose:Ce,PageTooltipHideArrow:R,PageTooltipFloatingOffset:ne,PageTooltipArrowPadding:T,PageTooltipArrowPaddingFunction:O},setup(){let{pageTitle:e}=Pe(),{dataProps:t}=Fe(),{dataSlots:n}=Ie();return{dataProps:t,dataSlots:n,pageTitle:e}}};function Re(e,t,n,r,i,a){let o=g(`a-translation`),s=g(`page-tooltip-basic`),l=g(`page-tooltip-icon-button`),u=g(`page-tooltip-placement`),d=g(`page-tooltip-time-open`),p=g(`page-tooltip-is-hide`),_=g(`page-tooltip-tag`),v=g(`page-tooltip-max-width`),y=g(`page-tooltip-width`),b=g(`page-tooltip-time-close`),x=g(`page-tooltip-hide-arrow`),S=g(`page-tooltip-floating-offset`),C=g(`page-tooltip-arrow-padding`),w=g(`page-tooltip-arrow-padding-function`),T=g(`aloha-table-props`),E=g(`aloha-table-css-vars`),D=g(`aloha-page`);return m(),f(D,{"page-title":e.pageTitle},{body:c(()=>[h(o,{tag:`p`,html:`_A_TOOLTIP_COMPONENT_DESCRIPTION_`}),h(o,{tag:`p`,html:`_A_TOOLTIP_A11Y_DESCRIPTION_`}),h(s),h(l),h(u),h(d),h(p),h(_),h(v),h(y),h(b),h(x),h(S),h(C),h(w),h(T,{data:e.dataProps},null,8,[`data`]),h(T,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),h(E,{files:`utils/tooltip`})]),_:1},8,[`page-title`])}var ze=_(Le,[[`render`,Re]]);export{ze as default};