<script setup lang="ts">
import FolderTree from '@/components/folder-tree/FolderTree.vue'
import ExplorerPanel from '@/components/explorer/ExplorerPanel.vue'
import ExplorerToolbar from '@/components/explorer/ExplorerToolbar.vue'
import { useExplorer } from '@/composables/use-explorer'
import { onMounted } from 'vue'
import { useFolders } from '@/composables/use-folders'

const {
  items,
  loading,
  error,
  loadExplorer,
  search,
  uploadFile,
  createFolder,
  deleteItem,
  loadRootExplorer,
} = useExplorer()

const {
  folders,
  loading: foldersLoading,
  error: foldersError,
  selectedFolderId,
  loadFolders,
  selectFolder,
} = useFolders()

onMounted(() => {
  loadFolders()
  loadRootExplorer()
})

async function handleFolderSelect(folderId: number) {
  selectFolder(folderId)

  await loadExplorer(folderId)
}

async function navigateFolder(folderId: number) {
  await handleFolderSelect(folderId)
}

async function refreshAll() {
  await loadFolders()

  if (selectedFolderId.value) {
    await loadExplorer(selectedFolderId.value)
  }
}
</script>

<template>
  <div class="explorer-layout">
    <aside class="left-panel">
      <FolderTree
        :folders="folders"
        :loading="foldersLoading"
        :error="foldersError"
        :selected-folder-id="selectedFolderId"
        @select="handleFolderSelect"
      />
    </aside>

    <main class="right-panel">
      <ExplorerToolbar
        :disabled-search="selectedFolderId === null"
        :disabled-upload="selectedFolderId === null"
        @search="(query) => search(selectedFolderId, query)"
        @upload="(file) => selectedFolderId && uploadFile(selectedFolderId, file).then(refreshAll)"
        @create-folder="() => createFolder(selectedFolderId).then(refreshAll)"
      />
      <ExplorerPanel
        :items="items"
        :loading="loading"
        :error="error"
        @delete="(itemId, type) => deleteItem(selectedFolderId, itemId, type).then(refreshAll)"
        @navigate="navigateFolder"
      />
    </main>
  </div>
</template>

<style scoped>
.explorer-layout {
  display: flex;

  height: 100vh;
}

.left-panel {
  width: 320px;

  border-right: 1px solid #ddd;

  padding: 16px;

  overflow: auto;
}

.right-panel {
  flex: 1;

  padding: 16px;

  overflow: auto;
}
</style>
