import { FOLDERS, FolderType } from '../types'

type FolderSidebarProps = {
  activeFolder: FolderType | 'all'
  onFolderChange: (folder: FolderType | 'all') => void
  folderCounts: Record<FolderType | 'all', number>
}

export const FolderSidebar = ({ activeFolder, onFolderChange, folderCounts }: FolderSidebarProps) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-500 mb-4 px-2">📁 폴더</h3>
      
      <button
        onClick={() => onFolderChange('all')}
        className={`
          w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-2
          transition-all duration-200
          ${activeFolder === 'all'
            ? 'bg-slate-100 shadow-sm'
            : 'hover:bg-slate-50'
          }
        `}
      >
        <span className="text-lg">📋</span>
        <span className="flex-1 text-left text-sm font-medium text-slate-700">전체</span>
        <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">
          {folderCounts['all']}
        </span>
      </button>

      <div className="space-y-1">
        {FOLDERS.map(folder => (
          <button
            key={folder.id}
            onClick={() => onFolderChange(folder.id)}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
              transition-all duration-200 group
              ${activeFolder === folder.id
                ? 'shadow-sm'
                : 'hover:shadow-sm'
              }
            `}
            style={{
              backgroundColor: activeFolder === folder.id ? folder.color + '30' : 'transparent',
            }}
          >
            <span 
              className="w-8 h-8 rounded-lg flex items-center justify-center text-lg transition-transform duration-200 group-hover:scale-110"
              style={{ backgroundColor: folder.color + '40' }}
            >
              {folder.icon}
            </span>
            <span className="flex-1 text-left text-sm font-medium text-slate-700">{folder.name}</span>
            <span 
              className="text-xs px-2 py-0.5 rounded-full transition-all duration-200"
              style={{ 
                backgroundColor: folder.color + '40',
                color: folder.color.replace('#', '').length === 6 ? '#' + folder.color.slice(1, 4) : folder.color
              }}
            >
              {folderCounts[folder.id]}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
