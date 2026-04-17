import * as ToggleGroup from '@radix-ui/react-toggle-group'
import { cn } from '@/lib/utils'

interface Props {
  tags: string[]
  selected: string[]
  onChange: (tags: string[]) => void
}

export function FilterChips({ tags, selected, onChange }: Props) {
  const all = ['전체', ...tags]

  const handleChange = (values: string[]) => {
    if (values.includes('전체') || values.length === 0) {
      onChange([])
    } else {
      onChange(values)
    }
  }

  const displayValues = selected.length === 0 ? ['전체'] : selected

  return (
    <ToggleGroup.Root
      type="multiple"
      value={displayValues}
      onValueChange={handleChange}
      className="flex flex-wrap gap-2 justify-center max-w-2xl"
    >
      {all.map(tag => (
        <ToggleGroup.Item
          key={tag}
          value={tag}
          className={cn(
            'px-4 py-1.5 rounded-full border-2 text-sm transition-all cursor-pointer select-none',
            'border-white/20 bg-white/7 text-slate-200 hover:border-white/50',
            'data-[state=on]:bg-accent data-[state=on]:border-accent data-[state=on]:text-white data-[state=on]:font-bold',
          )}
          style={{ '--accent': '#e94560' } as React.CSSProperties}
        >
          {tag}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  )
}
