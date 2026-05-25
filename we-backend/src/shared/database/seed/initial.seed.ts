import { folderService } from '@/shared/container/index'

export async function initialSeed() {
    console.log('🌱 Seeding folders...')

    const existingTree = await folderService.getFolderTree()

    if (existingTree.length > 0) {
        console.log('⚠️ Folders already seeded, skipping...')

        return
    }

    await folderService.createFolder({
        name: 'Documents',
        parentId: null,
    })

    await folderService.createFolder({
        name: 'Downloads',
        parentId: null,
    })

    await folderService.createFolder({
        name: 'Videos',
        parentId: null,
    })

    await folderService.createFolder({
        name: 'Audio',
        parentId: null,
    })

    console.log('✅ Folder seeding completed')
}
