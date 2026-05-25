import { FolderRepository } from '@/modules/folder/repository/folder.repository'
import { FolderService } from '@/modules/folder/service/folder.service'
import { FolderController } from '@/modules/folder/controller/folder.controller'
import { FileRepository } from '@/modules/file/repository/file.repository'
import { FileService } from '@/modules/file/service/file.service'
import { FileController } from '@/modules/file/controller/file.controller'
import { LocalStorageProvider } from '@/modules/file/storage/local-storage.provider'
import { ExplorerService } from '@/modules/explorer/service/explorer.service'
import { ExplorerController } from '@/modules/explorer/controller/explorer.controller'

const folderRepository = new FolderRepository()

const fileRepository = new FileRepository()

const storageProvider = new LocalStorageProvider()

const folderService = new FolderService(
    folderRepository,
    fileRepository,
    storageProvider,
)

const fileService = new FileService(
    fileRepository,
    folderRepository,
    storageProvider,
)

const explorerService = new ExplorerService(folderRepository, fileRepository)

const folderController = new FolderController(folderService)

const fileController = new FileController(fileService)

const explorerController = new ExplorerController(explorerService)

export { folderController, fileController, explorerController, folderService }
