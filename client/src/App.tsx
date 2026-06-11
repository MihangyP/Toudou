import './App.css'
import { useState, useEffect } from "react"
import type { Todo } from "@/types/todo"
import {fetchTodos, createTodo, toggleTodo, deleteTodo} from "@/api/todos"
import TodoList from "@/components/TodoList.tsx"
import TodoInput from "@/components/TodoInput.tsx"
import TodoFilters, {type FilterType} from "@/components/TodoFilters.tsx"

function App() {
	const [todos, setTodos] = useState<Todo[]>([])
	const [filter, setFilter] = useState<FilterType>('all')
	const [loading, setLoading] = useState<boolean>(true)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		fetchTodos()
		.then(data => setTodos(data))
		.catch(() => setError('Could not load todos. Is the server running?'))
		.finally(() => setLoading(false))
	}, [])

	const filteredTodos: Todo[] = todos.filter(todo => {
		if (filter === 'active') return !todo.completed
		if (filter === 'completed') return todo.completed
		return true
	})

	const counts = {
		all: todos.length,
		active: todos.filter(todo => !todo.completed).length,
		completed: todos.filter(todo => todo.completed).length,
	}

	async function handleToggle(id: number): Promise<void> {
		try {
			const updated = await toggleTodo(id)
			setTodos(todos.map(todo => todo.id === id ? updated : todo))
		} catch {
			setError("Failed to update todo")
		}
	}

	async function handleDelete(id: number): Promise<void> {
		try {
			await deleteTodo(id)
			setTodo(todos.filter(todo => todo.id !== id))
		} catch {
			setError("Failed to delete todo")
		}
	}

	async function handleAdd(text: string): Promise<void> {
		try {
			const newTodo = await createTod(text)
			setTodos([...todos, newTodo])
		} catch {
			setError("Failed to add todo")
		}
	}

	if (loading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">	
				<p className="text-gray-400">Loading...</p>
			</div>
		)
	}

	if (error) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<p className="text-red-400">{error}</p>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-gray-50 py-12">
			<div className="max-w-md mx-auto px-4">
				<h1 className="text-2xl text-center font-bold text-gray-900 mb-6">
					My todos
				</h1>
				<TodoInput onAdd={handleAdd}/>
				<TodoFilters
					filter={filter}
					onFilterChange={setFilter}
					counts={counts}
				/>
				<TodoList
					todos={filteredTodos}
					onToggle={handleToggle}
					onDelete={handleDelete}
				/>
			</div>
		</div>
	)
}

export default App
