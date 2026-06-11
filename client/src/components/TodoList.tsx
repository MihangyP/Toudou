import type {Todo} from "@/types/todo"
import TodoItem from "@/components/TodoItem"

interface TodoListProps {
	todos: Todo[]
	onToggle: (id: number) => void
	onDelete: (id: number) => void
}

function TodoList({ todos, onToggle, onDelete }: TodoListProps)  {
	if (todos.length === 0) {
		return (
			<p className="text-center text-gray-400 py-8">
				No todos here!
			</p>
		)
	}

	return (
		<div className="flex flex-col gap-2">
		{
			todos.map(todo => (
				<TodoItem
					key={todo.id}
					todo={todo}
					onToggle={onToggle}
					onDelete={onDelete}
				/>
			))
		}
		</div>
	)
}

export default TodoList
