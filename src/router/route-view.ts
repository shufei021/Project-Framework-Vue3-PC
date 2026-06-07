import { computed, defineAsyncComponent, defineComponent, h, type AsyncComponentLoader } from 'vue'

import { useTagsViewStore } from '@/stores/tags-view'

export function createRouteView(name: string, path: string, loader: AsyncComponentLoader) {
  const AsyncRouteView = defineAsyncComponent(loader)

  return defineComponent({
    name,
    setup() {
      const tagsViewStore = useTagsViewStore()
      const viewKey = computed(() => tagsViewStore.getViewKey(path))

      return () => h(AsyncRouteView, { key: viewKey.value })
    },
  })
}
