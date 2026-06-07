<script setup lang="ts">
import {
  Connection,
  DataAnalysis,
  Document,
  Expand,
  Files,
  Fold,
  Grid,
  House,
  Link,
  List,
  Menu as MenuIcon,
} from '@element-plus/icons-vue'
import { computed } from 'vue'

const props = defineProps<{
  name?: string
}>()

const icons = {
  dashboard: House,
  example: Grid,
  table: List,
  tree: DataAnalysis,
  form: Document,
  nested: Files,
  link: Link,
  expand: Expand,
  fold: Fold,
  menu: MenuIcon,
}

const iconComponent = computed(() => icons[props.name as keyof typeof icons] || Connection)
</script>

<template>
  <component :is="iconComponent" class="app-icon" />
</template>

<style scoped>
.app-icon {
  height: 1em;
  width: 1em;
}
</style>
