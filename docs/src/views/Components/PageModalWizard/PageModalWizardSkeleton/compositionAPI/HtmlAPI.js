export default function HtmlAPI() {
  const codeHtml = `<a-button class="a_btn a_btn_secondary a_mb_3" id="btn_skeleton_modal" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="open"></a-button>
<a-modal-wizard v-if="isModalVisible" selector-close-ids="btn_skeleton_modal" header-text="Aloha" :close="close" :is-loading-content="loading" :skeleton="{ rows: 4 }" :steps="steps">
  <template v-slot:step1>
    <p>Lorem ipsum dolor sit amet.</p>
  </template>
  <template v-slot:step2>
    <p>Consectetur adipiscing elit.</p>
  </template>
</a-modal-wizard>`;

  return {
    codeHtml,
  };
}
