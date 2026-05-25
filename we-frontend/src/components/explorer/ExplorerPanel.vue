<script setup lang="ts">
import ExplorerItem from './ExplorerItem.vue'

import type { IExplorerItem } from '@/types/explorer-item'

interface Props {
  items: IExplorerItem[]
  loading: boolean
  error: string | null
}

interface Emits {
  (
    event: 'delete',
    itemId: number,
    type: 'folder' | 'file',
  ): void

  (
    event: 'navigate',
    folderId: number,
  ): void
}

defineProps<Props>()

const emit = defineEmits<Emits>()
</script>

<template>
  <div class="explorer-panel">
    <div v-if="loading" class="explorer-state">
      Loading explorer...
    </div>

    <div v-else-if="error" class="explorer-state error">
      {{ error }}
    </div>

    <div v-else-if="items.length === 0" class="explorer-state">
      Select a folder
    </div>

    <div v-else class="explorer-grid">
      <ExplorerItem v-for="item in items" :key="item.id" :item="item" @delete="
        (
          itemId,
          type,
        ) =>
          emit(
            'delete',
            itemId,
            type,
          )
      " @navigate="
        (
          folderId,
        ) =>
          emit(
            'navigate',

            folderId,
          )
      " />
    </div>
  </div>
</template>

<style scoped>
.explorer-panel {
  height: 100%;

  display: flex;

  flex-direction: column;
}

.explorer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
  padding: 12px;
  overflow-y: auto;
}

.explorer-state {
  padding: 16px;
}

.error {
  color: red;
}
</style>