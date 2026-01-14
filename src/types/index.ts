export type FolderType = 'work' | 'personal' | 'study' | 'health' | 'hobby'

export type CategoryTab = 'today' | 'week' | 'later' | 'all'

export type Folder = {
  id: FolderType
  name: string
  color: string
  icon: string
}

export type Todo = {
  id: string
  title: string
  memo: string
  dueDate: string // ISO 날짜 문자열
  dueTime: string // HH:mm 형식
  folder: FolderType
  completed: boolean
  createdAt: string
}

export type TodoFormData = Omit<Todo, 'id' | 'createdAt' | 'completed'>

export const FOLDERS: Folder[] = [
  { id: 'work', name: '업무', color: '#FFB5BA', icon: '💼' },
  { id: 'personal', name: '개인', color: '#B5D8FF', icon: '🏠' },
  { id: 'study', name: '공부', color: '#C5F0C5', icon: '📚' },
  { id: 'health', name: '건강', color: '#FFE4B5', icon: '💪' },
  { id: 'hobby', name: '취미', color: '#E5C5FF', icon: '🎨' },
]

export const CATEGORY_TABS: { id: CategoryTab; label: string }[] = [
  { id: 'today', label: '오늘' },
  { id: 'week', label: '이번주' },
  { id: 'later', label: '나중에' },
  { id: 'all', label: '전체' },
]

export const getFolderById = (id: FolderType): Folder => {
  return FOLDERS.find(f => f.id === id) || FOLDERS[0]
}
