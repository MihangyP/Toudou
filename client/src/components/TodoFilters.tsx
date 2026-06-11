import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export type FilterType = 'all' | 'active' | 'completed'

interface TodoFiltersProps {
	filter: FilterType
	onFilterChange: (filter: FilterType) => void
	counts: {
		all: number
		active: number
		completed: number
	}
}

function TodoFilters({ filter, onFilterChange, counts }: TodoFiltersProps) {
	return (
		<Tabs value={filter} onValueChange={v => onFilterChange(v as FilterType)}>
			<TabsList className="w-full mb-4">
				<TabsTrigger value="all" className="flex-1">
					All {counts.all}
				</TabsTrigger>
				<TabsTrigger value="active" className="flex-1">
					Active {counts.active}
				</TabsTrigger>
				<TabsTrigger value="completed" className="flex-1">
					Completed {counts.completed}
				</TabsTrigger>
			</TabsList>
		</Tabs>
	)
}

export default TodoFilters
