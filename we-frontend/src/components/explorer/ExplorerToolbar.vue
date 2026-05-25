<script setup lang="ts">
interface Props {
  disabledSearch: boolean
  disabledUpload: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  search: [query: string]
  createFolder: []
  upload: [file: File]
}>()

function handleSearch(event: Event) {
  const target = event.target as HTMLInputElement

  emit('search', target.value)
}

function handleFileChange(event: Event) {
  const target = event.target as HTMLInputElement

  const file = target.files?.[0]

  if (!file) {
    return
  }

  emit('upload', file)

  target.value = ''
}
</script>

<template>
  <div class="toolbar">
    <input type="text" placeholder="Search..." :disabled="disabledSearch" @input="handleSearch" />

    <label class="upload-button">
      Upload

      <input type="file" hidden :disabled="disabledUpload" @change="handleFileChange" />
    </label>
    <button @click="emit('createFolder')">New Folder</button>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;

  gap: 12px;

  margin-bottom: 16px;
}

input[type='text'] {
  flex: 1;

  padding: 8px;
}

.upload-button {
  display: flex;

  align-items: center;

  padding: 8px 12px;

  border: 1px solid #ddd;

  cursor: pointer;
}
</style>
