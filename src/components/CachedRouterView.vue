<script setup lang="ts">
import { useTagsViewStore } from '@/stores/tags-view'

const tagsViewStore = useTagsViewStore()
</script>

<template>
  <RouterView v-slot="{ Component }">
    <KeepAlive :include="tagsViewStore.cachedViewNames">
      <component :is="Component" />
    </KeepAlive>
  </RouterView>
</template>
