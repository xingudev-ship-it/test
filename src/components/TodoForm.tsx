import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { Todo, TodoFormData, FOLDERS, FolderType } from '../types'

type TodoFormProps = {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: TodoFormData) => void
  editingTodo?: Todo | null
}

export const TodoForm = ({ isOpen, onClose, onSubmit, editingTodo }: TodoFormProps) => {
  const [title, setTitle] = useState('')
  const [memo, setMemo] = useState('')
  const [dueDate, setDueDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [dueTime, setDueTime] = useState('09:00')
  const [folder, setFolder] = useState<FolderType>('personal')

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title)
      setMemo(editingTodo.memo)
      setDueDate(editingTodo.dueDate)
      setDueTime(editingTodo.dueTime)
      setFolder(editingTodo.folder)
    } else {
      resetForm()
    }
  }, [editingTodo, isOpen])

  const resetForm = () => {
    setTitle('')
    setMemo('')
    setDueDate(format(new Date(), 'yyyy-MM-dd'))
    setDueTime('09:00')
    setFolder('personal')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    onSubmit({
      title: title.trim(),
      memo: memo.trim(),
      dueDate,
      dueTime,
      folder,
    })

    resetForm()
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 오버레이 */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      {/* 모달 */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg animate-slide-up overflow-hidden">
        {/* 헤더 */}
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 px-6 py-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">
              {editingTodo ? '할일 수정' : '새 할일 추가'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/50 transition-colors"
            >
              <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* 폼 */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* 제목 */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              제목 <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="할일을 입력하세요"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all duration-200"
              autoFocus
            />
          </div>

          {/* 메모 */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              메모
            </label>
            <textarea
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="추가 메모를 입력하세요 (선택)"
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all duration-200 resize-none"
            />
          </div>

          {/* 날짜 & 시간 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">
                📅 날짜
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">
                🕐 시간
              </label>
              <input
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all duration-200"
              />
            </div>
          </div>

          {/* 폴더 선택 */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              📁 폴더
            </label>
            <div className="flex flex-wrap gap-2">
              {FOLDERS.map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFolder(f.id)}
                  className={`
                    px-4 py-2 rounded-xl text-sm font-medium
                    transition-all duration-200
                    ${folder === f.id 
                      ? 'ring-2 ring-offset-2 scale-105' 
                      : 'hover:scale-105'
                    }
                  `}
                  style={{ 
                    backgroundColor: f.color + '40',
                    '--tw-ring-color': f.color,
                  } as React.CSSProperties}
                >
                  {f.icon} {f.name}
                </button>
              ))}
            </div>
          </div>

          {/* 버튼 */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-all duration-200"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {editingTodo ? '수정하기' : '추가하기'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
