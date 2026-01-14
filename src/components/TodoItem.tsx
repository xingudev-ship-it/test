import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { ko } from 'date-fns/locale'
import { Todo, getFolderById } from '../types'

type TodoItemProps = {
  todo: Todo
  onToggleComplete: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
}

export const TodoItem = ({ todo, onToggleComplete, onEdit, onDelete }: TodoItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const folder = getFolderById(todo.folder)
  
  const formattedDate = todo.dueDate 
    ? format(parseISO(todo.dueDate), 'M월 d일 (E)', { locale: ko })
    : '기한 없음'

  return (
    <div
      className={`
        bg-white rounded-2xl shadow-sm overflow-hidden
        transition-all duration-300 ease-out
        hover:shadow-md
        ${todo.completed ? 'opacity-60' : ''}
      `}
      style={{ borderLeft: `4px solid ${folder.color}` }}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* 체크박스 */}
          <button
            onClick={() => onToggleComplete(todo.id)}
            className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{ 
              borderColor: folder.color,
              backgroundColor: todo.completed ? folder.color : 'transparent'
            }}
          >
            {todo.completed && (
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>

          {/* 내용 */}
          <div className="flex-1 min-w-0" onClick={() => setIsExpanded(!isExpanded)}>
            <h4 className={`font-medium text-slate-800 ${todo.completed ? 'line-through text-slate-400' : ''}`}>
              {todo.title}
            </h4>
            <div className="flex flex-wrap items-center gap-2 mt-1.5">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                📅 {formattedDate}
              </span>
              {todo.dueTime && (
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  🕐 {todo.dueTime}
                </span>
              )}
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ backgroundColor: folder.color + '30', color: '#555' }}
              >
                {folder.icon} {folder.name}
              </span>
            </div>
          </div>

          {/* 액션 버튼 */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(todo)}
              className="p-2 rounded-lg text-slate-400 hover:text-blue-500 hover:bg-blue-50 transition-all duration-200"
              title="수정"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
              title="삭제"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* 메모 확장 영역 */}
        {isExpanded && todo.memo && (
          <div className="mt-3 ml-9 p-3 bg-slate-50 rounded-lg animate-slide-up">
            <p className="text-sm text-slate-600 whitespace-pre-wrap">{todo.memo}</p>
          </div>
        )}
      </div>
    </div>
  )
}
