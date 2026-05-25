<script setup lang="ts">
import { computed, ref } from 'vue'

import type { FolderTreeItem } from '@/types/folder-tree-item'

interface Props {
  node: FolderTreeItem

  selectedFolderId: number | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  select: [folderId: number]
}>()

const expanded = ref(true)

const hasChildren = computed(() => {
  return props.node.children.length > 0
})

function toggleExpand() {
  expanded.value = !expanded.value
}

function selectFolder() {
  emit('select', props.node.id)
}
</script>

<template>
  <div class="tree-node">
    <div
      class="tree-node-label"
      :class="{
        selected: selectedFolderId === node.id,
      }"
    >
      <button v-if="hasChildren" class="expand-button" @click="toggleExpand">
        {{ expanded ? '-' : '+' }}
      </button>

      <span class="folder-name" @click="selectFolder"> 📁 {{ node.name }} </span>
    </div>

    <div v-if="expanded && hasChildren" class="children">
      <FolderTreeNode
        v-for="child in node.children"
        :key="child.id"
        :node="child"
        :selected-folder-id="selectedFolderId"
        @select="emit('select', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.tree-node {
  margin-left: 12px;
}

.tree-node-label {
  display: flex;

  align-items: center;

  gap: 6px;

  padding: 4px 0;
}

.folder-name {
  cursor: pointer;
}

.expand-button {
  width: 20px;

  cursor: pointer;
}

.children {
  margin-left: 12px;
}

.selected {
  background: #e5e7eb;

  border-radius: 4px;
}
</style>
