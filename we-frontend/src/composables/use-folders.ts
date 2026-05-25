import { ref } from 'vue'

import { folderService } from '@/services/folder/folder.service'

import type { FolderTreeItem } from '@/types/folder-tree-item'

const folders = ref<FolderTreeItem[]>([])

const loading = ref(false)

const error = ref<string | null>(null)

const selectedFolderId = ref<number | null>(null)

async function loadFolders() {
  try {
    loading.value = true

    error.value = null

    const response = await folderService.getFolders()

    folders.value = response.data
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unexpected error'
  } finally {
    loading.value = false
  }
}

function selectFolder(folderId: number) {
  selectedFolderId.value = folderId
}

export function useFolders() {
  return {
    folders,

    loading,

    error,

    selectedFolderId,

    loadFolders,

    selectFolder,
  }
}
