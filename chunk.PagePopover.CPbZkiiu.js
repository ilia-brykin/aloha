import{t as e}from"./chunk.AlohaPage.CEsK_Idy.js";import{t}from"./chunk.AlohaTableCssVars.DK8SJwyF.js";import{t as n}from"./chunk.AlohaTableProps.BwWfUSZn.js";import{t as r}from"./chunk.AlohaTableTranslate.B5R_YjqN.js";import{t as i}from"./chunk.AlohaExample.CvNnoriR.js";import{t as a}from"./chunk.APopover.Cs28EKpF.js";import{l as o,t as s}from"./chunk.ATranslation.BS_RhtrQ.js";import{$t as c,Mn as l,Qt as u,Sn as d,Tn as f,Xt as p,Yt as m,Zt as h,cn as g,mn as _,nn as v,vn as y}from"./chunk.vendor.BtQAk4eC.js";import{t as b}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{p as x,t as S}from"./chunk.AButton.Zqif4C8n.js";import{t as C}from"./chunk.AInput.wus2-8oD.js";import{t as ee}from"./chunk.ASelect.2OcluSQc.js";function w(){return{codeHtml:`<a-popover
  button-text="_A_POPOVER_EXAMPLE_BUTTON_"
  header="_A_POPOVER_EXAMPLE_HEADER_"
>
  <a-translation
    class="a_mb_0"
    tag="p"
    text="_A_POPOVER_EXAMPLE_TEXT_"
  />
</a-popover>`}}function T(){return{codeJs:`import {
  APopover,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    APopover,
    ATranslation,
  },
};`}}var E={name:`PagePopoverBasic`,components:{APopover:a,ATranslation:s,AlohaExample:i},setup(){let{codeHtml:e}=w(),{codeJs:t}=T();return{codeHtml:e,codeJs:t}}};function D(e,t,n,r,i,a){let o=y(`a-translation`),s=y(`a-popover`),c=y(`aloha-example`);return _(),h(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,description:`_A_POPOVER_GROUP_BASIC_DESCRIPTION_`},{default:d(()=>[v(s,{"button-text":`_A_POPOVER_EXAMPLE_BUTTON_`,header:`_A_POPOVER_EXAMPLE_HEADER_`},{default:d(()=>[v(o,{class:`a_mb_0`,tag:`p`,text:`_A_POPOVER_EXAMPLE_TEXT_`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var O=b(E,[[`render`,D]]);function k(){return{codeHtml:`<a-popover
  button-text="_A_POPOVER_EXAMPLE_RENAME_"
  header="_A_POPOVER_EXAMPLE_RENAME_"
>
  <a-input
    v-model="name"
    label="_A_POPOVER_EXAMPLE_NAME_"
  />
  <template #footer="{ close }">
    <a-button
      class="a_btn a_btn_secondary"
      text="_A_POPOVER_EXAMPLE_CANCEL_"
      @click="close"
    />
    <a-button
      class="a_btn a_btn_primary"
      text="_A_POPOVER_EXAMPLE_SAVE_"
      @click="save(close)"
    />
  </template>
</a-popover>
<p v-if="saved">{{ saved }}</p>`}}function A(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AInput,
  APopover,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AInput,
    APopover,
  },
  setup() {
    const name = ref("Report 2026");
    const saved = ref("");
    // close() of the slot: the popover closes and the focus goes back to the button
    const save = close => {
      saved.value = name.value;
      close();
    };

    return {
      name,
      save,
      saved,
    };
  },
};`}}var j={name:`PagePopoverForm`,components:{AButton:S,AInput:C,APopover:a,AlohaExample:i},setup(){let{codeHtml:e}=k(),{codeJs:t}=A(),n=f(`Report 2026`),r=f(``);return{codeHtml:e,codeJs:t,name:n,save:e=>{r.value=n.value,e()},saved:r}}},M={key:0,class:`a_mt_3`};function N(e,t,n,r,i,a){let o=y(`a-input`),s=y(`a-button`),f=y(`a-popover`),p=y(`aloha-example`);return _(),h(p,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_POPOVER_GROUP_FORM_HEADER_`,description:`_A_POPOVER_GROUP_FORM_DESCRIPTION_`},{default:d(()=>[v(f,{"button-text":`_A_POPOVER_EXAMPLE_RENAME_`,header:`_A_POPOVER_EXAMPLE_RENAME_`},{footer:d(({close:t})=>[v(s,{class:`a_btn a_btn_secondary`,text:`_A_POPOVER_EXAMPLE_CANCEL_`,onClick:t},null,8,[`onClick`]),v(s,{class:`a_btn a_btn_primary`,text:`_A_POPOVER_EXAMPLE_SAVE_`,onClick:n=>e.save(t)},null,8,[`onClick`])]),default:d(()=>[v(o,{modelValue:e.name,"onUpdate:modelValue":t[0]||=t=>e.name=t,label:`_A_POPOVER_EXAMPLE_NAME_`},null,8,[`modelValue`])]),_:1}),e.saved?(_(),c(`p`,M,l(e.saved),1)):u(``,!0)]),_:1},8,[`code-html`,`code-js`])}var P=b(j,[[`render`,N]]);function F(){return{codeHtml:`<a-popover
  :has-close-button="false"
  button-text="_A_POPOVER_EXAMPLE_HOVER_BUTTON_"
  trigger="hover"
>
  <a-translation
    class="a_mb_0"
    tag="p"
    text="_A_POPOVER_EXAMPLE_HOVER_TEXT_"
  />
</a-popover>`}}function I(){return{codeJs:`import {
  APopover,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    APopover,
    ATranslation,
  },
};`}}var L={name:`PagePopoverHover`,components:{APopover:a,ATranslation:s,AlohaExample:i},setup(){let{codeHtml:e}=F(),{codeJs:t}=I();return{codeHtml:e,codeJs:t}}};function R(e,t,n,r,i,a){let o=y(`a-translation`),s=y(`a-popover`),c=y(`aloha-example`);return _(),h(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_POPOVER_GROUP_HOVER_HEADER_`,description:`_A_POPOVER_GROUP_HOVER_DESCRIPTION_`},{default:d(()=>[v(s,{"has-close-button":!1,"button-text":`_A_POPOVER_EXAMPLE_HOVER_BUTTON_`,trigger:`hover`},{default:d(()=>[v(o,{class:`a_mb_0`,tag:`p`,text:`_A_POPOVER_EXAMPLE_HOVER_TEXT_`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var z=b(L,[[`render`,R]]);function B(){return{codeHtml:`<a-popover
  button-class="a_btn a_btn_link"
  button-icon-left="ChatSquareText"
  button-text-screen-reader="_A_POPOVER_EXAMPLE_HELP_"
  button-title="_A_POPOVER_EXAMPLE_HELP_"
  header="_A_POPOVER_EXAMPLE_HELP_"
  placement="right"
>
  <a-translation
    class="a_mb_0"
    tag="p"
    text="_A_POPOVER_EXAMPLE_HELP_TEXT_"
  />
</a-popover>`}}function V(){return{codeJs:`import {
  APopover,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    APopover,
    ATranslation,
  },
};`}}var H={name:`PagePopoverIcon`,components:{APopover:a,ATranslation:s,AlohaExample:i},setup(){let{codeHtml:e}=B(),{codeJs:t}=V();return{codeHtml:e,codeJs:t}}};function U(e,t,n,r,i,a){let o=y(`a-translation`),s=y(`a-popover`),c=y(`aloha-example`);return _(),h(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_POPOVER_GROUP_ICON_HEADER_`,description:`_A_POPOVER_GROUP_ICON_DESCRIPTION_`},{default:d(()=>[v(s,{"button-class":`a_btn a_btn_link`,"button-icon-left":`ChatSquareText`,"button-text-screen-reader":`_A_POPOVER_EXAMPLE_HELP_`,"button-title":`_A_POPOVER_EXAMPLE_HELP_`,header:`_A_POPOVER_EXAMPLE_HELP_`,placement:`right`},{default:d(()=>[v(o,{class:`a_mb_0`,tag:`p`,text:`_A_POPOVER_EXAMPLE_HELP_TEXT_`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var W=b(H,[[`render`,U]]);function G(){return{codeHtml:`<a-button
  class="a_btn a_btn_outline_primary"
  text="_A_POPOVER_EXAMPLE_TOGGLE_"
  @click="isOpen = !isOpen"
/>
<a-popover
  v-model="isOpen"
  :close-on-click-outside="false"
  button-text="_A_POPOVER_EXAMPLE_BUTTON_"
  @close="lastEvent = { close: $event }"
  @open="lastEvent = { open: $event }"
>
  <a-translation
    class="a_mb_0"
    tag="p"
    text="_A_POPOVER_EXAMPLE_TEXT_"
  />
</a-popover>
<pre>v-model: {{ isOpen }}, {{ lastEvent }}</pre>`}}function K(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  APopover,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    AButton,
    APopover,
    ATranslation,
  },
  setup() {
    const isOpen = ref(false);
    // open / close get { trigger }: click, hover, close, escape, outside, focusout, api or model
    const lastEvent = ref(undefined);

    return {
      isOpen,
      lastEvent,
    };
  },
};`}}var q={name:`PagePopoverModel`,components:{AButton:S,APopover:a,ATranslation:s,AlohaExample:i},setup(){let{codeHtml:e}=G(),{codeJs:t}=K();return{codeHtml:e,codeJs:t,isOpen:f(!1),lastEvent:f(void 0)}}},te={class:`a_mt_3`};function J(e,t,n,r,i,a){let o=y(`a-button`),s=y(`a-translation`),c=y(`a-popover`),u=y(`aloha-example`);return _(),h(u,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_POPOVER_GROUP_MODEL_HEADER_`,description:`_A_POPOVER_GROUP_MODEL_DESCRIPTION_`},{default:d(()=>[v(o,{class:`a_mr_3 a_btn a_btn_outline_primary`,text:`_A_POPOVER_EXAMPLE_TOGGLE_`,onClick:t[0]||=t=>e.isOpen=!e.isOpen}),v(c,{modelValue:e.isOpen,"onUpdate:modelValue":t[1]||=t=>e.isOpen=t,"close-on-click-outside":!1,"button-text":`_A_POPOVER_EXAMPLE_BUTTON_`,onClose:t[2]||=t=>e.lastEvent={close:t},onOpen:t[3]||=t=>e.lastEvent={open:t}},{default:d(()=>[v(s,{class:`a_mb_0`,tag:`p`,text:`_A_POPOVER_EXAMPLE_TEXT_`})]),_:1},8,[`modelValue`]),p(`pre`,te,`v-model: `+l(e.isOpen)+`, `+l(e.lastEvent),1)]),_:1},8,[`code-html`,`code-js`])}var Y=b(q,[[`render`,J]]);function X(){return{codeHtml:`<a-popover
  button-text="_A_POPOVER_EXAMPLE_BUTTON_"
  header="_A_POPOVER_EXAMPLE_HEADER_"
>
  <a-translation
    tag="p"
    text="_A_POPOVER_EXAMPLE_TEXT_"
  />
  <a-popover
    button-class="a_btn a_btn_link"
    button-text="_A_POPOVER_EXAMPLE_HELP_"
    placement="right"
  >
    <a-translation
      class="a_mb_0"
      tag="p"
      text="_A_POPOVER_EXAMPLE_HELP_TEXT_"
    />
  </a-popover>
</a-popover>`}}function Z(){return{codeJs:`import {
  APopover,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    APopover,
    ATranslation,
  },
};`}}var Q={name:`PagePopoverNested`,components:{APopover:a,ATranslation:s,AlohaExample:i},setup(){let{codeHtml:e}=X(),{codeJs:t}=Z();return{codeHtml:e,codeJs:t}}};function ne(e,t,n,r,i,a){let o=y(`a-translation`),s=y(`a-popover`),c=y(`aloha-example`);return _(),h(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_POPOVER_GROUP_NESTED_HEADER_`,description:`_A_POPOVER_GROUP_NESTED_DESCRIPTION_`},{default:d(()=>[v(s,{"button-text":`_A_POPOVER_EXAMPLE_BUTTON_`,header:`_A_POPOVER_EXAMPLE_HEADER_`},{default:d(()=>[v(o,{tag:`p`,text:`_A_POPOVER_EXAMPLE_TEXT_`}),v(s,{"button-class":`a_btn a_btn_link`,"button-text":`_A_POPOVER_EXAMPLE_HELP_`,placement:`right`},{default:d(()=>[v(o,{class:`a_mb_0`,tag:`p`,text:`_A_POPOVER_EXAMPLE_HELP_TEXT_`})]),_:1})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var re=b(Q,[[`render`,ne]]);function ie(){return{codeHtml:`<a-select
  v-model="placement"
  :data="placements"
  :deselectable="false"
  key-id="id"
  key-label="id"
  label="placement"
  type="select"
/>
<a-popover
  :placement="placement"
  button-text="_A_POPOVER_EXAMPLE_BUTTON_"
>
  <a-translation
    class="a_mb_0"
    tag="p"
    text="_A_POPOVER_EXAMPLE_TEXT_"
  />
</a-popover>`}}function ae(){return{codeJs:`import {
  ref,
} from "vue";

import {
  APlacements,
  APopover,
  ASelect,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    APopover,
    ASelect,
    ATranslation,
  },
  setup() {
    const placement = ref("top");
    // "auto…": the side with the most space
    const placements = APlacements.map(id => ({ id }));

    return {
      placement,
      placements,
    };
  },
};`}}var oe={name:`PagePopoverPlacement`,components:{APopover:a,ASelect:ee,ATranslation:s,AlohaExample:i},setup(){let{codeHtml:e}=ie(),{codeJs:t}=ae();return{codeHtml:e,codeJs:t,placement:f(`top`),placements:x.map(e=>({id:e}))}}},se={class:`a_columns a_columns_count_12 a_mb_3`},ce={class:`a_column a_column_6 a_column_12_touch`},le={class:`a_text_center a_py_5`};function ue(e,t,n,r,i,a){let o=y(`a-select`),s=y(`a-translation`),c=y(`a-popover`),l=y(`aloha-example`);return _(),h(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_POPOVER_GROUP_PLACEMENT_HEADER_`,description:`_A_POPOVER_GROUP_PLACEMENT_DESCRIPTION_`},{default:d(()=>[p(`div`,se,[p(`div`,ce,[v(o,{modelValue:e.placement,"onUpdate:modelValue":t[0]||=t=>e.placement=t,data:e.placements,deselectable:!1,"key-id":`id`,"key-label":`id`,label:`placement`,type:`select`},null,8,[`modelValue`,`data`])])]),p(`div`,le,[v(c,{placement:e.placement,"button-text":`_A_POPOVER_EXAMPLE_BUTTON_`},{default:d(()=>[v(s,{class:`a_mb_0`,tag:`p`,text:`_A_POPOVER_EXAMPLE_TEXT_`})]),_:1},8,[`placement`])])]),_:1},8,[`code-html`,`code-js`])}var de=b(oe,[[`render`,ue]]);function fe(){return{codeHtml:`<a-popover
  header="_A_POPOVER_EXAMPLE_NOTIFICATIONS_"
>
  <template #trigger="{ attributes }">
    <a-button
      v-bind="attributes"
      class="a_btn a_btn_primary"
      icon-left="Bell"
      text="_A_POPOVER_EXAMPLE_NOTIFICATIONS_"
    />
  </template>
  <a-translation
    class="a_mb_0"
    tag="p"
    text="_A_POPOVER_EXAMPLE_NOTIFICATIONS_TEXT_"
  />
</a-popover>`}}function pe(){return{codeJs:`import {
  AButton,
  APopover,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    AButton,
    APopover,
    ATranslation,
  },
};`}}var $={name:`PagePopoverTrigger`,components:{AButton:S,APopover:a,ATranslation:s,AlohaExample:i},setup(){let{codeHtml:e}=fe(),{codeJs:t}=pe();return{codeHtml:e,codeJs:t}}};function me(e,t,n,r,i,a){let o=y(`a-button`),s=y(`a-translation`),c=y(`a-popover`),l=y(`aloha-example`);return _(),h(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_POPOVER_GROUP_TRIGGER_HEADER_`,description:`_A_POPOVER_GROUP_TRIGGER_DESCRIPTION_`},{default:d(()=>[v(c,{header:`_A_POPOVER_EXAMPLE_NOTIFICATIONS_`},{trigger:d(({attributes:e})=>[v(o,g({class:`a_btn a_btn_primary`},e,{"icon-left":`Bell`,text:`_A_POPOVER_EXAMPLE_NOTIFICATIONS_`}),null,16)]),default:d(()=>[v(s,{class:`a_mb_0`,tag:`p`,text:`_A_POPOVER_EXAMPLE_NOTIFICATIONS_TEXT_`})]),_:1})]),_:1},8,[`code-html`,`code-js`])}var he=b($,[[`render`,me]]);function ge(){let e=m(()=>o({placeholder:`_A_POPOVER_COMPONENT_NAME_`}));return{pageTitle:m(()=>`APopover${e.value?` (${e.value})`:``}`)}}function _e(){return{dataEvents:[{name:`close`,type:`Function`,description:`_A_POPOVER_EVENTS_CLOSE_DESCRIPTION_`},{name:`open`,type:`Function`,description:`_A_POPOVER_EVENTS_OPEN_DESCRIPTION_`},{name:`update:modelValue`,type:`Function`,description:`_A_POPOVER_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`}],dataMethods:[{name:`close`,description:`_A_POPOVER_METHODS_CLOSE_DESCRIPTION_`},{name:`open`,description:`_A_POPOVER_METHODS_OPEN_DESCRIPTION_`},{name:`toggle`,description:`_A_POPOVER_METHODS_TOGGLE_DESCRIPTION_`}],dataProps:[{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`arrow-padding`,description:`_A_TOOLTIP_PROPS_ARROW_PADDING_DESCRIPTION_`,type:`Number / Function`,default:8,required:!1},{name:`button-attributes`,description:`_A_POPOVER_PROPS_BUTTON_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`button-class`,description:`_A_POPOVER_PROPS_BUTTON_CLASS_DESCRIPTION_`,type:`String / Object / Array`,default:`"a_btn a_btn_secondary"`,required:!1},{name:`button-icon-left`,description:`_A_POPOVER_PROPS_BUTTON_ICON_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`button-icon-right`,description:`_A_POPOVER_PROPS_BUTTON_ICON_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`button-text`,description:`_A_POPOVER_PROPS_BUTTON_TEXT_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`button-text-screen-reader`,description:`_A_POPOVER_PROPS_BUTTON_TEXT_SCREEN_READER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`button-title`,description:`_A_POPOVER_PROPS_BUTTON_TITLE_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`close-delay`,description:`_A_POPOVER_PROPS_CLOSE_DELAY_DESCRIPTION_`,type:`Number`,default:200,required:!1},{name:`close-on-click-outside`,description:`_A_POPOVER_PROPS_CLOSE_ON_CLICK_OUTSIDE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`close-on-focus-out`,description:`_A_POPOVER_PROPS_CLOSE_ON_FOCUS_OUT_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`disabled`,description:`_A_POPOVER_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`extra`,description:`_A_GLOBAL_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`floating-flip`,description:`_A_GLOBAL_PROPS_FLOATING_FLIP_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true })`,required:!1},{name:`floating-offset`,description:`_A_GLOBAL_PROPS_FLOATING_OFFSET_DESCRIPTION_`,type:`Number / Object`,default:8,required:!1},{name:`floating-shift`,description:`_A_GLOBAL_PROPS_FLOATING_SHIFT_DESCRIPTION_`,type:`Object`,default:`() => ({ use: true, padding: 8 })`,required:!1},{name:`focus-on-open`,description:`_A_POPOVER_PROPS_FOCUS_ON_OPEN_DESCRIPTION_`,type:`String`,default:`"first"`,required:!1},{name:`has-arrow`,description:`_A_POPOVER_PROPS_HAS_ARROW_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`has-close-button`,description:`_A_POPOVER_PROPS_HAS_CLOSE_BUTTON_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`header`,description:`_A_POPOVER_PROPS_HEADER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`header-tag`,description:`_A_POPOVER_PROPS_HEADER_TAG_DESCRIPTION_`,type:`String`,default:`"div"`,required:!1},{name:`id`,description:`_A_GLOBAL_PROPS_ID_DESCRIPTION_`,type:`String`,default:`uniqueId("a_popover_")`,required:!1},{name:`in-body`,description:`_A_POPOVER_PROPS_IN_BODY_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-bottom-sheet-on-mobile`,description:`_A_POPOVER_PROPS_IS_BOTTOM_SHEET_ON_MOBILE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-close-by-button-invisible-in-viewport`,description:`_A_GLOBAL_PROPS_IS_CLOSE_BY_BUTTON_INVISIBLE_IN_VIEWPORT_DESCRIPTION_`,type:`Boolean`,default:`true`,required:!1},{name:`model-value`,description:`_A_POPOVER_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`open-delay`,description:`_A_POPOVER_PROPS_OPEN_DELAY_DESCRIPTION_`,type:`Number`,default:100,required:!1},{name:`placement`,description:`_A_POPOVER_PROPS_PLACEMENT_DESCRIPTION_`,type:`String`,default:`"bottom"`,required:!1},{name:`popover-attributes`,description:`_A_POPOVER_PROPS_POPOVER_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`() => ({})`,required:!1},{name:`popover-class`,description:`_A_POPOVER_PROPS_POPOVER_CLASS_DESCRIPTION_`,type:`String / Object / Array`,default:void 0,required:!1},{name:`popper-container-id`,description:`_A_POPOVER_PROPS_POPPER_CONTAINER_ID_DESCRIPTION_`,type:`String`,default:`"a_tooltip_container"`,required:!1},{name:`trigger`,description:`_A_POPOVER_PROPS_TRIGGER_DESCRIPTION_`,type:`String`,default:`"click"`,required:!1},{name:`use-escape`,description:`_A_POPOVER_PROPS_USE_ESCAPE_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`z-index`,description:`_A_POPOVER_PROPS_Z_INDEX_DESCRIPTION_`,type:`Number / String`,default:void 0,required:!1}],dataSlots:[{name:`button`,description:`_A_POPOVER_SLOTS_BUTTON_DESCRIPTION_`},{name:`default`,description:`_A_POPOVER_SLOTS_DEFAULT_DESCRIPTION_`},{name:`footer`,description:`_A_POPOVER_SLOTS_FOOTER_DESCRIPTION_`},{name:`header`,description:`_A_POPOVER_SLOTS_HEADER_DESCRIPTION_`},{name:`trigger`,description:`_A_POPOVER_SLOTS_TRIGGER_DESCRIPTION_`}],dataTranslate:[`_A_POPOVER_BUTTON_`,`_A_POPOVER_CLOSE_`]}}var ve={name:`PagePopover`,components:{AlohaPage:e,AlohaTableCssVars:t,AlohaTableProps:n,AlohaTableTranslate:r,ATranslation:s,PagePopoverBasic:O,PagePopoverForm:P,PagePopoverIcon:W,PagePopoverPlacement:de,PagePopoverHover:z,PagePopoverModel:Y,PagePopoverTrigger:he,PagePopoverNested:re},setup(){let{pageTitle:e}=ge(),{dataEvents:t,dataMethods:n,dataProps:r,dataSlots:i,dataTranslate:a}=_e();return{dataEvents:t,dataMethods:n,dataProps:r,dataSlots:i,dataTranslate:a,pageTitle:e}}};function ye(e,t,n,r,i,a){let o=y(`a-translation`),s=y(`page-popover-basic`),c=y(`page-popover-form`),l=y(`page-popover-icon`),u=y(`page-popover-placement`),f=y(`page-popover-hover`),p=y(`page-popover-model`),m=y(`page-popover-trigger`),g=y(`page-popover-nested`),b=y(`aloha-table-props`),x=y(`aloha-table-translate`),S=y(`aloha-table-css-vars`),C=y(`aloha-page`);return _(),h(C,{"page-title":e.pageTitle},{body:d(()=>[v(o,{tag:`p`,html:`_A_POPOVER_COMPONENT_DESCRIPTION_`}),v(o,{tag:`p`,html:`_A_POPOVER_ACCESSIBILITY_`}),v(o,{tag:`p`,html:`_A_POPOVER_ACCESSIBILITY_MOBILE_`}),v(s),v(c),v(l),v(u),v(f),v(p),v(m),v(g),v(b,{data:e.dataProps},null,8,[`data`]),v(b,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),v(b,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),v(b,{"table-label":`Methods`,data:e.dataMethods,columns:[`name`,`description`]},null,8,[`data`]),v(x,{data:e.dataTranslate},null,8,[`data`]),v(S,{files:`components/APopover`})]),_:1},8,[`page-title`])}var be=b(ve,[[`render`,ye]]);export{be as default};