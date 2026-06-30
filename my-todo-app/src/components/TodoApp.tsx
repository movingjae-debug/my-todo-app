import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Todo } from '../types/todo'
import TodoInput from './TodoInput'
import TodoItem from './TodoItem'

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchTodos()
  }, [])

  async function fetchTodos() {
    setLoading(true)
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) {
      setError(error.message)
    } else {
      setTodos(data ?? [])
    }
    setLoading(false)
  }

  async function addTodo(title: string) {
    const { data, error } = await supabase
      .from('todos')
      .insert({ title, is_complete: false })
      .select()
      .single()
    if (error) {
      setError(error.message)
    } else if (data) {
      setTodos((prev) => [data, ...prev])
    }
  }

  async function toggleTodo(id: number, is_complete: boolean) {
    const { error } = await supabase
      .from('todos')
      .update({ is_complete: !is_complete })
      .eq('id', id)
    if (error) {
      setError(error.message)
    } else {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, is_complete: !is_complete } : t))
      )
    }
  }

  async function deleteTodo(id: number) {
    const { error } = await supabase.from('todos').delete().eq('id', id)
    if (error) {
      setError(error.message)
    } else {
      setTodos((prev) => prev.filter((t) => t.id !== id))
    }
  }

  const remaining = todos.filter((t) => !t.is_complete).length

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">할 일 목록</h1>
        <p className="text-sm text-gray-400 text-center mb-8">
          {todos.length > 0 ? `${remaining}개 남음 / 전체 ${todos.length}개` : '할 일을 추가해보세요'}
        </p>

        <TodoInput onAdd={addTodo} />

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        {loading ? (
          <p className="text-center text-gray-400 text-sm">불러오는 중...</p>
        ) : todos.length === 0 ? (
          <p className="text-center text-gray-300 text-sm mt-10">할 일이 없습니다</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
