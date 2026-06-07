<script setup lang="ts">
const treeData = [
  {
    id: 1,
    label: 'System',
    children: [
      { id: 11, label: 'Users' },
      { id: 12, label: 'Roles' },
    ],
  },
  {
    id: 2,
    label: 'Content',
    children: [
      { id: 21, label: 'Articles' },
      { id: 22, label: 'Categories' },
    ],
  },
]
</script>

<template>
  <section class="page">
    <div class="page-header">
      <h1>Tree</h1>
      <p>Element Plus tree component placeholder.</p>
    </div>

    <div class="content-panel">
      <el-tree :data="treeData" node-key="id" default-expand-all />
    </div>
  </section>
</template>
