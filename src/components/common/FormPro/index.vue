<!-- src/components/common/FormPro/index.vue -->
<script setup lang="ts">
/**
 * 高级表单组件
 * 支持动态表单配置、表单验证、栅格布局等
 * 
 * 用法:
 * <FormPro
 *   ref="formRef"
 *   :form-items="formItems"
 *   :model="formData"
 *   :rules="rules"
 *   @submit="handleSubmit"
 * />
 */
import { ref, computed, watch } from 'vue'
import type { FormInstance, FormRules, FormItemRule } from 'element-plus'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// ============================================================
// 类型定义
// ============================================================

/** 表单配置项类型 */
export type FormItemType =
  | 'input'
  | 'textarea'
  | 'number'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'switch'
  | 'date'
  | 'datetime'
  | 'time'
  | 'rate'
  | 'slider'
  | 'color'
  | 'upload'
  | 'editor'
  | 'cascader'
  | 'transfer'
  | 'custom'

/** 表单配置项 */
export interface FormItem {
  /** 字段名 */
  prop: string
  /** 标签 */
  label: string
  /** 类型 */
  type: FormItemType
  /** 占位符 */
  placeholder?: string
  /** 栅格占据列数（24列） */
  span?: number
  /** 是否隐藏 */
  hidden?: boolean
  /** 是否必填（自动生成验证规则） */
  required?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 是否可清除 */
  clearable?: boolean
  /** 提示文字 */
  tooltip?: string
  /** 验证规则 */
  rules?: FormItemRule[]
  /** 选项（select/radio/checkbox） */
  options?: Array<{ label: string; value: any; disabled?: boolean }>
  /** 额外配置（根据类型不同） */
  config?: Record<string, any>
  /** 插槽名（自定义渲染） */
  slot?: string
  /** 值变化回调 */
  onChange?: (value: any) => void
  /** 是否显示密码切换 */
  showPassword?: boolean
  /** 前缀图标 */
  prefixIcon?: string
  /** 后缀图标 */
  suffixIcon?: string
}

// ============================================================
// Props & Emits
// ============================================================

interface Props {
  /** 表单数据 */
  model: Record<string, any>
  /** 表单配置项 */
  formItems: FormItem[]
  /** 验证规则 */
  rules?: FormRules
  /** 表单标签宽度 */
  labelWidth?: string | number
  /** 表单尺寸 */
  size?: 'large' | 'default' | 'small'
  /** 是否显示操作按钮 */
  showActions?: boolean
  /** 提交按钮文字 */
  submitText?: string
  /** 重置按钮文字 */
  resetText?: string
  /** 提交按钮加载 */
  submitLoading?: boolean
  /** 列间距 */
  gutter?: number
  /** 每行显示列数（用于计算默认 span） */
  cols?: number
  /** 是否禁用整个表单 */
  disabled?: boolean
  /** 是否内联模式 */
  inline?: boolean
}

interface Emits {
  (e: 'submit', model: Record<string, any>): void
  (e: 'reset'): void
  (e: 'validate', valid: boolean): void
}

const props = withDefaults(defineProps<Props>(), {
  rules: () => ({}),
  labelWidth: '100px',
  size: 'default',
  showActions: true,
  submitText: '提交',
  resetText: '重置',
  submitLoading: false,
  gutter: 20,
  cols: 2,
  disabled: false,
  inline: false
})

const emit = defineEmits<Emits>()

// ============================================================
// 内部状态
// ============================================================

const formRef = ref<FormInstance>()
const slots = useSlots()

// ============================================================
// 计算属性
// ============================================================

/** 可见的配置项 */
const visibleItems = computed(() => {
  return props.formItems.filter((item) => !item.hidden)
})

/** 默认 span 值 */
const defaultSpan = computed(() => {
  return Math.floor(24 / props.cols)
})

/** 提交按钮文字 */
const submitBtnText = computed(() => {
  return props.submitText || t('common.submit')
})

/** 重置按钮文字 */
const resetBtnText = computed(() => {
  return props.resetText || t('common.reset')
})

// ============================================================
// 方法
// ============================================================

/** 提交 */
const handleSubmit = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    emit('validate', true)
    emit('submit', { ...props.model })
  } catch {
    emit('validate', false)
    ElMessage.warning(t('validate.pleaseCheckForm'))
  }
}

/** 重置 */
const handleReset = () => {
  formRef.value?.resetFields()
  emit('reset')
}

/** 清除验证 */
const clearValidate = (props?: string | string[]) => {
  formRef.value?.clearValidate(props)
}

/** 验证字段 */
const validateField = async (props?: string | string[]) => {
  return formRef.value?.validateField(props)
}

/** 滚动到指定字段 */
const scrollToField = (prop: string) => {
  formRef.value?.scrollToField(prop)
}

// ============================================================
// 暴露方法
// ============================================================

defineExpose({
  formRef,
  clearValidate,
  validateField,
  scrollToField,
  handleSubmit,
  handleReset
})

// ============================================================
// 监听
// ============================================================

/** 监听表单数据变化 */
watch(
  () => props.model,
  () => {
    // 可以在需要时发出 change 事件
  },
  { deep: true }
)
</script>

<template>
  <div class="form-pro" :class="{ 'form-pro--inline': inline }">
    <el-form
      ref="formRef"
      :model="model"
      :rules="rules"
      :label-width="labelWidth"
      :size="size"
      :disabled="disabled"
      :inline="inline"
      @submit.prevent="handleSubmit"
    >
      <el-row :gutter="gutter">
        <template v-for="item in visibleItems" :key="item.prop">
          <el-col :span="item.span || defaultSpan">
            <el-form-item
              :prop="item.prop"
              :label="item.label"
              :rules="item.rules"
            >
              <!-- 自定义插槽 -->
              <template v-if="item.slot">
                <slot :name="item.slot" :item="item" :model="model" />
              </template>

              <!-- 输入框 -->
              <el-input
                v-else-if="item.type === 'input'"
                v-model="model[item.prop]"
                :placeholder="item.placeholder || `请输入${item.label}`"
                :disabled="item.disabled"
                :clearable="item.clearable !== false"
                :show-password="item.showPassword"
                :prefix-icon="item.prefixIcon"
                :suffix-icon="item.suffixIcon"
                v-bind="item.config"
                @change="item.onChange?.($event)"
              />

              <!-- 文本域 -->
              <el-input
                v-else-if="item.type === 'textarea'"
                v-model="model[item.prop]"
                type="textarea"
                :placeholder="item.placeholder || `请输入${item.label}`"
                :disabled="item.disabled"
                :clearable="item.clearable !== false"
                :rows="item.config?.rows || 3"
                v-bind="item.config"
              />

              <!-- 数字输入框 -->
              <el-input-number
                v-else-if="item.type === 'number'"
                v-model="model[item.prop]"
                :placeholder="item.placeholder || `请输入${item.label}`"
                :disabled="item.disabled"
                v-bind="item.config"
              />

              <!-- 下拉选择 -->
              <el-select
                v-else-if="item.type === 'select'"
                v-model="model[item.prop]"
                :placeholder="item.placeholder || `请选择${item.label}`"
                :disabled="item.disabled"
                :clearable="item.clearable !== false"
                v-bind="item.config"
                @change="item.onChange?.($event)"
              >
                <el-option
                  v-for="opt in item.options"
                  :key="opt.value"
                  :label="opt.label"
                  :value="opt.value"
                  :disabled="opt.disabled"
                />
              </el-select>

              <!-- 单选 -->
              <el-radio-group
                v-else-if="item.type === 'radio'"
                v-model="model[item.prop]"
                :disabled="item.disabled"
                v-bind="item.config"
              >
                <el-radio
                  v-for="opt in item.options"
                  :key="opt.value"
                  :value="opt.value"
                  :disabled="opt.disabled"
                >
                  {{ opt.label }}
                </el-radio>
              </el-radio-group>

              <!-- 多选 -->
              <el-checkbox-group
                v-else-if="item.type === 'checkbox'"
                v-model="model[item.prop]"
                :disabled="item.disabled"
                v-bind="item.config"
              >
                <el-checkbox
                  v-for="opt in item.options"
                  :key="opt.value"
                  :value="opt.value"
                  :disabled="opt.disabled"
                >
                  {{ opt.label }}
                </el-checkbox>
              </el-checkbox-group>

              <!-- 开关 -->
              <el-switch
                v-else-if="item.type === 'switch'"
                v-model="model[item.prop]"
                :disabled="item.disabled"
                v-bind="item.config"
              />

              <!-- 日期选择 -->
              <el-date-picker
                v-else-if="item.type === 'date'"
                v-model="model[item.prop]"
                type="date"
                :placeholder="item.placeholder || `请选择${item.label}`"
                :disabled="item.disabled"
                :clearable="item.clearable !== false"
                v-bind="item.config"
              />

              <!-- 日期时间选择 -->
              <el-date-picker
                v-else-if="item.type === 'datetime'"
                v-model="model[item.prop]"
                type="datetime"
                :placeholder="item.placeholder || `请选择${item.label}`"
                :disabled="item.disabled"
                :clearable="item.clearable !== false"
                v-bind="item.config"
              />

              <!-- 评分 -->
              <el-rate
                v-else-if="item.type === 'rate'"
                v-model="model[item.prop]"
                :disabled="item.disabled"
                v-bind="item.config"
              />

              <!-- 滑块 -->
              <el-slider
                v-else-if="item.type === 'slider'"
                v-model="model[item.prop]"
                :disabled="item.disabled"
                v-bind="item.config"
              />

              <!-- 颜色选择 -->
              <el-color-picker
                v-else-if="item.type === 'color'"
                v-model="model[item.prop]"
                :disabled="item.disabled"
                v-bind="item.config"
              />

              <!-- 上传 -->
              <ImageUpload
                v-else-if="item.type === 'upload'"
                v-model="model[item.prop]"
                :disabled="item.disabled"
                v-bind="item.config"
              />

              <!-- 级联选择 -->
              <el-cascader
                v-else-if="item.type === 'cascader'"
                v-model="model[item.prop]"
                :options="item.options"
                :placeholder="item.placeholder || `请选择${item.label}`"
                :disabled="item.disabled"
                :clearable="item.clearable !== false"
                v-bind="item.config"
              />

              <!-- 自定义默认 -->
              <template v-else>
                <slot :name="item.prop" :item="item" :model="model" />
              </template>

              <!-- 提示 -->
              <el-tooltip
                v-if="item.tooltip"
                :content="item.tooltip"
                placement="top"
              >
                <el-icon class="form-pro__tooltip-icon">
                  <QuestionFilled />
                </el-icon>
              </el-tooltip>
            </el-form-item>
          </el-col>
        </template>
      </el-row>
    </el-form>

    <!-- 操作按钮 -->
    <div v-if="showActions" class="form-pro__actions">
      <el-button
        type="primary"
        :loading="submitLoading"
        @click="handleSubmit"
      >
        {{ submitBtnText }}
      </el-button>
      <el-button @click="handleReset">
        {{ resetBtnText }}
      </el-button>
      <slot name="actions" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.form-pro {
  &__tooltip-icon {
    margin-left: 4px;
    color: var(--text-secondary);
    cursor: help;
  }

  &__actions {
    padding: 16px 0;
    text-align: center;

    .el-button + .el-button {
      margin-left: 12px;
    }
  }

  &--inline {
    .form-pro__actions {
      display: inline-block;
      padding: 0 0 0 12px;
    }
  }
}
</style>