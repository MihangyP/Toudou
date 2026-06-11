import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import type { Todo } from "@/types/todo"

interface TodoItemProps {
	todo: Todo
	onToggle: (id: number) => void
	onDelete: (id: number) => void
}

function TodoItem({todo, onToggle, onDelete}: TodoItemProps) {
	return (
		<div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
			<Checkbox
				checked={todo.completed}
				onCheckedChange={() => onToggle(todo.id)}
			/>
			<span className={`flex-1 text-gray-800 ${todo.completed ? 'line-through text-gray-400' : ''}`}>
				{todo.text}
			</span>
			<Button
				variant="ghost"
				size="icon"
				onClick={() => onDelete(todo.id)}
				className="text-gray-400 hover:text-red-500"
			>
				X
			</Button>
		</div>
	)
}

export default TodoItem
