export default function HtmlAPI() {
  const codeHtml = `<a-button class="a_btn a_btn_secondary a_mb_3" id="btn_skeleton_modal" text="_A_SKELETON_EXAMPLE_BTN_LOAD_" :disabled="loading" @click="open"></a-button>
<a-modal v-if="isModalVisible" selector-close-ids="btn_skeleton_modal" header-text="Aloha" :close="close" :is-loading-content="loading" :skeleton="{ rows: 4 }">
  <template v-slot:modalBody>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  </template>
</a-modal>`;

  return {
    codeHtml,
  };
}
