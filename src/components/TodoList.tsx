import { Todo } from '../types'
import { TodoItem } from './TodoItem'

type TodoListProps = {
  todos: Todo[]
  onToggleComplete: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
}

export const TodoList = ({ todos, onToggleComplete, onEdit, onDelete }: TodoListProps) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-lg font-medium text-slate-600 mb-2">할일이 없습니다</h3>
        <p className="text-sm text-slate-400">새로운 할일을 추가해보세요!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {todos.map((todo, index) => (
        <div
          key={todo.id}
          className="group animate-slide-up"
          style={{ animationDelay: `${index * 30}ms` }}
        >
          <TodoItem
            todo={todo}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  )
}
