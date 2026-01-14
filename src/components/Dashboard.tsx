import { useMemo } from 'react'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { Todo, getFolderById } from '../types'

type DashboardProps = {
  todayTodos: Todo[]
  overdueTodos: Todo[]
  totalCount: number
  completedCount: number
  onToggleComplete: (id: string) => void
}

export const Dashboard = ({
  todayTodos,
  overdueTodos,
  totalCount,
  completedCount,
  onToggleComplete,
}: DashboardProps) => {
  const todayDate = useMemo(() => format(new Date(), 'yyyy년 M월 d일 EEEE', { locale: ko }), [])
  
  const incompleteTodayTodos = useMemo(() => 
    todayTodos.filter(todo => !todo.completed).slice(0, 5),
    [todayTodos]
  )

  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 mb-6 shadow-sm animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-1">오늘의 일정</h2>
          <p className="text-slate-500">{todayDate}</p>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-white rounded-xl px-5 py-3 shadow-sm">
            <p className="text-xs text-slate-400 mb-1">완료율</p>
            <p className="text-2xl font-bold text-blue-500">{completionRate}%</p>
          </div>
          <div className="bg-white rounded-xl px-5 py-3 shadow-sm">
            <p className="text-xs text-slate-400 mb-1">오늘 할일</p>
            <p className="text-2xl font-bold text-emerald-500">{todayTodos.length}개</p>
          </div>
        </div>
      </div>

      {overdueTodos.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 animate-slide-up">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-red-500 text-lg">⚠️</span>
            <h3 className="font-semibold text-red-700">기한 초과된 할일</h3>
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{overdueTodos.length}</span>
          </div>
          <ul className="space-y-1">
            {overdueTodos.slice(0, 3).map(todo => (
              <li key={todo.id} className="text-sm text-red-600 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                {todo.title}
              </li>
            ))}
            {overdueTodos.length > 3 && (
              <li className="text-xs text-red-400">외 {overdueTodos.length - 3}개...</li>
            )}
          </ul>
        </div>
      )}

      {incompleteTodayTodos.length > 0 ? (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-slate-600 mb-3">📋 오늘 해야할 일</h3>
          {incompleteTodayTodos.map((todo, index) => {
            const folder = getFolderById(todo.folder)
            return (
              <div
                key={todo.id}
                className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => onToggleComplete(todo.id)}
              >
                <div
                  className="w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                  style={{ borderColor: folder.color, backgroundColor: todo.completed ? folder.color : 'transparent' }}
                >
                  {todo.completed && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${todo.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                    {todo.title}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">{todo.dueTime}</span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: folder.color + '40', color: folder.color }}
                  >
                    {folder.icon} {folder.name}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-4xl mb-2">🎉</p>
          <p className="text-slate-500">오늘 할일을 모두 완료했거나 일정이 없어요!</p>
        </div>
      )}
    </div>
  )
}
