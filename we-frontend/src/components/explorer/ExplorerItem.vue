<script setup lang="ts">
import type { IExplorerItem } from '@/types/explorer-item'

interface Props {
    item: IExplorerItem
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

const props = defineProps<Props>()

const emit = defineEmits<Emits>()

function handleDelete() {
    emit(
        'delete',
        props.item.id,
        props.item.type,
    )
}

function handleDoubleClick() {
    if (props.item.type !== 'folder') {
        return
    }

    emit(
        'navigate',

        props.item.id,
    )
}
</script>

<template>
    <div class="explorer-item" @dblclick="handleDoubleClick">
        <button class="delete-button" @click="handleDelete">
            Delete
        </button>
        <span class="icon">
            {{
                item.type === 'folder'
                    ? '📁'
                    : '📄'
            }}
        </span>


        <span class="name">
            {{ item.name }}
        </span>
    </div>

</template>

<style scoped>
.explorer-item {
    display: flex;
    cursor: pointer;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
}

.icon {
    font-size: 32px;
}

.name {
    text-align: center;
    word-break: break-word;
}


.delete-button {
    margin-top: 8px;
    border: none;
    background: transparent;
}
</style>