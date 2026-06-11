import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface TodoInputProps {
	onAdd: (text: string) => void
}

function TodoInput({ onAdd }: TodoInputProps) {
	const [text, setText] = useState<string>('')

	function handleAdd(): void {
		if (text.trim() === '') return
		onAdd(text.trim())
		setText('')
	}

	function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
		if (e.key === 'Enter') handleAdd()
	}

	return (
		<div className="flex gap-2 mb-6">
			<Input
				value={text}
				onChange={e => setText(e.target.value)}
				onKeyDown={handleKeyDown}
				placeholder="Add a new todo ..."
				className="flex-1"
			/>
			<Button
				onClick={handleAdd}
			>
				Add
			</Button>
		</div>
	)
}

export default TodoInput
