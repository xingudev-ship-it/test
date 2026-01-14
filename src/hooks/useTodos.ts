import { useState, useEffect, useMemo, useCallback } from 'react'
import { isToday, isThisWeek, parseISO, isBefore, startOfDay } from 'date-fns'
import { Todo, TodoFormData, CategoryTab, FolderType } from '../types'
import {
  subscribeTodos,
  addTodoToFirestore,
  updateTodoInFirestore,
  deleteTodoFromFirestore,
} from '../services/todoService'

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)

  // Firestore 실시간 구독
  useEffect(() => {
    // 타임아웃 설정 (5초 후에도 로딩 중이면 로딩 해제)
    const timeout = setTimeout(() => {
      if (loading) {
        console.warn('Firestore 연결 타임아웃 - 오프라인 모드로 전환')
        setLoading(false)
      }
    }, 5000)

    const unsubscribe = subscribeTodos((fetchedTodos) => {
      clearTimeout(timeout)
      setTodos(fetchedTodos)
      setLoading(false)
    })

    return () => {
      clearTimeout(timeout)
      unsubscribe()
    }
  }, [])

  const addTodo = useCallback(async (data: TodoFormData) => {
    try {
      await addTodoToFirestore(data)
    } catch (error) {
      console.error('Error adding todo:', error)
    }
  }, [])

  const updateTodo = useCallback(async (id: string, data: Partial<Todo>) => {
    try {
      await updateTodoInFirestore(id, data)
    } catch (error) {
      console.error('Error updating todo:', error)
    }
  }, [])

  const deleteTodo = useCallback(async (id: string) => {
    try {
      await deleteTodoFromFirestore(id)
    } catch (error) {
      console.error('Error deleting todo:', error)
    }
  }, [])

  const toggleComplete = useCallback(async (id: string) => {
    const todo = todos.find(t => t.id === id)
    if (todo) {
      await updateTodoInFirestore(id, { completed: !todo.completed })
    }
  }, [todos])

  const filterByCategory = useCallback((category: CategoryTab): Todo[] => {
    const today = startOfDay(new Date())
    
    return todos.filter(todo => {
      if (!todo.dueDate) return category === 'all'
      
      const dueDate = parseISO(todo.dueDate)
      
      switch (category) {
        case 'today':
          return isToday(dueDate)
        case 'week':
          return isThisWeek(dueDate, { weekStartsOn: 1 }) && !isToday(dueDate)
        case 'later':
          return !isThisWeek(dueDate, { weekStartsOn: 1 }) && !isBefore(dueDate, today)
        case 'all':
        default:
          return true
      }
    })
  }, [todos])

  const filterByFolder = useCallback((folder: FolderType | 'all'): Todo[] => {
    if (folder === 'all') return todos
    return todos.filter(todo => todo.folder === folder)
  }, [todos])

  const todayTodos = useMemo(() => 
    todos.filter(todo => todo.dueDate && isToday(parseISO(todo.dueDate))),
    [todos]
  )

  const overdueTodos = useMemo(() => {
    const today = startOfDay(new Date())
    return todos.filter(todo => {
      if (!todo.dueDate || todo.completed) return false
      return isBefore(parseISO(todo.dueDate), today)
    })
  }, [todos])

  const completedCount = useMemo(() => 
    todos.filter(todo => todo.completed).length,
    [todos]
  )

  const sortTodos = useCallback((todoList: Todo[]): Todo[] => {
    return [...todoList].sort((a, b) => {
      // 완료된 항목은 아래로
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1
      }
      // 날짜순 정렬
      if (a.dueDate && b.dueDate) {
        const dateCompare = a.dueDate.localeCompare(b.dueDate)
        if (dateCompare !== 0) return dateCompare
        // 같은 날짜면 시간순
        return a.dueTime.localeCompare(b.dueTime)
      }
      if (a.dueDate) return -1
      if (b.dueDate) return 1
      return 0
    })
  }, [])

  return {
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
    totalCount: todos.length,
  }
}
