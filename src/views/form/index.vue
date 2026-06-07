<script setup lang="ts">
import { reactive } from 'vue'

const form = reactive({
  title: '',
  region: '',
  delivery: false,
  type: [],
  desc: '',
})
</script>

<template>
  <section class="page">
    <div class="page-header">
      <h1>Form</h1>
      <p>Element Plus form migrated to Vue 3 composition API.</p>
    </div>

    <el-form :model="form" label-width="120px" class="content-panel form-panel">
      <el-form-item label="Activity name">
        <el-input v-model="form.title" />
      </el-form-item>
      <el-form-item label="Activity zone">
        <el-select v-model="form.region" placeholder="Select">
          <el-option label="Shanghai" value="shanghai" />
          <el-option label="Beijing" value="beijing" />
        </el-select>
      </el-form-item>
      <el-form-item label="Instant delivery">
        <el-switch v-model="form.delivery" />
      </el-form-item>
      <el-form-item label="Activity type">
        <el-checkbox-group v-model="form.type">
          <el-checkbox label="Online" value="online" />
          <el-checkbox label="Offline" value="offline" />
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="Description">
        <el-input v-model="form.desc" type="textarea" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary">Create</el-button>
        <el-button>Cancel</el-button>
      </el-form-item>
    </el-form>
  </section>
</template>
