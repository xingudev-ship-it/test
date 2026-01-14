import { useState, useMemo, useCallback } from 'react'
import { useTodos } from './hooks/useTodos'
import { Dashboard } from './components/Dashboard'
import { CategoryTabs } from './components/CategoryTabs'
import { FolderSidebar } from './components/FolderSidebar'
import { TodoList } from './components/TodoList'
import { TodoForm } from './components/TodoForm'
import { CategoryTab, FolderType, Todo, FOLDERS } from './types'

const App = () => {
  const {
    todos,
    loading,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
    filterByCategory,
    filterByFolder,
    todayTodos,
    overdueTodos,
    completedCount,
    sortTodos,
    totalCount,
  } = useTodos()

  const [activeCategory, setActiveCategory] = useState<CategoryTab>('today')
  const [activeFolder, setActiveFolder] = useState<FolderType | 'all'>('all')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  // 카테고리별 할일 수 계산
  const categoryCounts = useMemo(() => ({
    today: filterByCategory('today').length,
    week: filterByCategory('week').length,
    later: filterByCategory('later').length,
    all: todos.length,
  }), [filterByCategory, todos.length])

  // 폴더별 할일 수 계산
  const folderCounts = useMemo(() => {
    const counts: Record<FolderType | 'all', number> = {
      all: todos.length,
      work: 0,
      personal: 0,
      study: 0,
      health: 0,
      hobby: 0,
    }
    FOLDERS.forEach(folder => {
      counts[folder.id] = filterByFolder(folder.id).length
    })
    return counts
  }, [todos, filterByFolder])

  // 필터링된 할일 목록
  const filteredTodos = useMemo(() => {
    let result = filterByCategory(activeCategory)
    if (activeFolder !== 'all') {
      result = result.filter(todo => todo.folder === activeFolder)
    }
    return sortTodos(result)
  }, [activeCategory, activeFolder, filterByCategory, sortTodos])

  const handleAddTodo = useCallback((data: Parameters<typeof addTodo>[0]) => {
    addTodo(data)
  }, [addTodo])

  const handleUpdateTodo = useCallback((data: Parameters<typeof addTodo>[0]) => {
    if (editingTodo) {
      updateTodo(editingTodo.id, data)
      setEditingTodo(null)
    }
  }, [editingTodo, updateTodo])

  const handleEdit = useCallback((todo: Todo) => {
    setEditingTodo(todo)
    setIsFormOpen(true)
  }, [])

  const handleDelete = useCallback((id: string) => {
    if (window.confirm('이 할일을 삭제하시겠습니까?')) {
      deleteTodo(id)
    }
  }, [deleteTodo])

  const handleFormClose = useCallback(() => {
    setIsFormOpen(false)
    setEditingTodo(null)
  }, [])

  // 로딩 상태
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-500 font-medium">할일을 불러오는 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* 헤더 */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                할일 관리
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              {/* 모바일 사이드바 토글 */}
              <button
                onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                className="lg:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <svg className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              {/* 할일 추가 버튼 */}
              <button
                onClick={() => setIsFormOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="hidden sm:inline">새 할일</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* 대시보드 */}
        <Dashboard
          todayTodos={todayTodos}
          overdueTodos={overdueTodos}
          totalCount={totalCount}
          completedCount={completedCount}
          onToggleComplete={toggleComplete}
        />

        <div className="flex flex-col lg:flex-row gap-6">
          {/* 모바일 사이드바 오버레이 */}
          {isMobileSidebarOpen && (
            <div
              className="fixed inset-0 bg-black/30 z-30 lg:hidden"
              onClick={() => setIsMobileSidebarOpen(false)}
            />
          )}

          {/* 사이드바 */}
          <aside className={`
            fixed lg:static inset-y-0 left-0 z-40 w-72 lg:w-64
            transform transition-transform duration-300 ease-out
            ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            lg:flex-shrink-0
          `}>
            <div className="h-full lg:h-auto overflow-y-auto bg-white lg:bg-transparent p-4 lg:p-0">
              {/* 모바일 닫기 버튼 */}
              <div className="flex items-center justify-between mb-4 lg:hidden">
                <h2 className="text-lg font-bold text-slate-800">폴더</h2>
                <button
                  onClick={() => setIsMobileSidebarOpen(false)}
                  className="p-2 rounded-lg hover:bg-slate-100"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <FolderSidebar
                activeFolder={activeFolder}
                onFolderChange={(folder) => {
                  setActiveFolder(folder)
                  setIsMobileSidebarOpen(false)
                }}
                folderCounts={folderCounts}
              />
            </div>
          </aside>

          {/* 메인 콘텐츠 */}
          <div className="flex-1 min-w-0">
            {/* 카테고리 탭 */}
            <CategoryTabs
              activeTab={activeCategory}
              onTabChange={setActiveCategory}
              counts={categoryCounts}
            />

            {/* 현재 필터 표시 */}
            {activeFolder !== 'all' && (
              <div className="flex items-center gap-2 mb-4 animate-fade-in">
                <span className="text-sm text-slate-500">필터:</span>
                <span
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm"
                  style={{
                    backgroundColor: FOLDERS.find(f => f.id === activeFolder)?.color + '30',
                  }}
                >
                  {FOLDERS.find(f => f.id === activeFolder)?.icon}
                  {FOLDERS.find(f => f.id === activeFolder)?.name}
                  <button
                    onClick={() => setActiveFolder('all')}
                    className="ml-1 hover:text-red-500 transition-colors"
                  >
                    ×
                  </button>
                </span>
              </div>
            )}

            {/* 할일 목록 */}
            <TodoList
              todos={filteredTodos}
              onToggleComplete={toggleComplete}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </main>

      {/* 할일 추가/수정 폼 */}
      <TodoForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={editingTodo ? handleUpdateTodo : handleAddTodo}
        editingTodo={editingTodo}
      />
    </div>
  )
}

export default App
