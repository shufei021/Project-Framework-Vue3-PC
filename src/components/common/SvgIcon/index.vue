<!-- src/components/common/SvgIcon/index.vue -->
<script setup lang="ts">
import { computed } from 'vue'

defineOptions({
  inheritAttrs: false, // 不继承 除 props 内的 其他属性
  name: 'SvgIcon'
})

interface Props {
  /** 图标名称（对应 SVG 文件名，不含 .svg） */
  name: string
  /** 图标宽度 */
  width?: number | string
   /** 图标高度 */
  height?: number | string
  /** 图标大小 */
  size?: number | string
  /** 图标颜色 */
  color?: string
  /** 自定义类名 */
  className?: string
}
// 设置默认值 withDefaults 使用默认值
const props = withDefaults(defineProps<Props>(), {
  
})
const iconHref = computed(() => `#icon-${props.name}`)
</script>

<template>
  <svg
    class="svg-icon"
    :class="className"
    :style="{ width: Number(width || size || 14) + 'px', height: Number(height || size || 14) + 'px', color }"
    fill="currentColor"
    aria-hidden="true"
  >
    <use :href="iconHref" />
  </svg>
</template>

<style lang="scss" scoped>
.svg-icon {
  display: inline-block;
  vertical-align: middle;
  overflow: hidden;
  transition: color 0.3s, fill 0.3s;
}
</style>
