import{t as e}from"./chunk.AlohaPage.BEEzYxCH.js";import{t}from"./chunk.AlohaTableProps.DI7Khjm-.js";import{t as n}from"./chunk.AlohaTableTranslate.Cw7BQ6J4.js";import{Jt as r,Xt as i,Yt as a,Zt as o,_n as s,ln as c,pn as l,tn as u,wn as d,xn as f}from"./chunk.vendor.DfDYYihs.js";import{t as p}from"./chunk.AlohaExample.CgeyHRVA.js";import{t as m}from"./chunk.AButton.D4_DFHdM.js";import{g as h}from"./chunk.ASelect.h7HzLZhA.js";import{t as g}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{l as _,t as v}from"./chunk.ATranslation.D4jANxcB.js";import{n as y,t as b}from"./chunk.SlotsAPI.CPZUG_SW.js";import{t as x}from"./chunk.TranslateAPI.mLehtU2h.js";function S(){return{codeHtml:`<a-button
  id="btn_modal_aria_label"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal
  v-if="isModalVisible"
  :close="closeModal"
  :hide-header="true"
  aria-label="_A_MODAL_EXAMPLE_ARIA_LABEL_"
  body-html="_A_MODAL_EXAMPLE_ARIA_LABEL_BODY_"
/>`}}function C(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var w={name:`PageModalAriaLabel`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=S(),{codeJs:t}=C(),n=d(!1);return{codeHtml:e,codeJs:t,closeModal:()=>{n.value=!1},isModalVisible:n,openModal:()=>{n.value=!0}}}};function T(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_ARIA_LABEL_HEADER_`,description:`_A_MODAL_GROUP_ARIA_LABEL_DESCRIPTION_`,props:[`hide-header`,`aria-label`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_aria_label`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,close:e.closeModal,"hide-header":!0,"aria-label":`_A_MODAL_EXAMPLE_ARIA_LABEL_`,"body-html":`_A_MODAL_EXAMPLE_ARIA_LABEL_BODY_`},null,8,[`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var E=g(w,[[`render`,T]]);function D(){return{codeHtml:`<a-button
  id="btn_modal_basic"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_basic"
  header-text="Aloha"
  :close="closeModal"
></a-modal>`}}function O(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalBasic",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var k={name:`PageModalBasic`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=D(),{codeJs:t}=O(),n=d(void 0);return{closeModal:()=>{n.value=!1},codeHtml:e,codeJs:t,isModalVisible:n,openModal:()=>{n.value=!0}}}};function A(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`close`,`header-text`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_basic`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,"selector-close-ids":`btn_modal_basic`,"header-text":`Aloha`,close:e.closeModal},null,8,[`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var ee=g(k,[[`render`,A]]);function te(){return{codeHtml:`<a-button
  id="btn_modal_body_html"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_body_html"
  header-text="Aloha"
  :body-html="bodyHtml"
  :close="closeModal"
></a-modal>`}}function j(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalBodyHtml",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    const bodyHtml = \`<ul>
      <li>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</li>
      <li>Aliquam tincidunt mauris eu risus.</li>
      <li>Vestibulum auctor dapibus neque.</li>
    </ul>\`;

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      bodyHtml,
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var M={name:`PageModalBodyHtml`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=te(),{codeJs:t}=j(),n=d(void 0);return{bodyHtml:`<ul>
      <li>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</li>
      <li>Aliquam tincidunt mauris eu risus.</li>
      <li>Vestibulum auctor dapibus neque.</li>
    </ul>`,closeModal:()=>{n.value=!1},codeHtml:e,codeJs:t,isModalVisible:n,openModal:()=>{n.value=!0}}}};function N(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_BODY_HTML_HEADER_`,description:`_A_MODAL_GROUP_BODY_HTML_DESCRIPTION_`,props:[`body-html`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_body_html`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,"selector-close-ids":`btn_modal_body_html`,"header-text":`Aloha`,"body-html":e.bodyHtml,close:e.closeModal},null,8,[`body-html`,`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var P=g(M,[[`render`,N]]);function F(){return{codeHtml:`<a-button
  id="btn_modal_close_button"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_close_button"
  header-text="Aloha"
  :close="closeModal"
  :close-button-attributes="{ textTag: 'strong' }"
  close-button-class="a_btn a_btn_danger"
  close-button-id="btn_close"
  close-button-text="_A_MODAL_PAGE_BTN_CLOSE_"
></a-modal>`}}function I(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalCloseButton",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    
    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var L={name:`PageModalCloseButton`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=F(),{codeJs:t}=I(),n=d(void 0);return{closeModal:()=>{n.value=!1},codeHtml:e,codeJs:t,isModalVisible:n,openModal:()=>{n.value=!0}}}};function R(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_CLOSE_BUTTON_HEADER_`,description:`_A_MODAL_GROUP_CLOSE_BUTTON_DESCRIPTION_`,props:[`close-button-attributes`,`close-button-class`,`close-button-id`,`close-button-text`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_close_button`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,"selector-close-ids":`btn_modal_close_button`,"header-text":`Aloha`,close:e.closeModal,"close-button-attributes":{textTag:`strong`},"close-button-class":`a_btn a_btn_danger`,"close-button-id":`btn_close`,"close-button-text":`_A_MODAL_PAGE_BTN_CLOSE_`},null,8,[`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var z=g(L,[[`render`,R]]);function B(){return{codeHtml:`<a-button
  id="btn_modal_close_on_backdrop"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal
  v-if="isModalVisible"
  :close="closeModal"
  header-text="Aloha"
  :close-on-backdrop="true"
  body-html="_A_MODAL_EXAMPLE_CLOSE_ON_BACKDROP_BODY_"
/>`}}function V(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var H={name:`PageModalCloseOnBackdrop`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=B(),{codeJs:t}=V(),n=d(!1);return{codeHtml:e,codeJs:t,closeModal:()=>{n.value=!1},isModalVisible:n,openModal:()=>{n.value=!0}}}};function U(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_CLOSE_ON_BACKDROP_HEADER_`,description:`_A_MODAL_GROUP_CLOSE_ON_BACKDROP_DESCRIPTION_`,props:[`close-on-backdrop`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_close_on_backdrop`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,close:e.closeModal,"header-text":`Aloha`,"close-on-backdrop":!0,"body-html":`_A_MODAL_EXAMPLE_CLOSE_ON_BACKDROP_BODY_`},null,8,[`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var W=g(H,[[`render`,U]]);function G(){return{codeHtml:`<a-button
  id="btn_modal_focus_return"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal
  v-if="isModalVisible"
  :close="closeModal"
  header-text="Aloha"
  body-html="_A_MODAL_EXAMPLE_FOCUS_RETURN_BODY_"
/>`}}function K(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var q={name:`PageModalFocusReturn`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=G(),{codeJs:t}=K(),n=d(!1);return{codeHtml:e,codeJs:t,closeModal:()=>{n.value=!1},isModalVisible:n,openModal:()=>{n.value=!0}}}};function J(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_FOCUS_RETURN_HEADER_`,description:`_A_MODAL_GROUP_FOCUS_RETURN_DESCRIPTION_`,props:[`selector-close-ids`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_focus_return`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,close:e.closeModal,"header-text":`Aloha`,"body-html":`_A_MODAL_EXAMPLE_FOCUS_RETURN_BODY_`},null,8,[`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var Y=g(q,[[`render`,J]]);function X(){return{codeHtml:`<a-button
  id="btn_modal_focus_start"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
/>

<a-modal
  v-if="isModalVisible"
  :close="closeModal"
  header-text="Aloha"
  focus-start-id="btn_modal_focus_start_continue"
>
  <template v-slot:modalBody>
    <a-translation
      tag="p"
      text="_A_MODAL_EXAMPLE_FOCUS_START_BODY_"
    />
    <a-button
      class="a_btn a_btn_secondary a_mr_2"
      text="_A_MODAL_EXAMPLE_BACK_"
    />
    <a-button
      id="btn_modal_focus_start_continue"
      class="a_btn a_btn_primary"
      text="_A_MODAL_EXAMPLE_CONTINUE_"
    />
  </template>
</a-modal>`}}function Z(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AModal,
  ATranslation,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModal,
    ATranslation,
  },
  setup() {
    const isModalVisible = ref(false);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var Q={name:`PageModalFocusStart`,components:{AButton:m,AlohaExample:p,AModal:h,ATranslation:v},setup(){let{codeHtml:e}=X(),{codeJs:t}=Z(),n=d(!1);return{codeHtml:e,codeJs:t,closeModal:()=>{n.value=!1},isModalVisible:n,openModal:()=>{n.value=!0}}}};function ne(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-translation`),m=s(`a-modal`),h=s(`aloha-example`);return l(),i(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_FOCUS_START_HEADER_`,description:`_A_MODAL_GROUP_FOCUS_START_DESCRIPTION_`,props:[`focus-start-id`,`use-focus-on-start`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_focus_start`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(m,{key:0,close:e.closeModal,"header-text":`Aloha`,"focus-start-id":`btn_modal_focus_start_continue`},{modalBody:f(()=>[u(p,{tag:`p`,text:`_A_MODAL_EXAMPLE_FOCUS_START_BODY_`}),u(d,{class:`a_btn a_btn_secondary a_mr_2`,text:`_A_MODAL_EXAMPLE_BACK_`}),u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_focus_start_continue`,text:`_A_MODAL_EXAMPLE_CONTINUE_`})]),_:1},8,[`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var re=g(Q,[[`render`,ne]]);function ie(){return{codeHtml:`<a-button
  id="btn_modal_footer_sticky"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_footer_sticky"
  :body-html="bodyHtml"
  :close="closeModal"
  :is-footer-sticky="true"
  header-text="Aloha"
></a-modal>`}}function ae(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalFooterSticky",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    const bodyHtml = \`<ul>
      <li>1</li>
      <li>2</li>
      <li>3</li>
      <li>4</li>
      <li>5</li>
      <li>6</li>
      <li>7</li>
      <li>8</li>
      <li>9</li>
      <li>10</li>
      <li>11</li>
      <li>12</li>
      <li>13</li>
      <li>14</li>
      <li>15</li>
      <li>16</li>
      <li>17</li>
      <li>18</li>
      <li>19</li>
      <li>20</li>
      <li>21</li>
      <li>22</li>
      <li>23</li>
      <li>24</li>
      <li>25</li>
      <li>26</li>
      <li>27</li>
      <li>28</li>
      <li>29</li>
      <li>30</li>
      <li>31</li>
      <li>32</li>
      <li>33</li>
      <li>34</li>
      <li>35</li>
      <li>36</li>
      <li>37</li>
      <li>38</li>
      <li>39</li>
      <li>40</li>
    </ul>\`;

    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      bodyHtml,
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var oe={name:`PageModalFooterSticky`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=ie(),{codeJs:t}=ae(),n=d(void 0);return{bodyHtml:`<ul>
      <li>1</li>
      <li>2</li>
      <li>3</li>
      <li>4</li>
      <li>5</li>
      <li>6</li>
      <li>7</li>
      <li>8</li>
      <li>9</li>
      <li>10</li>
      <li>11</li>
      <li>12</li>
      <li>13</li>
      <li>14</li>
      <li>15</li>
      <li>16</li>
      <li>17</li>
      <li>18</li>
      <li>19</li>
      <li>20</li>
      <li>21</li>
      <li>22</li>
      <li>23</li>
      <li>24</li>
      <li>25</li>
      <li>26</li>
      <li>27</li>
      <li>28</li>
      <li>29</li>
      <li>30</li>
      <li>31</li>
      <li>32</li>
      <li>33</li>
      <li>34</li>
      <li>35</li>
      <li>36</li>
      <li>37</li>
      <li>38</li>
      <li>39</li>
      <li>40</li>
    </ul>`,closeModal:()=>{n.value=!1},codeHtml:e,codeJs:t,isModalVisible:n,openModal:()=>{n.value=!0}}}};function se(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_FOOTER_STICKY_HEADER_`,description:`_A_MODAL_GROUP_FOOTER_STICKY_DESCRIPTION_`,props:[`is-footer-sticky`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_footer_sticky`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,"selector-close-ids":`btn_modal_footer_sticky`,"body-html":e.bodyHtml,close:e.closeModal,"is-footer-sticky":!0,"header-text":`Aloha`},null,8,[`body-html`,`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var ce=g(oe,[[`render`,se]]);function le(){return{codeHtml:`<a-button
  id="btn_modal_in_modal"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_in_modal"
  :close="closeModal"
  header-text="Modal 1"
  size="xl"
>
  <template
    v-slot:modalBody
  >
    <a-button
      id="btn_modal_in_modal_2"
      class="a_btn a_btn_primary"
      text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
      @click="openModal2"
    ></a-button>
  </template>
</a-modal>

<a-modal
  v-if="isModal2Visible"
  selector-close-ids="btn_modal_in_modal_2"
  :close="closeModal2"
  header-text="Modal 2"
></a-modal>`}}function ue(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    const isModal2Visible = ref(undefined);

    const openModal = () => {
      isModalVisible.value = true;
    };

    const openModal2 = () => {
      isModal2Visible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    const closeModal2 = () => {
      isModal2Visible.value = false;
    };

    return {
      closeModal,
      closeModal2,
      isModal2Visible,
      isModalVisible,
      openModal,
      openModal2,
    };
  },
};`}}var de={name:`PageModalInModal`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=le(),{codeJs:t}=ue(),n=d(void 0),r=d(void 0);return{closeModal:()=>{n.value=!1},closeModal2:()=>{r.value=!1},codeHtml:e,codeJs:t,isModal2Visible:r,isModalVisible:n,openModal:()=>{n.value=!0},openModal2:()=>{r.value=!0}}}};function fe(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_IN_MODAL_HEADER_`,description:`_A_MODAL_GROUP_IN_MODAL_DESCRIPTION_`},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_in_modal`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,"selector-close-ids":`btn_modal_in_modal`,close:e.closeModal,"header-text":`Modal 1`,size:`xl`},{modalBody:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_in_modal_2`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal2},null,8,[`onClick`])]),_:1},8,[`close`])):o(``,!0),e.isModal2Visible?(l(),i(p,{key:1,"selector-close-ids":`btn_modal_in_modal_2`,close:e.closeModal2,"header-text":`Modal 2`},null,8,[`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var pe=g(de,[[`render`,fe]]);function me(){return{codeHtml:`<a-button
  id="btn_modal_save_button"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_save_button"
  header-text="Aloha"
  :close="closeModal"
  :save="saveModal"
  :save-button-attributes="{ textTag: 'strong' }"
  save-button-class="a_btn a_btn_success"
  save-button-id="btn_save"
></a-modal>`}}function he(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalSaveButton",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    
    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };
    
    const saveModal = () => {
      console.log("saveModal");
      closeModal();
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
      saveModal,
    };
  },
};`}}var ge={name:`PageModalSaveButton`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=me(),{codeJs:t}=he(),n=d(void 0),r=()=>{n.value=!0},i=()=>{n.value=!1};return{closeModal:i,codeHtml:e,codeJs:t,isModalVisible:n,openModal:r,saveModal:()=>{console.log(`saveModal`),i()}}}};function _e(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_SAVE_BUTTON_HEADER_`,description:`_A_MODAL_GROUP_SAVE_BUTTON_DESCRIPTION_`,props:[`save`,`save-button-attributes`,`save-button-class`,`save-button-id`,`save-button-text`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_modal_save_button`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,"selector-close-ids":`btn_modal_save_button`,"header-text":`Aloha`,close:e.closeModal,save:e.saveModal,"save-button-attributes":{textTag:`strong`},"save-button-class":`a_btn a_btn_success`,"save-button-id":`btn_save`},null,8,[`close`,`save`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var ve=g(ge,[[`render`,_e]]);function ye(){return{codeHtml:`<a-button
  id="btn_open_modal"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  header-text="Aloha"
  :close="closeModal"
  :selector-close="['#btn_aloha', '#btn_open_modal']"
></a-modal>`}}function be(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalSelectorClose",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    
    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var xe={name:`PageModalSelectorClose`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=ye(),{codeJs:t}=be(),n=d(void 0);return{closeModal:()=>{n.value=!1},codeHtml:e,codeJs:t,isModalVisible:n,openModal:()=>{n.value=!0}}}};function Se(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_SELECTOR_CLOSE_HEADER_`,description:`_A_MODAL_GROUP_SELECTOR_CLOSE_DESCRIPTION_`,props:[`selector-close`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_open_modal`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,"header-text":`Aloha`,close:e.closeModal,"selector-close":[`#btn_aloha`,`#btn_open_modal`]},null,8,[`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var Ce=g(xe,[[`render`,Se]]);function we(){return{codeHtml:`<a-button
  id="btn_open_modal_id"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  header-text="Aloha"
  :close="closeModal"
  :selector-close-ids="['btn_aloha', 'btn_open_modal_id']"
></a-modal>`}}function Te(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalSelectorCloseIds",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    
    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var Ee={name:`PageModalSelectorCloseIds`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=we(),{codeJs:t}=Te(),n=d(void 0);return{closeModal:()=>{n.value=!1},codeHtml:e,codeJs:t,isModalVisible:n,openModal:()=>{n.value=!0}}}};function De(e,t,n,r,a,c){let d=s(`a-button`),p=s(`a-modal`),m=s(`aloha-example`);return l(),i(m,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_SELECTOR_CLOSE_IDS_HEADER_`,description:`_A_MODAL_GROUP_SELECTOR_CLOSE_IDS_DESCRIPTION_`,props:[`selector-close-ids`]},{default:f(()=>[u(d,{class:`a_btn a_btn_primary`,id:`btn_open_modal_id`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(p,{key:0,"header-text":`Aloha`,close:e.closeModal,"selector-close-ids":[`btn_aloha`,`btn_open_modal_id`]},null,8,[`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var Oe=g(Ee,[[`render`,De]]);function ke(){return{codeHtml:`<div 
  class="a_btn_group"
  role="group"
>
  <a-button
    id="btn_modal_size_small"
    class="a_btn a_btn_outline_secondary"
    text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
    text-after=" (small)"
    @click="openModal('small')"
  ></a-button>
  <a-button
    id="btn_modal_size_large"
    class="a_btn a_btn_outline_secondary"
    text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
    text-after=" (large)"
    @click="openModal('large')"
  ></a-button>
  <a-button
    id="btn_modal_size_xl"
    class="a_btn a_btn_outline_secondary"
    text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
    text-after=" (xl)"
    @click="openModal('xl')"
  ></a-button>
  <a-button
    id="btn_modal_size_xxl"
    class="a_btn a_btn_outline_secondary"
    text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
    text-after=" (xxl)"
    @click="openModal('xxl')"
  ></a-button>
  <a-button
    id="btn_modal_size_fullscreen"
    class="a_btn a_btn_outline_secondary"
    text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
    text-after=" (fullscreen)"
    @click="openModal('fullscreen')"
  ></a-button>
</div>

<a-modal
  v-if="isModalVisible"
  :selector-close-ids="\`btn_modal_size_\${ sizeModal }\`"
  header-text="Aloha"
  :close="closeModal"
  :size="sizeModal"
></a-modal>`}}function Ae(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalSize",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    const sizeModal = ref(undefined);

    const openModal = size => {
      sizeModal.value = size;
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
      sizeModal,
    };
  },
};`}}var je={name:`PageModalSize`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=ke(),{codeJs:t}=Ae(),n=d(void 0),r=d(void 0);return{closeModal:()=>{n.value=!1},codeHtml:e,codeJs:t,isModalVisible:n,openModal:e=>{r.value=e,n.value=!0},sizeModal:r}}},Me={class:`a_btn_group`,role:`group`};function Ne(e,t,n,r,c,d){let p=s(`a-button`),m=s(`a-modal`),h=s(`aloha-example`);return l(),i(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_SIZE_HEADER_`,description:`_A_MODAL_GROUP_SIZE_DESCRIPTION_`,props:[`size`]},{default:f(()=>[a(`div`,Me,[u(p,{class:`a_btn a_btn_outline_secondary`,id:`btn_modal_size_small`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,"text-after":` (small)`,onClick:t[0]||=t=>e.openModal(`small`)}),u(p,{class:`a_btn a_btn_outline_secondary`,id:`btn_modal_size_large`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,"text-after":` (large)`,onClick:t[1]||=t=>e.openModal(`large`)}),u(p,{class:`a_btn a_btn_outline_secondary`,id:`btn_modal_size_xl`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,"text-after":` (xl)`,onClick:t[2]||=t=>e.openModal(`xl`)}),u(p,{class:`a_btn a_btn_outline_secondary`,id:`btn_modal_size_xxl`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,"text-after":` (xxl)`,onClick:t[3]||=t=>e.openModal(`xxl`)}),u(p,{class:`a_btn a_btn_outline_secondary`,id:`btn_modal_size_fullscreen`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,"text-after":` (fullscreen)`,onClick:t[4]||=t=>e.openModal(`fullscreen`)})]),e.isModalVisible?(l(),i(m,{key:0,"selector-close-ids":`btn_modal_size_${e.sizeModal}`,"header-text":`Aloha`,close:e.closeModal,size:e.sizeModal},null,8,[`selector-close-ids`,`close`,`size`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var Pe=g(je,[[`render`,Ne]]);function $(){return{codeHtml:`<a-button class="a_btn a_btn_secondary a_mb_3" id="btn_skeleton_modal" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="open"></a-button>
<a-modal v-if="isModalVisible" selector-close-ids="btn_skeleton_modal" header-text="Aloha" :close="close" :is-loading-content="loading" :skeleton="{ rows: 4 }">
  <template v-slot:modalBody>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  </template>
</a-modal>`}}function Fe(){return{codeJs:`import {
  onBeforeUnmount,
  ref,
} from "vue";
import {
  AButton,
  AModal,
} from "aloha-vue";

export default {
  name: "PageModalSkeleton",
  components: {
    AButton,
    AModal,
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
    const isModalVisible = ref(false);

    const open = () => {
      isModalVisible.value = true;
      load();
    };

    const close = () => {
      isModalVisible.value = false;
    };

    return {
      close,
      isModalVisible,
      load,
      loading,
      open,
    };
  },
};`}}var Ie={name:`PageModalSkeleton`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let e=d(!1),t,n=()=>{e.value=!0,clearTimeout(t),t=setTimeout(()=>{e.value=!1},5e3)};c(()=>{clearTimeout(t)});let r=d(!1),i=()=>{r.value=!0,n()},a=()=>{r.value=!1},{codeHtml:o}=$(),{codeJs:s}=Fe();return{close:a,codeHtml:o,codeJs:s,isModalVisible:r,load:n,loading:e,open:i}}};function Le(e,t,n,r,c,d){let p=s(`a-button`),m=s(`a-modal`),h=s(`aloha-example`);return l(),i(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_SKELETON_EXAMPLE_HEADER_`,description:`_A_SKELETON_EXAMPLE_DESCRIPTION_`,props:[`skeleton`,`is-loading-content`]},{default:f(()=>[u(p,{class:`a_btn a_btn_secondary a_mb_3`,id:`btn_skeleton_modal`,text:`_A_SKELETON_EXAMPLE_BTN_LOAD_`,disabled:e.loading,onClick:e.open},null,8,[`disabled`,`onClick`]),e.isModalVisible?(l(),i(m,{key:0,"selector-close-ids":`btn_skeleton_modal`,"header-text":`Aloha`,close:e.close,"is-loading-content":e.loading,skeleton:{rows:4}},{modalBody:f(()=>[...t[0]||=[a(`p`,null,`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,-1)]]),_:1},8,[`close`,`is-loading-content`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var Re=g(Ie,[[`render`,Le]]);function ze(){return{codeHtml:`<a-button
  id="btn_modal_slots"
  class="a_btn a_btn_primary"
  text="_A_MODAL_PAGE_BTN_OPEN_MODAL_"
  @click="openModal"
></a-button>

<a-modal
  v-if="isModalVisible"
  selector-close-ids="btn_modal_slots"
  :close="closeModal"
>
  <template
    v-slot:modalHeader
  >
    <span>Aloha</span>
  </template>
  
  <template
    v-slot:modalBody
  >
    <div>Lorem ipsum dolor sit amet consectetur adipisicing elit.</div>
  </template>
  
  <template
    v-slot:modalFooterPrepend
  >
    <a-button
      class="a_btn a_btn_primary"
      icon-left="ChevronLeft"
    ></a-button>
  </template>
  
  <template
    v-slot:modalFooterAppend
  >
    <a-button
      class="a_btn a_btn_primary"
      text="Aloha"
    ></a-button>
  </template>
</a-modal>`}}function Be(){return{codeJs:`import {
  ref,
} from "vue";

import { 
  AButton,
  AModal,
} from "aloha-vue";
    
export default {
  name: "PageModalSlots",
  components: {
    AButton,
    AModal,
  },
  setup() {
    const isModalVisible = ref(undefined);
    
    const openModal = () => {
      isModalVisible.value = true;
    };

    const closeModal = () => {
      isModalVisible.value = false;
    };

    return {
      closeModal,
      isModalVisible,
      openModal,
    };
  },
};`}}var Ve={name:`PageModalSlots`,components:{AButton:m,AlohaExample:p,AModal:h},setup(){let{codeHtml:e}=ze(),{codeJs:t}=Be(),n=d(void 0);return{closeModal:()=>{n.value=!1},codeHtml:e,codeJs:t,isModalVisible:n,openModal:()=>{n.value=!0}}}};function He(e,t,n,r,c,d){let p=s(`a-button`),m=s(`a-modal`),h=s(`aloha-example`);return l(),i(h,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_MODAL_GROUP_SLOTS_HEADER_`,description:`_A_MODAL_GROUP_SLOTS_DESCRIPTION_`,slots:[`modalHeader`,`modalBody`,`modalFooterPrepend`,`modalFooterAppend`]},{default:f(()=>[u(p,{class:`a_btn a_btn_primary`,id:`btn_modal_slots`,text:`_A_MODAL_PAGE_BTN_OPEN_MODAL_`,onClick:e.openModal},null,8,[`onClick`]),e.isModalVisible?(l(),i(m,{key:0,"selector-close-ids":`btn_modal_slots`,close:e.closeModal},{modalHeader:f(()=>[...t[0]||=[a(`span`,null,`Aloha`,-1)]]),modalBody:f(()=>[...t[1]||=[a(`div`,null,`Lorem ipsum dolor sit amet consectetur adipisicing elit.`,-1)]]),modalFooterPrepend:f(()=>[u(p,{class:`a_btn a_btn_primary`,"icon-left":`ChevronLeft`})]),modalFooterAppend:f(()=>[u(p,{class:`a_btn a_btn_primary`,text:`Aloha`})]),_:1},8,[`close`])):o(``,!0)]),_:1},8,[`code-html`,`code-js`])}var Ue=g(Ve,[[`render`,He]]);function We(){return{dataExposes:[{name:`buttonRef`,description:`_A_SHOW_MORE_EXPOSES_BUTTON_REF_DESCRIPTION_`,type:`Object`},{name:`containerRef`,description:`_A_SHOW_MORE_EXPOSES_CONTAINER_REF_DESCRIPTION_`,type:`Object`},{name:`isButtonVisible`,description:`_A_SHOW_MORE_EXPOSES_IS_BUTTON_VISIBLE_DESCRIPTION_`,type:`Boolean`},{name:`isOpen`,description:`_A_SHOW_MORE_EXPOSES_IS_OPEN_DESCRIPTION_`,type:`Boolean`},{name:`toggleButton`,description:`_A_SHOW_MORE_EXPOSES_TOGGLE_BUTTON_DESCRIPTION_`,type:`Function`}]}}function Ge(){let e=r(()=>_({placeholder:`_A_MODAL_COMPONENT_NAME_`}));return{pageTitle:r(()=>`AModal${e.value?` (${e.value})`:``}`)}}var Ke={name:`PageModal`,components:{PageModalFocusStart:re,PageModalFocusReturn:Y,PageModalCloseOnBackdrop:W,PageModalAriaLabel:E,AlohaPage:e,PageModalSkeleton:Re,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:v,PageModalBasic:ee,PageModalBodyHtml:P,PageModalCloseButton:z,PageModalFooterSticky:ce,PageModalInModal:pe,PageModalSaveButton:ve,PageModalSelectorClose:Ce,PageModalSelectorCloseIds:Oe,PageModalSize:Pe,PageModalSlots:Ue},setup(){let{pageTitle:e}=Ge(),{dataProps:t}=y(),{dataSlots:n}=b(),{dataExposes:r}=We(),{dataTranslate:i}=x();return{dataExposes:r,dataProps:t,dataSlots:n,dataTranslate:i,pageTitle:e}}};function qe(e,t,n,r,a,o){let c=s(`a-translation`),d=s(`page-modal-basic`),p=s(`page-modal-body-html`),m=s(`page-modal-close-button`),h=s(`page-modal-footer-sticky`),g=s(`page-modal-save-button`),_=s(`page-modal-focus-return`),v=s(`page-modal-focus-start`),y=s(`page-modal-selector-close`),b=s(`page-modal-selector-close-ids`),x=s(`page-modal-size`),S=s(`page-modal-slots`),C=s(`page-modal-in-modal`),w=s(`page-modal-aria-label`),T=s(`page-modal-close-on-backdrop`),E=s(`page-modal-skeleton`),D=s(`aloha-table-props`),O=s(`aloha-table-translate`),k=s(`aloha-table-css-vars`),A=s(`aloha-page`);return l(),i(A,{"page-title":e.pageTitle},{body:f(()=>[u(c,{tag:`p`,html:`_A_MODAL_COMPONENT_DESCRIPTION_`}),u(c,{tag:`p`,html:`_A_MODAL_A11Y_DESCRIPTION_`}),u(d),u(p),u(m),u(h),u(g),u(_),u(v),u(y),u(b),u(x),u(S),u(C),u(w),u(T),u(E),u(D,{data:e.dataProps},null,8,[`data`]),u(D,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),u(O,{data:e.dataTranslate},null,8,[`data`]),u(k,{files:[`utils/modal`,`components/AModal`,`utils/backdrop`]})]),_:1},8,[`page-title`])}var Je=g(Ke,[[`render`,qe]]);export{Je as default};