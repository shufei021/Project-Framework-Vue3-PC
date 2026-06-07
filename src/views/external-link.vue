<script setup lang="ts">
const docsUrl = 'https://panjiachen.github.io/vue-element-admin-site/#/'

function openDocs() {
  window.open(docsUrl, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section class="page">
    <div class="page-header">
      <h1>External Link</h1>
      <p>Compatibility placeholder for the original external documentation entry.</p>
    </div>

    <div class="content-panel">
      <el-button type="primary" @click="openDocs">Open docs</el-button>
    </div>
  </section>
</template>
