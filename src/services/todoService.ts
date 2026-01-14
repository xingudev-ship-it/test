import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import { Todo, TodoFormData } from '../types'

const COLLECTION_NAME = 'todos'
const todosCollection = collection(db, COLLECTION_NAME)

// Firestore 문서를 Todo 객체로 변환
const docToTodo = (doc: { id: string; data: () => Record<string, unknown> }): Todo => {
  const data = doc.data()
  return {
    id: doc.id,
    title: data.title as string,
    memo: data.memo as string,
    dueDate: data.dueDate as string,
    dueTime: data.dueTime as string,
    folder: data.folder as Todo['folder'],
    completed: data.completed as boolean,
    createdAt: data.createdAt instanceof Timestamp 
      ? data.createdAt.toDate().toISOString() 
      : data.createdAt as string,
  }
}

// 할일 추가
export const addTodoToFirestore = async (data: TodoFormData): Promise<string> => {
  const docRef = await addDoc(todosCollection, {
    ...data,
    completed: false,
    createdAt: Timestamp.now(),
  })
  return docRef.id
}

// 할일 수정
export const updateTodoInFirestore = async (id: string, data: Partial<Todo>): Promise<void> => {
  const todoDoc = doc(db, COLLECTION_NAME, id)
  await updateDoc(todoDoc, data)
}

// 할일 삭제
export const deleteTodoFromFirestore = async (id: string): Promise<void> => {
  const todoDoc = doc(db, COLLECTION_NAME, id)
  await deleteDoc(todoDoc)
}

// 실시간 할일 목록 구독
export const subscribeTodos = (callback: (todos: Todo[]) => void): (() => void) => {
  const q = query(todosCollection, orderBy('createdAt', 'desc'))
  
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const todos: Todo[] = snapshot.docs.map(docToTodo)
    callback(todos)
  }, (error) => {
    console.error('Error fetching todos:', error)
  })

  return unsubscribe
}
