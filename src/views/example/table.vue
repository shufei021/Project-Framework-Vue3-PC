<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { getTableList, type TableItem } from '@/api/table'

const list = ref<TableItem[]>([])
const loading = ref(true)

onMounted(async () => {
  list.value = await getTableList()
  loading.value = false
})
</script>

<template>
  <section class="page">
    <div class="page-header">
      <h1>Table</h1>
      <p>Typed table data with Element Plus.</p>
    </div>

    <el-table v-loading="loading" :data="list" border>
      <el-table-column prop="id" label="ID" width="100" />
      <el-table-column prop="title" label="Title" min-width="220" />
      <el-table-column prop="author" label="Author" width="120" />
      <el-table-column prop="pageviews" label="Pageviews" width="130" />
      <el-table-column prop="createdAt" label="Created At" width="140" />
      <el-table-column label="Status" width="120">
        <template #default="{ row }">
          <el-tag :type="row.status === 'published' ? 'success' : 'warning'">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
    </el-table>
  </section>
</template>
