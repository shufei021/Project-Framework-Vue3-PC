<script setup lang="ts">
const metrics = [
  { label: 'Visits', value: '102,400', change: '+12.5%' },
  { label: 'Messages', value: '8,460', change: '+4.2%' },
  { label: 'Orders', value: '2,530', change: '+8.8%' },
  { label: 'Revenue', value: '$18,230', change: '+6.1%' },
]
</script>

<template>
  <section class="page dashboard-page">
    <div class="page-header">
      <h1>Dashboard</h1>
      <p>Vue2 admin template upgraded to the Vue3 stack.</p>
    </div>

    <div class="metric-grid">
      <div v-for="item in metrics" :key="item.label" class="metric-card">
        <span>{{ item.label }}</span>
        <strong>{{ item.value }}</strong>
        <small>{{ item.change }}</small>
      </div>
    </div>

    <div class="content-panel">
      <h2>Upgrade Scope</h2>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="Build">Vite</el-descriptions-item>
        <el-descriptions-item label="Framework">Vue 3</el-descriptions-item>
        <el-descriptions-item label="Language">TypeScript</el-descriptions-item>
        <el-descriptions-item label="UI">Element Plus</el-descriptions-item>
        <el-descriptions-item label="Router">Vue Router 4</el-descriptions-item>
        <el-descriptions-item label="Store">Pinia</el-descriptions-item>
      </el-descriptions>
    </div>
  </section>
</template>
