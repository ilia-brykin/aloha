import{t as e}from"./chunk.AlohaPage.Ce-4LVHX.js";import{t}from"./chunk.AlohaTableProps.DxXgzrvQ.js";import{t as n}from"./chunk.AlohaExample.j9Vizbxj.js";import{o as r,t as i}from"./chunk.AButton.Bqcin1Q7.js";import{Jt as a,Kt as o,Qt as s,Xt as c,Yt as l,_n as u,hn as d,jn as f,pn as p,tn as m,wn as h,xn as g}from"./chunk.vendor.DfDYYihs.js";import{t as _}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as v,t as y}from"./chunk.ATranslation.C7PPB2JP.js";import{_ as b}from"./chunk.AFieldset.DpbZ822P.js";function x(){return{codeHtml:`<a-tooltip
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
};`}}var C={name:`PageTooltipArrowPadding`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=x(),{codeJs:t}=S();return{codeHtml:e,codeJs:t}}};function w(e,t,n,r,i,a){let o=u(`a-tooltip`),s=u(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_ARROW_PADDING_HEADER_`,description:`_A_TOOLTIP_GROUP_ARROW_PADDING_DESCRIPTION_`,props:`arrow-padding`},{default:g(()=>[m(o,{class:`a_btn a_btn_primary`,tag:`button`,"arrow-padding":35},{title:g(()=>[...t[0]||=[l(`div`,null,`Aloha`,-1)]]),default:g(()=>[t[1]||=l(`span`,null,`Aloha`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var T=_(C,[[`render`,w]]);function E(){return{codeHtml:`<a-tooltip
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
pulvinar facilisis justo mollis, auctor consequat urna. Morbi a bibendum metus.`}}};function te(e,t,n,r,i,a){let o=u(`a-tooltip`),s=u(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_ARROW_PADDING_FUNCTION_HEADER_`,description:`_A_TOOLTIP_GROUP_ARROW_PADDING_FUNCTION_DESCRIPTION_`,props:`arrow-padding`},{default:g(()=>[m(o,{class:`a_btn a_btn_primary`,tag:`button`,"arrow-padding":e.arrowPaddingCallback},{title:g(()=>[l(`div`,null,f(e.title),1)]),default:g(()=>[t[0]||=l(`span`,null,`Aloha`,-1)]),_:1},8,[`arrow-padding`])]),_:1},8,[`code-html`,`code-js`])}var O=_(ee,[[`render`,te]]);function k(){return{codeHtml:`<a-tooltip>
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
};`}}var j={name:`PageTooltipBasic`,components:{AlohaExample:n,AButton:i,ATooltip:r,ATranslation:y},setup(){let{codeHtml:e}=k(),{codeJs:t}=A();return{codeHtml:e,codeJs:t}}};function M(e,t,n,r,i,a){let o=u(`a-button`),s=u(`a-translation`),l=u(`a-tooltip`),d=u(`aloha-example`);return p(),c(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_TOOLTIP_BASIC_DESCRIPTION_`,slots:[`default`,`title`]},{default:g(()=>[m(l,null,{title:g(()=>[m(s,{text:`_A_TOOLTIP_EXAMPLE_SAVE_TITLE_`})]),default:g(()=>[m(o,{class:`a_btn a_btn_primary`,text:`_A_TOOLTIP_EXAMPLE_SAVE_`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var N=_(j,[[`render`,M]]);function P(){return{codeHtml:`<a-tooltip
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
};`}}var I={name:`PageTooltipHideArrow`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=P(),{codeJs:t}=F();return{codeHtml:e,codeJs:t}}};function L(e,t,n,r,i,a){let o=u(`a-tooltip`),s=u(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_HIDE_ARROW_HEADER_`,description:`_A_TOOLTIP_GROUP_HIDE_ARROW_DESCRIPTION_`,props:`show-arrow`},{default:g(()=>[m(o,{class:`a_btn a_btn_primary`,tag:`button`,"show-arrow":!1},{title:g(()=>[...t[0]||=[l(`div`,null,`Aloha`,-1)]]),default:g(()=>[t[1]||=l(`span`,null,`Aloha`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var R=_(I,[[`render`,L]]);function z(){return{codeHtml:`<a-tooltip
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
};`}}var V={name:`PageTooltipIconButton`,components:{AlohaExample:n,AButton:i,ATooltip:r,ATranslation:y},setup(){let{codeHtml:e}=z(),{codeJs:t}=B();return{codeHtml:e,codeJs:t}}};function H(e,t,n,r,i,a){let o=u(`a-button`),s=u(`a-translation`),l=u(`a-tooltip`),d=u(`aloha-example`);return p(),c(d,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_ICON_BUTTON_HEADER_`,description:`_A_TOOLTIP_GROUP_ICON_BUTTON_DESCRIPTION_`,props:[`without-aria-describedby`]},{default:g(()=>[m(l,{"without-aria-describedby":!0},{title:g(()=>[m(s,{text:`_A_TOOLTIP_EXAMPLE_SETTINGS_`})]),default:g(()=>[m(o,{class:`a_btn a_btn_secondary`,"aria-label":`_A_TOOLTIP_EXAMPLE_SETTINGS_`,"icon-left":`Gear`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var U=_(V,[[`render`,H]]);function W(){return{codeHtml:`<a-one-checkbox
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
};`}}var K={name:`PageTooltipIsHide`,components:{AlohaExample:n,AButton:i,AOneCheckbox:b,ATooltip:r,ATranslation:y},setup(){let e=h(!1),{codeHtml:t}=W(),{codeJs:n}=G();return{codeHtml:t,codeJs:n,isHide:e}}};function q(e,t,n,r,i,a){let o=u(`a-one-checkbox`),s=u(`a-button`),l=u(`a-translation`),d=u(`a-tooltip`),f=u(`aloha-example`);return p(),c(f,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_IS_HIDE_HEADER_`,description:`_A_TOOLTIP_GROUP_IS_HIDE_DESCRIPTION_`,props:[`is-hide`]},{default:g(()=>[m(o,{class:`a_mb_3`,modelValue:e.isHide,"onUpdate:modelValue":t[0]||=t=>e.isHide=t,label:`is-hide`},null,8,[`modelValue`]),m(d,{"is-hide":e.isHide},{title:g(()=>[m(l,{text:`_A_TOOLTIP_EXAMPLE_SAVE_TITLE_`})]),default:g(()=>[m(s,{class:`a_btn a_btn_primary`,text:`_A_TOOLTIP_EXAMPLE_SAVE_`})]),_:1},8,[`is-hide`])]),_:1},8,[`code-html`,`code-js`])}var J=_(K,[[`render`,q]]);function Y(){return{codeHtml:`<a-tooltip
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
};`}}var Z={name:`PageTooltipFloatingOffset`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=Y(),{codeJs:t}=X();return{codeHtml:e,codeJs:t}}};function Q(e,t,n,r,i,a){let o=u(`a-tooltip`),s=u(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_FLOATING_OFFSET_HEADER_`,description:`_A_TOOLTIP_GROUP_FLOATING_OFFSET_DESCRIPTION_`,props:`floating-offset`},{default:g(()=>[m(o,{class:`a_btn a_btn_secondary`,tag:`button`,"floating-offset":30},{title:g(()=>[...t[0]||=[l(`div`,null,`:floating-offset="30"`,-1)]]),default:g(()=>[t[1]||=l(`span`,null,`:floating-offset="30"`,-1)]),_:1}),m(o,{class:`a_btn a_btn_secondary a_ml_3`,tag:`button`,"floating-offset":0},{title:g(()=>[...t[2]||=[l(`div`,null,`:floating-offset="0"`,-1)]]),default:g(()=>[t[3]||=l(`span`,null,`:floating-offset="0"`,-1)]),_:1}),m(o,{class:`a_btn a_btn_secondary a_ml_3`,tag:`button`,"floating-offset":{crossAxis:30}},{title:g(()=>[...t[4]||=[l(`div`,null,`:floating-offset="{ crossAxis: 30 }"`,-1)]]),default:g(()=>[t[5]||=l(`span`,null,`:floating-offset="{ crossAxis: 30 }"`,-1)]),_:1}),m(o,{class:`a_btn a_btn_secondary a_ml_3`,tag:`button`,"floating-offset":{mainAxis:16,crossAxis:-30}},{title:g(()=>[...t[6]||=[l(`div`,null,`:floating-offset="{ mainAxis: 16, crossAxis: -30 }"`,-1)]]),default:g(()=>[t[7]||=l(`span`,null,`:floating-offset="{ mainAxis: 16, crossAxis: -30 }"`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var ne=_(Z,[[`render`,Q]]);function re(){return{codeHtml:`<a-tooltip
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
non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.`}}};function oe(e,t,n,r,i,a){let o=u(`a-tooltip`),s=u(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_MAX_WIDTH_HEADER_`,description:`_A_TOOLTIP_GROUP_MAX_WIDTH_DESCRIPTION_`,props:`max-width`},{default:g(()=>[m(o,{class:`a_btn a_btn_primary`,tag:`button`,"max-width":300},{title:g(()=>[l(`div`,null,f(e.title),1)]),default:g(()=>[t[0]||=l(`span`,null,`Aloha`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var se=_(ae,[[`render`,oe]]);function ce(){return{codeHtml:`<div class="a_d_flex a_flex_wrap a_gap_3">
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
};`}}var ue={name:`PageTooltipPlacement`,components:{AlohaExample:n,AButton:i,ATooltip:r},setup(){let e=[`top`,`right`,`bottom`,`left`,`top-start`,`bottom-end`],{codeHtml:t}=ce(),{codeJs:n}=le();return{codeHtml:t,codeJs:n,placements:e}}},de={class:`a_d_flex a_flex_wrap a_gap_3`};function fe(e,t,n,r,i,a){let h=u(`a-button`),_=u(`a-tooltip`),v=u(`aloha-example`);return p(),c(v,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_PLACEMENT_HEADER_`,description:`_A_TOOLTIP_GROUP_PLACEMENT_DESCRIPTION_`,props:[`placement`]},{default:g(()=>[l(`div`,de,[(p(!0),s(o,null,d(e.placements,e=>(p(),c(_,{key:e,placement:e},{title:g(()=>[l(`span`,null,f(e),1)]),default:g(()=>[m(h,{class:`a_btn a_btn_secondary`,text:e},null,8,[`text`])]),_:2},1032,[`placement`]))),128))])]),_:1},8,[`code-html`,`code-js`])}var pe=_(ue,[[`render`,fe]]);function me(){return{codeHtml:`<a-tooltip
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
non dictum mauris. Nulla at tellus sagittis, viverra est a, bibendum metus.`}}};function _e(e,t,n,r,i,a){let o=u(`a-tooltip`),s=u(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_TAG_HEADER_`,description:`_A_TOOLTIP_GROUP_TAG_DESCRIPTION_`,props:`tag`},{default:g(()=>[m(o,{class:`a_btn a_btn_primary`,tag:`button`},{title:g(()=>[l(`div`,null,f(e.title),1)]),default:g(()=>[t[0]||=l(`span`,null,`Aloha`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var ve=_(ge,[[`render`,_e]]);function ye(){return{codeHtml:`<a-tooltip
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
};`}}var xe={name:`PageTooltipTag`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=ye(),{codeJs:t}=be();return{codeHtml:e,codeJs:t}}};function Se(e,t,n,r,i,a){let o=u(`a-tooltip`),s=u(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_TIME_CLOSE_HEADER_`,description:`_A_TOOLTIP_GROUP_TIME_CLOSE_DESCRIPTION_`,props:`time-close`},{default:g(()=>[m(o,{class:`a_btn a_btn_primary`,tag:`button`,"time-close":0},{title:g(()=>[...t[0]||=[l(`div`,null,`0`,-1)]]),default:g(()=>[t[1]||=l(`span`,null,`0`,-1)]),_:1}),m(o,{class:`a_btn a_btn_primary a_ml_3`,tag:`button`,"time-close":100},{title:g(()=>[...t[2]||=[l(`div`,null,`100`,-1)]]),default:g(()=>[t[3]||=l(`span`,null,`100`,-1)]),_:1}),m(o,{class:`a_btn a_btn_primary a_ml_3`,tag:`button`,"time-close":1e3},{title:g(()=>[...t[4]||=[l(`div`,null,`1000`,-1)]]),default:g(()=>[t[5]||=l(`span`,null,`1000`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var Ce=_(xe,[[`render`,Se]]);function we(){return{codeHtml:`<div class="a_d_flex a_flex_wrap a_gap_3">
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
};`}}var Ee={name:`PageTooltipTimeOpen`,components:{AlohaExample:n,AButton:i,ATooltip:r},setup(){let e=[0,300,800],{codeHtml:t}=we(),{codeJs:n}=Te();return{codeHtml:t,codeJs:n,times:e}}},De={class:`a_d_flex a_flex_wrap a_gap_3`};function $(e,t,n,r,i,a){let h=u(`a-button`),_=u(`a-tooltip`),v=u(`aloha-example`);return p(),c(v,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_TIME_OPEN_HEADER_`,description:`_A_TOOLTIP_GROUP_TIME_OPEN_DESCRIPTION_`,props:[`time-open`]},{default:g(()=>[l(`div`,De,[(p(!0),s(o,null,d(e.times,e=>(p(),c(_,{key:e,"time-open":e},{title:g(()=>[l(`span`,null,f(e)+` ms`,1)]),default:g(()=>[m(h,{class:`a_btn a_btn_secondary`,text:`time-open: ${e}`},null,8,[`text`])]),_:2},1032,[`time-open`]))),128))])]),_:1},8,[`code-html`,`code-js`])}var Oe=_(Ee,[[`render`,$]]);function ke(){return{codeHtml:`<a-tooltip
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
};`}}var je={name:`PageTooltipWidth`,components:{AlohaExample:n,ATooltip:r},setup(){let{codeHtml:e}=ke(),{codeJs:t}=Ae();return{codeHtml:e,codeJs:t}}};function Me(e,t,n,r,i,a){let o=u(`a-tooltip`),s=u(`aloha-example`);return p(),c(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_TOOLTIP_GROUP_WIDTH_HEADER_`,description:`_A_TOOLTIP_GROUP_WIDTH_DESCRIPTION_`,props:`width`},{default:g(()=>[m(o,{class:`a_btn a_btn_primary`,tag:`button`,width:200},{title:g(()=>[...t[0]||=[l(`div`,null,`Aloha`,-1)]]),default:g(()=>[t[1]||=l(`span`,null,`Aloha`,-1)]),_:1}),m(o,{class:`a_btn a_btn_primary a_ml_3`,tag:`button`,width:200},{title:g(()=>[...t[2]||=[l(`div`,{class:`a_text_center`},`Aloha`,-1)]]),default:g(()=>[t[3]||=l(`span`,null,`a_text_center`,-1)]),_:1}),m(o,{class:`a_btn a_btn_primary a_ml_3`,tag:`button`,width:`20rem`},{title:g(()=>[...t[4]||=[l(`div`,null,`Aloha`,-1)]]),default:g(()=>[t[5]||=l(`span`,null,`width="20rem"`,-1)]),_:1})]),_:1},8,[`code-html`,`code-js`])}var Ne=_(je,[[`render`,Me]]);function Pe(){let e=a(()=>v({placeholder:`_A_TOOLTIP_COMPONENT_NAME_`}));return{pageTitle:a(()=>`ATooltip${e.value?` (${e.value})`:``}`)}}function Fe(){return{dataProps:[{name:`arrow-padding`,description:`_A_TOOLTIP_PROPS_ARROW_PADDING_DESCRIPTION_`,type:`Number / Function`,default:void 0,required:!1},{name:`floating-flip`,description:`_A_GLOBAL_PROPS_FLOATING_FLIP_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true })`,required:!1},{name:`floating-offset`,description:`_A_GLOBAL_PROPS_FLOATING_OFFSET_DESCRIPTION_`,type:`Number / Object`,default:6,required:!1},{name:`floating-shift`,description:`_A_GLOBAL_PROPS_FLOATING_SHIFT_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true, limiter: true })`,required:!1},{name:`id`,description:`_A_TOOLTIP_PROPS_ID_DESCRIPTION_`,type:`String`,default:`a_tooltip_{n}`,required:!1},{name:`is-close-by-button-invisible-in-viewport`,description:`_A_GLOBAL_PROPS_IS_CLOSE_BY_BUTTON_INVISIBLE_IN_VIEWPORT_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-hide`,description:`_A_TOOLTIP_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`max-width`,description:`_A_TOOLTIP_PROPS_MAX_WIDTH_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`min-width`,description:`_A_TOOLTIP_PROPS_MIN_WIDTH_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`placement`,description:`_A_TOOLTIP_PROPS_PLACEMENT_DESCRIPTION_`,type:`String`,default:`top`,required:!1},{name:`popper-container-id`,description:`_A_TOOLTIP_PROPS_POPPER_CONTAINER_ID_DESCRIPTION_`,type:`String`,default:`a_tooltip_container`,required:!1},{name:`render-description`,description:`_A_TOOLTIP_PROPS_RENDER_DESCRIPTION_DESCRIPTION_`,type:`String`,default:`always`,required:!1},{name:`show-arrow`,description:`_A_TOOLTIP_PROPS_SHOW_ARROW_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`tag`,description:`_A_TOOLTIP_PROPS_TAG_DESCRIPTION_`,type:`String`,default:`span`,required:!1},{name:`time-open`,description:`_A_TOOLTIP_PROPS_TIME_OPEN_DESCRIPTION_`,type:`Number`,default:0,required:!1},{name:`time-close`,description:`_A_TOOLTIP_PROPS_TIME_CLOSE_DESCRIPTION_`,type:`Number`,default:100,required:!1},{name:`width`,description:`_A_TOOLTIP_PROPS_WIDTH_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1},{name:`without-aria-describedby`,description:`_A_TOOLTIP_PROPS_WITHOUT_ARIA_DESCRIBEDBY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1}]}}function Ie(){return{dataSlots:[{name:`default`,description:`_A_TOOLTIP_SLOT_DEFAULT_DESCRIPTION_`},{name:`title`,description:`_A_TOOLTIP_SLOT_TITLE_DESCRIPTION_`}]}}var Le={name:`PageTooltip`,components:{AlohaPage:e,AlohaTableProps:t,ATranslation:y,PageTooltipBasic:N,PageTooltipTimeOpen:Oe,PageTooltipPlacement:pe,PageTooltipIsHide:J,PageTooltipIconButton:U,PageTooltipTag:ve,PageTooltipMaxWidth:se,PageTooltipWidth:Ne,PageTooltipTimeClose:Ce,PageTooltipHideArrow:R,PageTooltipFloatingOffset:ne,PageTooltipArrowPadding:T,PageTooltipArrowPaddingFunction:O},setup(){let{pageTitle:e}=Pe(),{dataProps:t}=Fe(),{dataSlots:n}=Ie();return{dataProps:t,dataSlots:n,pageTitle:e}}};function Re(e,t,n,r,i,a){let o=u(`a-translation`),s=u(`page-tooltip-basic`),l=u(`page-tooltip-icon-button`),d=u(`page-tooltip-placement`),f=u(`page-tooltip-time-open`),h=u(`page-tooltip-is-hide`),_=u(`page-tooltip-tag`),v=u(`page-tooltip-max-width`),y=u(`page-tooltip-width`),b=u(`page-tooltip-time-close`),x=u(`page-tooltip-hide-arrow`),S=u(`page-tooltip-floating-offset`),C=u(`page-tooltip-arrow-padding`),w=u(`page-tooltip-arrow-padding-function`),T=u(`aloha-table-props`),E=u(`aloha-table-css-vars`),D=u(`aloha-page`);return p(),c(D,{"page-title":e.pageTitle},{body:g(()=>[m(o,{tag:`p`,html:`_A_TOOLTIP_COMPONENT_DESCRIPTION_`}),m(o,{tag:`p`,html:`_A_TOOLTIP_A11Y_DESCRIPTION_`}),m(s),m(l),m(d),m(f),m(h),m(_),m(v),m(y),m(b),m(x),m(S),m(C),m(w),m(T,{data:e.dataProps},null,8,[`data`]),m(T,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),m(E,{files:`utils/tooltip`})]),_:1},8,[`page-title`])}var ze=_(Le,[[`render`,Re]]);export{ze as default};