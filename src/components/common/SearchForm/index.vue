<!-- src/components/common/SearchForm/index.vue -->
<script setup lang="ts">
/**
 * 搜索表单组件
 * 用于 TablePro 或其他列表页面的搜索筛选
 * 
 * 用法:
 * <SearchForm @search="handleSearch" @reset="handleReset">
 *   <el-form-item label="关键词">
 *     <el-input v-model="keyword" />
 *   </el-form-item>
 * </SearchForm>
 */
import { ref } from 'vue'

interface Emits {
  (e: 'search', params: Record<string, any>): void
  (e: 'reset'): void
}

const emit = defineEmits<Emits>()

/** 是否展开更多条件 */
const isExpanded = ref(false)

/** 搜索 */
const handleSearch = () => {
  emit('search', {})
}

/** 重置 */
const handleReset = () => {
  emit('reset')
}

/** 切换展开 */
const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}
</script>

<template>
  <div class="search-form" :class="{ 'is-expanded': isExpanded }">
    <el-form :inline="true" :size="'default'">
      <div class="search-form__fields">
        <slot />
      </div>

      <div class="search-form__actions">
        <el-button type="primary" :icon="'Search'" @click="handleSearch">
          {{ t('common.search') }}
        </el-button>
        <el-button :icon="'Refresh'" @click="handleReset">
          {{ t('common.reset') }}
        </el-button>
        <el-button
          v-if="$slots.more"
          type="primary"
          link
          @click="toggleExpand"
        >
          {{ isExpanded ? '收起' : '展开' }}
          <el-icon>
            <ArrowUp v-if="isExpanded" />
            <ArrowDown v-else />
          </el-icon>
        </el-button>
      </div>
    </el-form>

    <!-- 展开区域 -->
    <div v-if="$slots.more && isExpanded" class="search-form__more">
      <slot name="more" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.search-form {
  background-color: #fff;
  border-radius: 6px;
  padding: 16px 16px 0;

  :deep(.el-form) {
    display: flex;
    flex-wrap: wrap;
    gap: 0;
  }

  &__fields {
    flex: 1;
    display: flex;
    flex-wrap: wrap;

    :deep(.el-form-item) {
      margin-bottom: 16px;
      margin-right: 16px;
    }
  }

  &__actions {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding-bottom: 16px;
    white-space: nowrap;
  }

  &__more {
    padding: 0 0 16px;
    border-top: 1px dashed var(--border-color-light);
    padding-top: 16px;
  }
}
</style>