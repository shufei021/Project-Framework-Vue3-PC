<!-- src/components/common/TablePro/index.vue -->
<script setup lang="ts" generic="T extends Record<string, any>">
/**
 * 高级表格组件
 * 集成了搜索表单、工具栏、分页、加载状态、空状态等功能
 * 
 * 用法:
 * <TablePro
 *   :columns="columns"
 *   :data="tableData"
 *   :loading="loading"
 *   :pagination="pagination"
 *   @search="handleSearch"
 *   @page-change="handlePageChange"
 * >
 *   <template #toolbar>
 *     <el-button type="primary">新增</el-button>
 *   </template>
 * </TablePro>
 */
import { ref, computed, useSlots } from 'vue'
import type { TableColumnCtx } from 'element-plus'

// ============================================================
// 类型定义
// ============================================================

/** 表格列配置 */
export interface TableColumn {
  /** 字段名 */
  prop: string
  /** 列标题 */
  label: string
  /** 列宽度 */
  width?: number | string
  /** 最小宽度 */
  minWidth?: number | string
  /** 是否固定列 */
  fixed?: 'left' | 'right' | boolean
  /** 是否可排序 */
  sortable?: boolean | 'custom'
  /** 对齐方式 */
  align?: 'left' | 'center' | 'right'
  /** 是否显示溢出提示 */
  showOverflowTooltip?: boolean
  /** 自定义渲染函数 */
  formatter?: (row: T, column: TableColumn, cellValue: any, index: number) => string | VNode
  /** 插槽名（用于自定义列内容） */
  slot?: string
  /** 是否隐藏 */
  hidden?: boolean
  /** 子列 */
  children?: TableColumn[]
}

/** 分页配置 */
export interface PaginationConfig {
  currentPage: number
  pageSize: number
  total: number
  pageSizes?: number[]
  layout?: string
  background?: boolean
}

/** 排序参数 */
export interface SortParams {
  prop: string
  order: 'ascending' | 'descending' | null
}

// ============================================================
// Props & Emits
// ============================================================

interface Props {
  /** 表格列配置 */
  columns: TableColumn[]
  /** 表格数据 */
  data?: T[]
  /** 加载状态 */
  loading?: boolean
  /** 分页配置 */
  pagination?: PaginationConfig
  /** 是否显示分页 */
  showPagination?: boolean
  /** 表格高度 */
  maxHeight?: number | string
  /** 是否显示边框 */
  border?: boolean
  /** 是否斑马纹 */
  stripe?: boolean
  /** 是否显示索引列 */
  showIndex?: boolean
  /** 索引列宽度 */
  indexWidth?: number
  /** 是否显示多选 */
  showSelection?: boolean
  /** 默认排序 */
  defaultSort?: SortParams
  /** 行高 */
  rowHeight?: number | string
  /** 表格尺寸 */
  size?: 'large' | 'default' | 'small'
  /** 是否树形表格 */
  treeProps?: { children: string; hasChildren: string }
  /** 合并行/列方法 */
  spanMethod?: (data: { row: T; column: TableColumnCtx<T>; rowIndex: number; columnIndex: number }) => [number, number] | { rowspan: number; colspan: number }
}

interface Emits {
  /** 选中行变化 */
  (e: 'selection-change', selection: T[]): void
  /** 行点击 */
  (e: 'row-click', row: T, column: TableColumnCtx<T>, event: Event): void
  /** 排序变化 */
  (e: 'sort-change', sort: SortParams): void
  /** 分页变化 */
  (e: 'page-change', page: number): void
  /** 每页条数变化 */
  (e: 'size-change', size: number): void
  /** 搜索（由 SearchForm 触发） */
  (e: 'search', params: Record<string, any>): void
  /** 重置搜索 */
  (e: 'reset'): void
}

const props = withDefaults(defineProps<Props>(), {
  data: () => [],
  loading: false,
  showPagination: true,
  border: true,
  stripe: true,
  showIndex: true,
  indexWidth: 60,
  showSelection: false,
  rowHeight: 50,
  size: 'default'
})

const emit = defineEmits<Emits>()
const slots = useSlots()

// ============================================================
// 内部状态
// ============================================================

/** 当前选中的行 */
const selectedRows = ref<T[]>([])
const currentSort = ref<SortParams>(props.defaultSort || { prop: '', order: null })

// ============================================================
// 计算属性
// ============================================================

/** 可见列（排除隐藏列） */
const visibleColumns = computed(() => {
  return props.columns.filter((col) => !col.hidden)
})

/** 列类型 */
const columnTypes = computed(() => {
  return visibleColumns.value.map(() => 'default')
})

// ============================================================
// 方法
// ============================================================

/** 选中行变化 */
const handleSelectionChange = (rows: T[]) => {
  selectedRows.value = rows
  emit('selection-change', rows)
}

/** 行点击 */
const handleRowClick = (row: T, column: TableColumnCtx<T>, event: Event) => {
  emit('row-click', row, column, event)
}

/** 排序变化 */
const handleSortChange = (sort: SortParams) => {
  currentSort.value = sort
  emit('sort-change', sort)
}

/** 分页变化 */
const handlePageChange = (page: number) => {
  emit('page-change', page)
}

/** 每页条数变化 */
const handleSizeChange = (size: number) => {
  emit('size-change', size)
}

/** 清空选中 */
const clearSelection = () => {
  selectedRows.value = []
}

// ============================================================
// 暴露方法给父组件
// ============================================================

defineExpose({
  clearSelection,
  selectedRows
})
</script>

<template>
  <div class="table-pro">
    <!-- 搜索表单区域 -->
    <div v-if="slots.search" class="table-pro__search">
      <SearchForm @search="(params) => emit('search', params)" @reset="emit('reset')">
        <slot name="search" />
      </SearchForm>
    </div>

    <!-- 工具栏区域 -->
    <div v-if="slots.toolbar || slots.toolbarLeft || slots.toolbarRight" class="table-pro__toolbar">
      <div class="toolbar-left">
        <slot name="toolbarLeft" />
        <slot name="toolbar" />
      </div>
      <div class="toolbar-right">
        <slot name="toolbarRight" />
      </div>
    </div>

    <!-- 表格 -->
    <div class="table-pro__table">
      <el-table
        ref="tableRef"
        v-loading="loading"
        :data="data"
        :max-height="maxHeight"
        :border="border"
        :stripe="stripe"
        :size="size"
        :row-style="{ height: typeof rowHeight === 'number' ? `${rowHeight}px` : rowHeight }"
        :tree-props="treeProps"
        :span-method="spanMethod as any"
        :default-sort="defaultSort"
        highlight-current-row
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
        @sort-change="handleSortChange"
      >
        <!-- 多选列 -->
        <el-table-column
          v-if="showSelection"
          type="selection"
          width="50"
          align="center"
          fixed="left"
        />

        <!-- 索引列 -->
        <el-table-column
          v-if="showIndex"
          type="index"
          :label="$t('common.index')"
          :width="indexWidth"
          align="center"
          fixed="left"
        />

        <!-- 动态列 -->
        <template v-for="column in visibleColumns" :key="column.prop">
          <!-- 有子列 - 多级表头 -->
          <el-table-column
            v-if="column.children && column.children.length > 0"
            :label="column.label"
            :align="column.align || 'left'"
          >
            <el-table-column
              v-for="child in column.children"
              :key="child.prop || child.label"
              :prop="child.prop"
              :label="child.label"
              :width="child.width"
              :min-width="child.minWidth"
              :sortable="child.sortable"
              :align="child.align || 'left'"
              :show-overflow-tooltip="child.showOverflowTooltip !== false"
            >
              <template v-if="child.slot" #default="scope">
                <slot :name="child.slot" v-bind="scope" />
              </template>
            </el-table-column>
          </el-table-column>

          <!-- 普通列 -->
          <el-table-column
            v-else
            :prop="column.prop"
            :label="column.label"
            :width="column.width"
            :min-width="column.minWidth"
            :fixed="column.fixed"
            :sortable="column.sortable"
            :align="column.align || 'left'"
            :show-overflow-tooltip="column.showOverflowTooltip !== false"
          >
            <template v-if="column.slot" #default="scope">
              <slot :name="column.slot" v-bind="scope" />
            </template>
            <template v-else-if="column.formatter" #default="scope">
              {{ column.formatter(scope.row, column, scope.row[column.prop], scope.$index) }}
            </template>
          </el-table-column>
        </template>

        <!-- 空状态 -->
        <template #empty>
          <slot name="empty">
            <div class="empty-state">
              <el-empty :description="$t('common.noData')" :image-size="100" />
            </div>
          </slot>
        </template>
      </el-table>
    </div>

    <!-- 分页 -->
    <div v-if="showPagination && pagination" class="table-pro__pagination">
      <el-pagination
        v-model:current-page="pagination.currentPage"
        v-model:page-size="pagination.pageSize"
        :total="pagination.total"
        :page-sizes="pagination.pageSizes || [10, 20, 50, 100]"
        :layout="pagination.layout || 'total, sizes, prev, pager, next, jumper'"
        :background="pagination.background !== false"
        @current-change="handlePageChange"
        @size-change="handleSizeChange"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.table-pro {
  background-color: #fff;
  border-radius: 6px;
  padding: 0;

  &__search {
    padding: 16px 16px 0;
  }

  &__toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;

    .toolbar-left,
    .toolbar-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }

  &__table {
    padding: 0 16px;

    :deep(.el-table) {
      --el-table-header-bg-color: #f5f7fa;

      .el-table__header th {
        font-weight: 600;
        color: var(--text-primary);
      }
    }
  }

  &__pagination {
    display: flex;
    justify-content: flex-end;
    padding: 16px;
  }

  .empty-state {
    padding: 40px 0;
  }
}
</style>