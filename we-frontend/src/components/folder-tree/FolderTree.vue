<script setup lang="ts">
import FolderTreeNode from './FolderTreeNode.vue'

import type { FolderTreeItem } from '@/types/folder-tree-item'

interface Props {
  folders: FolderTreeItem[]

  loading: boolean

  error: string | null

  selectedFolderId: number | null
}

defineProps<Props>()

const emit = defineEmits<{
  select: [folderId: number]
}>()
</script>

<template>
  <div class="folder-tree">
    <div v-if="loading">Loading folders...</div>

    <div v-else-if="error">
      {{ error }}
    </div>

    <FolderTreeNode
      v-for="folder in folders"
      :key="folder.id"
      :node="folder"
      :selected-folder-id="selectedFolderId"
      @select="emit('select', $event)"
    />
  </div>
</template>
