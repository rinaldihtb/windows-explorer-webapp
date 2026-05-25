import { ref } from 'vue'

import { explorerService } from '@/services/explorer/explorer.service'
import { fileService } from '@/services/file/file.service'
import { folderService } from '@/services/folder/folder.service'
import type { IExplorerItem } from '@/types/explorer-item'

export function useExplorer() {
  const items = ref<IExplorerItem[]>([])

  const loading = ref(false)

  const error = ref<string | null>(null)
  const searchQuery = ref('')

  async function loadExplorer(folderId: number) {
    try {
      loading.value = true

      error.value = null

      const response = await explorerService.getExplorerItems(folderId)

      items.value = response.data.items
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unexpected error'
    } finally {
      loading.value = false
    }
  }

  async function searchExplorer(query: string) {
    try {
      loading.value = true

      error.value = null

      const response = await explorerService.searchExplorerItems(query)

      items.value = response.data.items
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unexpected error'
    } finally {
      loading.value = false
    }
  }

  async function reloadExplorer(folderId: number) {
    await loadExplorer(folderId)
  }

  async function uploadFile(folderId: number, file: File) {
    if (!folderId) {
      return
    }

    try {
      loading.value = true

      await fileService.uploadFile(folderId, file)

      await reloadExplorer(folderId)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unexpected error'
    } finally {
      loading.value = false
    }
  }

  async function deleteItem(folderId: number | null, itemId: number, type: 'folder' | 'file') {
    const confirmed = window.confirm('Are you sure?')

    if (!confirmed) {
      return
    }

    try {
      loading.value = true

      if (type === 'folder') {
        await fileService.deleteFolder(itemId)
      } else {
        await fileService.deleteFile(itemId)
      }

      if (folderId === null) {
        await loadRootExplorer()
        return
      }

      await reloadExplorer(folderId)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unexpected error'
    } finally {
      loading.value = false
    }
  }

  let searchTimeout: number | undefined

  function search(
    folderId: number | null,

    query: string,
  ) {
    searchQuery.value = query

    clearTimeout(searchTimeout)

    searchTimeout = window.setTimeout(
      async () => {
        if (!query.trim()) {
          if (folderId === null) {
            items.value = []
            return
          }

          await loadExplorer(folderId)
          return
        }
        await searchExplorer(query)
      },

      300,
    )
  }

  async function createFolder(parentId: number | null) {
    const name = window.prompt('Folder name')

    if (!name?.trim()) {
      return
    }

    try {
      loading.value = true

      await folderService.createFolder(name, parentId)

      if (parentId === null) {
        await loadRootExplorer()

        return
      }

      await reloadExplorer(parentId)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unexpected error'
    } finally {
      loading.value = false
    }
  }

  async function loadRootExplorer() {
    try {
      loading.value = true

      error.value = null

      const response = await explorerService.getRootExplorerItems()

      items.value = response.data.items
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unexpected error'
    } finally {
      loading.value = false
    }
  }

  return {
    items,

    loading,

    error,

    searchQuery,

    createFolder,

    loadExplorer,

    searchExplorer,

    search,

    uploadFile,

    deleteItem,

    loadRootExplorer,
  }
}
