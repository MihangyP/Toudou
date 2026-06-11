import type { Todo } from "@/types/todo"

const BASE_URL = "http://localhost:3000/api"

export async function fetchTodos(): Promise<Todo[]> {
	const res = await fetch(`${BASE_URL}/todos`)
	if (!res.ok) throw new Error("Failed to fetch todos")
	return res.json()
}

export async function createTodo(text: string): Promise<Todo> {
	const res = await fetch(`${BASE_URL}/todos`, {
		method: "POST",
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ text }),
	})
	if (!res.ok) throw new Error("Failed to create todo")
	return res.json()
} 

export async function toggleTodo(id: number): Promise<Todo> {
	const res = await fetch(`${BASE_URL}/todos/${id}`, {
		method: "PATCH",
	})
	if (!res.ok) throw new Error('Failed to	toggle todo')
	return res.json()
}

export async function deleteTodo(id: number): Promise<Todo> {
	const res = await fetch(`${BASE_URL}/todos/${id}`, {
		method: "DELETE",
	})
	if (!res.ok) throw new Error('Failed to delete todo')
	return res.json()
}
