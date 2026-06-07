<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="page">
    <div class="page-header">
      <h1>{{ route.meta.title }}</h1>
      <p>Nested route placeholder for upgraded router structure.</p>
    </div>

    <div class="content-panel">
      Current route: <strong>{{ route.fullPath }}</strong>
    </div>
  </section>
</template>
