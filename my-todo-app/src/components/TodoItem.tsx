import type { Todo } from '../types/todo'

interface Props {
  todo: Todo
  onToggle: (id: number, is_complete: boolean) => Promise<void>
  onDelete: (id: number) => Promise<void>
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg shadow-sm border border-gray-100 group">
      <input
        type="checkbox"
        checked={todo.is_complete}
        onChange={() => onToggle(todo.id, todo.is_complete)}
        className="w-4 h-4 accent-indigo-500 cursor-pointer"
      />
      <span
        className={`flex-1 text-sm ${
          todo.is_complete ? 'line-through text-gray-400' : 'text-gray-700'
        }`}
      >
        {todo.title}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 text-lg leading-none"
        aria-label="삭제"
      >
        ×
      </button>
    </li>
  )
}
