import{t as e}from"./chunk.AlohaPage.CCk15lqE.js";import{t}from"./chunk.AlohaTableProps.DtG1mRla.js";import{t as n}from"./chunk.AlohaTableTranslate.BsyjDd79.js";import{t as r}from"./chunk.AlohaTranslationVisibilityExample.FdCZwkoL.js";import{Bt as i,Gt as a,Ht as o,Kt as s,Tn as c,Ut as l,Wt as u,Yt as d,dn as f,hn as p,ln as m,sn as h,vn as g}from"./chunk.vendor.DFTxWoSm.js";import{t as _}from"./chunk.AlohaExample.CGh71gou.js";import{A as v,o as y}from"./chunk.AFieldset.CO5C4oqX.js";import{t as b}from"./chunk._plugin-vue_export-helper.BDNMzG2s.js";import{st as x}from"./chunk.ASelect.DSbIMBFr.js";import{l as S,t as C}from"./chunk.ATranslation.e1zgJbov.js";function w(){return{codeHtml:`<a-input-otp
  v-model="model"
  label="Verification code"
></a-input-otp>
<div>model: {{ model }}</div>`}}function T(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpBasic",
  components: {
    AInputOtp,
  },
  setup() {
    const model = ref("123");

    return {
      model,
    };
  },
};`}}var E={name:`PageInputOtpBasic`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(`123`),{codeHtml:t}=w(),{codeJs:n}=T();return{codeHtml:t,codeJs:n,model:e}}};function D(e,t,n,r,i,a){let o=f(`a-input-otp`),s=f(`aloha-example`);return h(),u(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_BASIC_USAGE_`,props:[`model-value`,`label`]},{default:p(()=>[d(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_INPUT_OTP_EXAMPLE_LABEL_`},null,8,[`modelValue`]),l(`div`,null,`model: `+c(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var O=b(E,[[`render`,D]]);function k(){return{codeHtml:`<a-input-otp
  v-model="modelNumeric"
  class="a_mb_3"
  label="char-type: numeric"
></a-input-otp>
<a-input-otp
  v-model="modelAlphanumeric"
  class="a_mb_3"
  char-type="alphanumeric"
  :is-uppercase="true"
  label="Voucher code"
></a-input-otp>
<a-input-otp
  v-model="modelAny"
  char-type="any"
  :length="4"
  label="char-type: any"
></a-input-otp>
<div>modelNumeric: {{ modelNumeric }}</div>
<div>modelAlphanumeric: {{ modelAlphanumeric }}</div>
<div>modelAny: {{ modelAny }}</div>`}}function ee(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpCharType",
  components: {
    AInputOtp,
  },
  setup() {
    const modelNumeric = ref("");
    const modelAlphanumeric = ref("");
    const modelAny = ref("");

    return {
      modelAlphanumeric,
      modelAny,
      modelNumeric,
    };
  },
};`}}var te={name:`PageInputOtpCharType`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(``),t=g(``),n=g(``),{codeHtml:r}=k(),{codeJs:i}=ee();return{codeHtml:r,codeJs:i,modelAlphanumeric:t,modelAny:n,modelNumeric:e}}};function A(e,t,n,r,i,a){let o=f(`a-input-otp`),s=f(`aloha-example`);return h(),u(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_CHAR_TYPE_HEADER_`,description:`_A_INPUT_OTP_GROUP_CHAR_TYPE_DESCRIPTION_`,props:[`char-type`,`is-uppercase`]},{default:p(()=>[d(o,{class:`a_mb_3`,modelValue:e.modelNumeric,"onUpdate:modelValue":t[0]||=t=>e.modelNumeric=t,label:`char-type: numeric`},null,8,[`modelValue`]),d(o,{class:`a_mb_3`,modelValue:e.modelAlphanumeric,"onUpdate:modelValue":t[1]||=t=>e.modelAlphanumeric=t,"char-type":`alphanumeric`,"is-uppercase":!0,label:`_A_INPUT_OTP_EXAMPLE_LABEL_VOUCHER_`},null,8,[`modelValue`]),d(o,{modelValue:e.modelAny,"onUpdate:modelValue":t[2]||=t=>e.modelAny=t,"char-type":`any`,length:4,label:`char-type: any`},null,8,[`modelValue`]),l(`div`,null,`modelNumeric: `+c(e.modelNumeric),1),l(`div`,null,`modelAlphanumeric: `+c(e.modelAlphanumeric),1),l(`div`,null,`modelAny: `+c(e.modelAny),1)]),_:1},8,[`code-html`,`code-js`])}var j=b(te,[[`render`,A]]);function M(){return{codeHtml:`<a-input-otp
  v-for="variant in variants"
  :key="variant"
  v-model="model"
  class="a_mb_3"
  :disabled="true"
  :variant="variant"
  :label="\`disabled, variant: \${ variant }\`"
></a-input-otp>
<a-input-otp
  v-model="model"
  class="a_mb_3"
  :readonly="true"
  label="readonly"
></a-input-otp>
<a-input-otp
  v-model="model"
  :readonly="true"
  :mask="true"
  label="readonly, mask"
></a-input-otp>`}}function N(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpDisabled",
  components: {
    AInputOtp,
  },
  setup() {
    const model = ref("123456");
    const variants = ["outlined", "filled", "underlined"];

    return {
      model,
      variants,
    };
  },
};`}}var P={name:`PageInputOtpDisabled`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(`123456`),t=[`outlined`,`filled`,`underlined`],{codeHtml:n}=M(),{codeJs:r}=N();return{codeHtml:n,codeJs:r,model:e,variants:t}}};function F(e,t,n,r,a,o){let c=f(`a-input-otp`),l=f(`aloha-example`);return h(),u(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_DISABLED_HEADER_`,description:`_A_INPUT_OTP_GROUP_DISABLED_DESCRIPTION_`,props:[`disabled`,`readonly`,`readonly-mask-symbol`]},{default:p(()=>[(h(!0),s(i,null,m(e.variants,n=>(h(),u(c,{class:`a_mb_3`,key:n,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,disabled:!0,variant:n,label:`disabled, variant: ${n}`},null,8,[`modelValue`,`variant`,`label`]))),128)),d(c,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,readonly:!0,label:`readonly`},null,8,[`modelValue`]),d(c,{modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,readonly:!0,mask:!0,label:`readonly, mask`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var I=b(P,[[`render`,F]]);function L(){return{codeHtml:`<a-input-otp
  v-model="model"
  class="a_mb_3"
  :required="true"
  errors="The code is wrong"
  label="Verification code"
></a-input-otp>
<a-input-otp
  v-model="model"
  :required="true"
  variant="filled"
  errors="The code is wrong"
  label="Verification code"
></a-input-otp>`}}function R(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpErrors",
  components: {
    AInputOtp,
  },
  setup() {
    const model = ref("123456");

    return {
      model,
    };
  },
};`}}var z={name:`PageInputOtpErrors`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(`123456`),{codeHtml:t}=L(),{codeJs:n}=R();return{codeHtml:t,codeJs:n,model:e}}};function B(e,t,n,r,i,a){let o=f(`a-input-otp`),s=f(`aloha-example`);return h(),u(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_ERRORS_HEADER_`,description:`_A_INPUT_OTP_GROUP_ERRORS_DESCRIPTION_`,props:[`errors`,`required`]},{default:p(()=>[d(o,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,required:!0,errors:`_A_INPUT_OTP_EXAMPLE_ERROR_`,label:`_A_INPUT_OTP_EXAMPLE_LABEL_`},null,8,[`modelValue`]),d(o,{modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,required:!0,variant:`filled`,errors:`_A_INPUT_OTP_EXAMPLE_ERROR_`,label:`_A_INPUT_OTP_EXAMPLE_LABEL_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var V=b(z,[[`render`,B]]);function H(){return{codeHtml:`<a-input-otp
  ref="otpRef"
  v-model="model"
  :errors="errors"
  label="Verification code"
  @finish="onFinish"
  @update:model-value="onUpdateModel"
></a-input-otp>
<a-alert
  class="a_mt_3"
  :is-visible="isSuccess"
  type="success"
  text="The code is correct"
></a-alert>`}}function U(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AAlert,
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpFinish",
  components: {
    AAlert,
    AInputOtp,
  },
  setup() {
    const model = ref("");
    const errors = ref(undefined);
    const isSuccess = ref(false);
    const otpRef = ref(undefined);

    const onUpdateModel = () => {
      errors.value = undefined;
      isSuccess.value = false;
    };

    const onFinish = ({ model: code }) => {
      if (code === "246810") {
        errors.value = undefined;
        isSuccess.value = true;
        return;
      }
      errors.value = "_A_INPUT_OTP_EXAMPLE_ERROR_";
      model.value = "";
      otpRef.value.focus({ index: 0 });
    };

    return {
      errors,
      isSuccess,
      model,
      onFinish,
      onUpdateModel,
      otpRef,
    };
  },
};`}}var W={name:`PageInputOtpFinish`,components:{AlohaExample:_,AAlert:x,AInputOtp:v},setup(){let e=g(``),t=g(void 0),n=g(!1),r=g(void 0),i=()=>{t.value=void 0,n.value=!1},a=({model:i})=>{i===`246810`?(t.value=void 0,n.value=!0):(t.value=`_A_INPUT_OTP_EXAMPLE_ERROR_`,e.value=``,r.value.focus({index:0}))},{codeHtml:o}=H(),{codeJs:s}=U();return{codeHtml:o,codeJs:s,errors:t,isSuccess:n,model:e,onFinish:a,onUpdateModel:i,otpRef:r}}};function G(e,t,n,r,i,a){let o=f(`a-input-otp`),s=f(`a-alert`),c=f(`aloha-example`);return h(),u(c,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_FINISH_HEADER_`,description:`_A_INPUT_OTP_GROUP_FINISH_DESCRIPTION_`,props:[`finish`,`errors`]},{default:p(()=>[d(o,{ref:`otpRef`,modelValue:e.model,"onUpdate:modelValue":[t[0]||=t=>e.model=t,e.onUpdateModel],errors:e.errors,label:`_A_INPUT_OTP_EXAMPLE_LABEL_`,onFinish:e.onFinish},null,8,[`modelValue`,`errors`,`onFinish`,`onUpdate:modelValue`]),d(s,{class:`a_mt_3`,"is-visible":e.isSuccess,type:`success`,text:`_A_INPUT_OTP_EXAMPLE_SUCCESS_`},null,8,[`is-visible`])]),_:1},8,[`code-html`,`code-js`])}var K=b(W,[[`render`,G]]);function q(){return{codeHtml:`<a-form
  v-model="model"
  :data="data"
></a-form>
<div>model: {{ model }}</div>`}}function J(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AForm,
} from "aloha-vue";

export default {
  name: "PageInputOtpForm",
  components: {
    AForm,
  },
  setup() {
    const model = ref({
      code: "",
      voucher: "",
    });
    const data = [
      {
        id: "code",
        type: "otp",
        label: "_A_INPUT_OTP_EXAMPLE_LABEL_",
        required: true,
      },
      {
        id: "voucher",
        type: "otp",
        label: "_A_INPUT_OTP_EXAMPLE_LABEL_VOUCHER_",
        charType: "alphanumeric",
        isUppercase: true,
        length: 8,
        separator: ({ index }) => (index === 3 ? "-" : ""),
      },
    ];

    return {
      data,
      model,
    };
  },
};`}}var Y={name:`PageInputOtpForm`,components:{AlohaExample:_,AForm:y},setup(){let e=g({code:``,voucher:``}),t=[{id:`code`,type:`otp`,label:`_A_INPUT_OTP_EXAMPLE_LABEL_`,required:!0},{id:`voucher`,type:`otp`,label:`_A_INPUT_OTP_EXAMPLE_LABEL_VOUCHER_`,charType:`alphanumeric`,isUppercase:!0,length:8,separator:({index:e})=>e===3?`-`:``}],{codeHtml:n}=q(),{codeJs:r}=J();return{codeHtml:n,codeJs:r,data:t,model:e}}};function X(e,t,n,r,i,a){let o=f(`a-form`),s=f(`aloha-example`);return h(),u(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_FORM_HEADER_`,description:`_A_INPUT_OTP_GROUP_FORM_DESCRIPTION_`,props:[`type`]},{default:p(()=>[d(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,data:e.data},null,8,[`modelValue`,`data`]),l(`div`,null,`model: `+c(e.model),1)]),_:1},8,[`code-html`,`code-js`])}var Z=b(Y,[[`render`,X]]);function Q(){return{codeHtml:`<a-input-otp
  v-model="model"
  label="Verification code"
  label-description="We sent the code to your phone"
  help-text="The code is valid for 10 minutes"
></a-input-otp>`}}function ne(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpHelpText",
  components: {
    AInputOtp,
  },
  setup() {
    const model = ref("");

    return {
      model,
    };
  },
};`}}var re={name:`PageInputOtpHelpText`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(``),{codeHtml:t}=Q(),{codeJs:n}=ne();return{codeHtml:t,codeJs:n,model:e}}};function ie(e,t,n,r,i,a){let o=f(`a-input-otp`),s=f(`aloha-example`);return h(),u(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_HELP_TEXT_HEADER_`,description:`_A_INPUT_OTP_GROUP_HELP_TEXT_DESCRIPTION_`,props:[`help-text`,`label-description`]},{default:p(()=>[d(o,{modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,label:`_A_INPUT_OTP_EXAMPLE_LABEL_`,"label-description":`_A_INPUT_OTP_EXAMPLE_LABEL_DESCRIPTION_`,"help-text":`_A_INPUT_OTP_EXAMPLE_HELP_TEXT_`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var ae=b(re,[[`render`,ie]]);function oe(){return{codeHtml:`<a-input-otp
  v-model="modelPin"
  class="a_mb_3"
  :length="4"
  label="PIN"
></a-input-otp>
<a-input-otp
  v-model="modelLong"
  :length="8"
  label="Verification code"
></a-input-otp>
<div>modelPin: {{ modelPin }}</div>
<div>modelLong: {{ modelLong }}</div>`}}function se(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpLength",
  components: {
    AInputOtp,
  },
  setup() {
    const modelPin = ref("");
    const modelLong = ref("");

    return {
      modelLong,
      modelPin,
    };
  },
};`}}var ce={name:`PageInputOtpLength`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(``),t=g(``),{codeHtml:n}=oe(),{codeJs:r}=se();return{codeHtml:n,codeJs:r,modelLong:t,modelPin:e}}};function le(e,t,n,r,i,a){let o=f(`a-input-otp`),s=f(`aloha-example`);return h(),u(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_LENGTH_HEADER_`,description:`_A_INPUT_OTP_GROUP_LENGTH_DESCRIPTION_`,props:[`length`]},{default:p(()=>[d(o,{class:`a_mb_3`,modelValue:e.modelPin,"onUpdate:modelValue":t[0]||=t=>e.modelPin=t,length:4,label:`_A_INPUT_OTP_EXAMPLE_LABEL_PIN_`},null,8,[`modelValue`]),d(o,{modelValue:e.modelLong,"onUpdate:modelValue":t[1]||=t=>e.modelLong=t,length:8,label:`_A_INPUT_OTP_EXAMPLE_LABEL_`},null,8,[`modelValue`]),l(`div`,null,`modelPin: `+c(e.modelPin),1),l(`div`,null,`modelLong: `+c(e.modelLong),1)]),_:1},8,[`code-html`,`code-js`])}var ue=b(ce,[[`render`,le]]);function de(){return{codeHtml:`<a-input-otp
  v-model="modelMask"
  class="a_mb_3"
  :mask="true"
  :length="4"
  label="PIN"
></a-input-otp>
<a-input-otp
  v-model="modelPlaceholder"
  placeholder="○"
  label="Verification code"
></a-input-otp>
<div>modelMask: {{ modelMask }}</div>
<div>modelPlaceholder: {{ modelPlaceholder }}</div>`}}function fe(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpMask",
  components: {
    AInputOtp,
  },
  setup() {
    const modelMask = ref("12");
    const modelPlaceholder = ref("");

    return {
      modelMask,
      modelPlaceholder,
    };
  },
};`}}var pe={name:`PageInputOtpMask`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(`12`),t=g(``),{codeHtml:n}=de(),{codeJs:r}=fe();return{codeHtml:n,codeJs:r,modelMask:e,modelPlaceholder:t}}};function me(e,t,n,r,i,a){let o=f(`a-input-otp`),s=f(`aloha-example`);return h(),u(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_MASK_HEADER_`,description:`_A_INPUT_OTP_GROUP_MASK_DESCRIPTION_`,props:[`mask`,`placeholder`]},{default:p(()=>[d(o,{class:`a_mb_3`,modelValue:e.modelMask,"onUpdate:modelValue":t[0]||=t=>e.modelMask=t,mask:!0,length:4,label:`_A_INPUT_OTP_EXAMPLE_LABEL_PIN_`},null,8,[`modelValue`]),d(o,{modelValue:e.modelPlaceholder,"onUpdate:modelValue":t[1]||=t=>e.modelPlaceholder=t,placeholder:`○`,label:`_A_INPUT_OTP_EXAMPLE_LABEL_`},null,8,[`modelValue`]),l(`div`,null,`modelMask: `+c(e.modelMask),1),l(`div`,null,`modelPlaceholder: `+c(e.modelPlaceholder),1)]),_:1},8,[`code-html`,`code-js`])}var he=b(pe,[[`render`,me]]);function ge(){return{codeHtml:`<a-input-otp
  v-model="model"
  class="a_mb_3"
  :length="4"
  separator="/"
  label="separator: /"
></a-input-otp>
<a-input-otp
  v-model="model"
  class="a_mb_3"
  :separator="separatorMiddle"
  label="separator: function"
></a-input-otp>
<a-input-otp
  v-model="model"
  label="slot separator"
>
  <template v-slot:separator="{ index }">
    <span v-if="index % 2 === 1">•</span>
  </template>
</a-input-otp>`}}function _e(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpSeparator",
  components: {
    AInputOtp,
  },
  setup() {
    const model = ref("");
    const separatorMiddle = ({ index }) => (index === 2 ? "–" : "");

    return {
      model,
      separatorMiddle,
    };
  },
};`}}var ve={name:`PageInputOtpSeparator`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(``),t=({index:e})=>e===2?`–`:``,{codeHtml:n}=ge(),{codeJs:r}=_e();return{codeHtml:n,codeJs:r,model:e,separatorMiddle:t}}},ye={key:0};function be(e,t,n,r,i,o){let c=f(`a-input-otp`),l=f(`aloha-example`);return h(),u(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_SEPARATOR_HEADER_`,description:`_A_INPUT_OTP_GROUP_SEPARATOR_DESCRIPTION_`,props:[`separator`]},{default:p(()=>[d(c,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,length:4,separator:`/`,label:`separator: /`},null,8,[`modelValue`]),d(c,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,separator:e.separatorMiddle,label:`separator: function`},null,8,[`modelValue`,`separator`]),d(c,{modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,label:`slot separator`},{separator:p(({index:e})=>[e%2==1?(h(),s(`span`,ye,`•`)):a(``,!0)]),_:1},8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var xe=b(ve,[[`render`,be]]);function Se(){return{codeHtml:`<a-input-otp
  v-model="model"
  class="a_mb_3"
  size="small"
  label="size: small"
></a-input-otp>
<a-input-otp
  v-model="model"
  class="a_mb_3"
  label="size: default"
></a-input-otp>
<a-input-otp
  v-model="model"
  size="large"
  label="size: large"
></a-input-otp>`}}function Ce(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpSize",
  components: {
    AInputOtp,
  },
  setup() {
    const model = ref("123");

    return {
      model,
    };
  },
};`}}var we={name:`PageInputOtpSize`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(`123`),{codeHtml:t}=Se(),{codeJs:n}=Ce();return{codeHtml:t,codeJs:n,model:e}}};function Te(e,t,n,r,i,a){let o=f(`a-input-otp`),s=f(`aloha-example`);return h(),u(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_SIZE_HEADER_`,description:`_A_INPUT_OTP_GROUP_SIZE_DESCRIPTION_`,props:[`size`]},{default:p(()=>[d(o,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,size:`small`,label:`size: small`},null,8,[`modelValue`]),d(o,{class:`a_mb_3`,modelValue:e.model,"onUpdate:modelValue":t[1]||=t=>e.model=t,label:`size: default`},null,8,[`modelValue`]),d(o,{modelValue:e.model,"onUpdate:modelValue":t[2]||=t=>e.model=t,size:`large`,label:`size: large`},null,8,[`modelValue`])]),_:1},8,[`code-html`,`code-js`])}var Ee=b(we,[[`render`,Te]]);function De(){return{codeHtml:`<a-input-otp
  v-model="modelHex"
  class="a_mb_3"
  :validator="validatorHex"
  :is-uppercase="true"
  inputmode="text"
  label="Color (hex)"
></a-input-otp>
<a-input-otp
  v-model="modelLetters"
  :validator="validatorLetters"
  :length="4"
  inputmode="text"
  label="Letters only"
></a-input-otp>
<div>modelHex: {{ modelHex }}</div>
<div>modelLetters: {{ modelLetters }}</div>`}}function Oe(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpValidator",
  components: {
    AInputOtp,
  },
  setup() {
    const modelHex = ref("");
    const modelLetters = ref("");
    const validatorHex = ({ char }) => /^[\\da-f]$/i.test(char);
    const validatorLetters = ({ char }) => /^\\p{L}$/u.test(char);

    return {
      modelHex,
      modelLetters,
      validatorHex,
      validatorLetters,
    };
  },
};`}}var ke={name:`PageInputOtpValidator`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(``),t=g(``),n=({char:e})=>/^[\da-f]$/i.test(e),r=({char:e})=>/^\p{L}$/u.test(e),{codeHtml:i}=De(),{codeJs:a}=Oe();return{codeHtml:i,codeJs:a,modelHex:e,modelLetters:t,validatorHex:n,validatorLetters:r}}};function Ae(e,t,n,r,i,a){let o=f(`a-input-otp`),s=f(`aloha-example`);return h(),u(s,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_VALIDATOR_HEADER_`,description:`_A_INPUT_OTP_GROUP_VALIDATOR_DESCRIPTION_`,props:[`validator`,`inputmode`]},{default:p(()=>[d(o,{class:`a_mb_3`,modelValue:e.modelHex,"onUpdate:modelValue":t[0]||=t=>e.modelHex=t,validator:e.validatorHex,"is-uppercase":!0,inputmode:`text`,label:`_A_INPUT_OTP_EXAMPLE_LABEL_HEX_`},null,8,[`modelValue`,`validator`]),d(o,{modelValue:e.modelLetters,"onUpdate:modelValue":t[1]||=t=>e.modelLetters=t,validator:e.validatorLetters,length:4,inputmode:`text`,label:`_A_INPUT_OTP_EXAMPLE_LABEL_LETTERS_`},null,8,[`modelValue`,`validator`]),l(`div`,null,`modelHex: `+c(e.modelHex),1),l(`div`,null,`modelLetters: `+c(e.modelLetters),1)]),_:1},8,[`code-html`,`code-js`])}var je=b(ke,[[`render`,Ae]]);function Me(){return{codeHtml:`<a-input-otp
  v-for="variant in variants"
  :key="variant"
  v-model="model"
  class="a_mb_3"
  :variant="variant"
  :label="\`variant: \${ variant }\`"
></a-input-otp>`}}function Ne(){return{codeJs:`import {
  ref,
} from "vue";

import {
  AInputOtp,
} from "aloha-vue";

export default {
  name: "PageInputOtpVariant",
  components: {
    AInputOtp,
  },
  setup() {
    const model = ref("123");
    const variants = ["outlined", "filled", "underlined"];

    return {
      model,
      variants,
    };
  },
};`}}var Pe={name:`PageInputOtpVariant`,components:{AlohaExample:_,AInputOtp:v},setup(){let e=g(`123`),t=[`outlined`,`filled`,`underlined`],{codeHtml:n}=Me(),{codeJs:r}=Ne();return{codeHtml:n,codeJs:r,model:e,variants:t}}};function $(e,t,n,r,a,o){let c=f(`a-input-otp`),l=f(`aloha-example`);return h(),u(l,{"code-html":e.codeHtml,"code-js":e.codeJs,header:`_A_INPUT_OTP_GROUP_VARIANT_HEADER_`,description:`_A_INPUT_OTP_GROUP_VARIANT_DESCRIPTION_`,props:[`variant`]},{default:p(()=>[(h(!0),s(i,null,m(e.variants,n=>(h(),u(c,{class:`a_mb_3`,key:n,modelValue:e.model,"onUpdate:modelValue":t[0]||=t=>e.model=t,variant:n,label:`variant: ${n}`},null,8,[`modelValue`,`variant`,`label`]))),128))]),_:1},8,[`code-html`,`code-js`])}var Fe=b(Pe,[[`render`,$]]);function Ie(){return{dataEvents:[{name:`update:model-value`,description:`_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_`,type:`Function`},{name:`finish`,description:`_A_INPUT_OTP_EVENTS_FINISH_DESCRIPTION_`,type:`Function`},{name:`focus`,description:`_A_INPUT_OTP_EVENTS_FOCUS_DESCRIPTION_`,type:`Function`},{name:`blur`,description:`_A_INPUT_OTP_EVENTS_BLUR_DESCRIPTION_`,type:`Function`}]}}function Le(){return{dataMethods:[{name:`focus`,description:`_A_INPUT_OTP_METHODS_FOCUS_DESCRIPTION_`},{name:`blur`,description:`_A_INPUT_OTP_METHODS_BLUR_DESCRIPTION_`}]}}function Re(){let e=o(()=>S({placeholder:`_A_INPUT_OTP_COMPONENT_NAME_`}));return{pageTitle:o(()=>`AInputOtp${e.value?` (${e.value})`:``}`)}}function ze(){return{dataProps:[{name:`hide-help-text-without-translation`,description:`_DOCS_TRANSLATION_HIDE_HELP_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`hide-label-description-without-translation`,description:`_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_`,type:`Boolean`,default:!1,required:!1},{name:`always-translate`,description:`_A_TRANSLATION_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`autocomplete`,description:`_A_INPUT_OTP_PROPS_AUTOCOMPLETE_DESCRIPTION_`,type:`String`,default:`"one-time-code"`,required:!1},{name:`change`,description:`_A_UI_PROPS_CHANGE_DESCRIPTION_`,type:`Function`,default:`() => {}`,required:!1},{name:`char-type`,description:`_A_INPUT_OTP_PROPS_CHAR_TYPE_DESCRIPTION_`,type:`String`,default:`"numeric"`,required:!1},{name:`dependencies`,description:`_A_UI_PROPS_DEPENDENCIES_DESCRIPTION_`,type:`Array / Object`,default:void 0,required:!1},{name:`disabled`,description:`_A_UI_PROPS_DISABLED_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`errors`,description:`_A_UI_PROPS_ERRORS_DESCRIPTION_`,type:`String / Array`,default:void 0,required:!1},{name:`exclude-render-attributes`,description:`_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_`,type:`Array`,default:`[]`,required:!1},{name:`extra`,description:`_A_TRANSLATION_PROPS_EXTRA_DESCRIPTION_`,type:`Object`,default:void 0,required:!1},{name:`help-text`,description:`_A_UI_PROPS_HELP_TEXT_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`html-id`,description:`_A_UI_PROPS_HTML_ID_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`id`,description:`_A_UI_PROPS_ID_DESCRIPTION_`,type:`String / Number`,default:`uniqueId("a_input_otp_")`,required:!1},{name:`id-prefix`,description:`_A_UI_PROPS_ID_PREFIX_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`input-attributes`,description:`_A_UI_PROPS_INPUT_ATTRIBUTES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`input-class`,description:`_A_UI_PROPS_INPUT_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`inputmode`,description:`_A_INPUT_OTP_PROPS_INPUTMODE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`is-hide`,description:`_A_UI_PROPS_IS_HIDE_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`is-render`,description:`_A_UI_PROPS_IS_RENDER_DESCRIPTION_`,type:`Boolean`,default:!0,required:!1},{name:`is-uppercase`,description:`_A_INPUT_OTP_PROPS_IS_UPPERCASE_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`label`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`label-class`,description:`_A_UI_PROPS_LABEL_CLASS_DESCRIPTION_`,type:`String / Object`,default:void 0,required:!1},{name:`label-description`,description:`_A_UI_PROPS_LABEL_DESCRIPTION_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`label-screen-reader`,description:`_A_UI_PROPS_LABEL_SCREEN_READER_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`length`,description:`_A_INPUT_OTP_PROPS_LENGTH_DESCRIPTION_`,type:`Number`,default:6,required:!1},{name:`mask`,description:`_A_INPUT_OTP_PROPS_MASK_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`model-dependencies`,description:`_A_UI_PROPS_MODEL_DEPENDENCIES_DESCRIPTION_`,type:`Object`,default:`{}`,required:!1},{name:`model-undefined`,description:`_A_UI_PROPS_MODEL_UNDEFINED_DESCRIPTION_`,type:`String / Number / Object / Array / Boolean`,default:`""`,required:!1},{name:`model-value`,description:`_A_UI_PROPS_MODEL_VALUE_DESCRIPTION_`,type:`String / Number`,default:void 0,required:!1},{name:`placeholder`,description:`_A_INPUT_OTP_PROPS_PLACEHOLDER_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`readonly`,description:`_A_UI_PROPS_READONLY_DESCRIPTION_`,type:`Boolean`,default:void 0,required:!1},{name:`readonly-default`,description:`_A_UI_PROPS_READONLY_DEFAULT_DESCRIPTION_`,type:`String`,default:`""`,required:!1},{name:`readonly-mask-symbol`,description:`_A_INPUT_OTP_PROPS_READONLY_MASK_SYMBOL_DESCRIPTION_`,type:`String`,default:`"*"`,required:!1},{name:`required`,description:`_A_UI_PROPS_REQUIRED_DESCRIPTION_`,type:`Boolean`,default:!1,required:!1},{name:`separator`,description:`_A_INPUT_OTP_PROPS_SEPARATOR_DESCRIPTION_`,type:`String / Function`,default:void 0,required:!1},{name:`size`,description:`_A_INPUT_OTP_PROPS_SIZE_DESCRIPTION_`,type:`String`,default:void 0,required:!1},{name:`type`,description:`_A_INPUT_OTP_PROPS_TYPE_DESCRIPTION_`,type:`String`,default:`"otp"`,required:!1},{name:`validator`,description:`_A_INPUT_OTP_PROPS_VALIDATOR_DESCRIPTION_`,type:`Function`,default:void 0,required:!1},{name:`variant`,description:`_A_INPUT_OTP_PROPS_VARIANT_DESCRIPTION_`,type:`String`,default:`"outlined"`,required:!1}]}}function Be(){return{dataSlots:[{name:`separator`,description:`_A_INPUT_OTP_SLOTS_SEPARATOR_DESCRIPTION_`}]}}function Ve(){return{dataTranslate:[`_A_INPUT_OTP_CHAR_{{index}}_{{length}}_`]}}var He={name:`PageInputOtp`,components:{AlohaTranslationVisibilityExample:r,AlohaPage:e,AlohaTableProps:t,AlohaTableTranslate:n,ATranslation:C,PageInputOtpBasic:O,PageInputOtpLength:ue,PageInputOtpCharType:j,PageInputOtpValidator:je,PageInputOtpVariant:Fe,PageInputOtpSize:Ee,PageInputOtpMask:he,PageInputOtpSeparator:xe,PageInputOtpFinish:K,PageInputOtpHelpText:ae,PageInputOtpErrors:V,PageInputOtpDisabled:I,PageInputOtpForm:Z},setup(){let{pageTitle:e}=Re(),{dataProps:t}=ze(),{dataEvents:n}=Ie(),{dataSlots:r}=Be(),{dataMethods:i}=Le(),{dataTranslate:a}=Ve();return{dataEvents:n,dataMethods:i,dataProps:t,dataSlots:r,dataTranslate:a,pageTitle:e}}};function Ue(e,t,n,r,i,a){let o=f(`a-translation`),s=f(`aloha-translation-visibility-example`),c=f(`page-input-otp-basic`),l=f(`page-input-otp-length`),m=f(`page-input-otp-char-type`),g=f(`page-input-otp-validator`),_=f(`page-input-otp-variant`),v=f(`page-input-otp-size`),y=f(`page-input-otp-mask`),b=f(`page-input-otp-separator`),x=f(`page-input-otp-finish`),S=f(`page-input-otp-help-text`),C=f(`page-input-otp-errors`),w=f(`page-input-otp-disabled`),T=f(`page-input-otp-form`),E=f(`aloha-table-props`),D=f(`aloha-table-translate`),O=f(`aloha-table-css-vars`),k=f(`aloha-page`);return h(),u(k,{"page-title":e.pageTitle},{body:p(()=>[d(o,{tag:`p`,html:`_A_INPUT_OTP_COMPONENT_DESCRIPTION_`}),d(o,{class:`a_mb_4`,tag:`div`,html:`_A_INPUT_OTP_ACCESSIBILITY_DESCRIPTION_`}),d(s,{"component-name":`AInputOtp`,"is-field":!0}),d(c),d(l),d(m),d(g),d(_),d(v),d(y),d(b),d(x),d(S),d(C),d(w),d(T),d(E,{data:e.dataProps},null,8,[`data`]),d(E,{"table-label":`Events`,data:e.dataEvents,columns:[`name`,`type`,`description`]},null,8,[`data`]),d(E,{"table-label":`Slots`,data:e.dataSlots,columns:[`name`,`description`]},null,8,[`data`]),d(E,{"table-label":`Methods`,data:e.dataMethods,columns:[`name`,`description`]},null,8,[`data`]),d(D,{data:e.dataTranslate},null,8,[`data`]),d(O,{files:`components/ui/AInputOtp`})]),_:1},8,[`page-title`])}var We=b(He,[[`render`,Ue]]);export{We as default};