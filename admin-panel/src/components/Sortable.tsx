import { ArrowUpDown, Check, ChevronsDown, ChevronsUp } from 'lucide-react'
import type { DraggableAttributes } from '@dnd-kit/core'
import { Button } from './ui/Button'

/** dnd-kit's row attributes without `role="button"`: a table row that holds
 *  buttons and a switch must not itself be a button (nested interactive). The
 *  keyboard drag still works — it listens on the focusable row, not the role. */
export function rowAttributes({ role: _role, ...rest }: DraggableAttributes) {
  return rest
}

/**
 * The «Сортировка» toggle shown above a reorderable list. OFF = the filtered
 * list in pages, rows drag within the page; ON = the whole filtered list on one
 * screen, drag across all of it plus «В начало / В конец». Filters stay on in
 * both. `filtered` says whether a filter or search narrows the list: then a
 * reorder only moves the visible rows among themselves, and the hint says so.
 */
export function SortModeBar({
  active,
  filtered,
  onToggle,
}: {
  active: boolean
  filtered: boolean
  onToggle: () => void
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <Button
        variant={active ? 'primary' : 'secondary'}
        size="sm"
        icon={active ? <Check className="h-4 w-4" /> : <ArrowUpDown className="h-4 w-4" />}
        onClick={onToggle}
        aria-pressed={active}
      >
        {active ? 'Готово' : 'Сортировка'}
      </Button>
      {active ? (
        <span className="inline-flex items-center rounded-2xl bg-lime-soft px-3 py-1.5 text-xs font-medium text-ink-950 dark:bg-lime/15 dark:text-lime">
          {filtered
            ? 'Порядок меняется только среди показанных строк, остальные остаются на своих местах. «В начало / В конец» — тоже среди показанных.'
            : 'Перетаскивайте строки по всему списку или жмите «В начало / В конец».'}
        </span>
      ) : (
        <span className="text-xs text-ink-600 dark:text-ink-400">
          {filtered
            ? 'С фильтром строки меняются местами только между собой. «Сортировка» — весь отфильтрованный список без страниц.'
            : 'Включите, чтобы переносить строки через границы страниц и жать «В начало / В конец».'}
        </span>
      )}
    </div>
  )
}

/** In-row quick reorder actions (sort mode): move this row to the very top /
 * bottom of the whole list — a fast path without long dragging. */
export function RowMoveButtons({ onStart, onEnd }: { onStart: () => void; onEnd: () => void }) {
  const cls =
    'grid h-9 w-9 cursor-pointer place-items-center rounded-full text-ink-500 transition-colors hover:bg-ink-950 hover:text-white dark:text-ink-400 dark:hover:bg-white dark:hover:text-ink-950'
  return (
    // stopPropagation so a tap on a button never starts a row drag.
    <div className="flex items-center justify-end gap-1" onPointerDown={(e) => e.stopPropagation()}>
      <button onClick={onStart} className={cls} aria-label="В начало" title="В начало">
        <ChevronsUp className="h-4 w-4" />
      </button>
      <button onClick={onEnd} className={cls} aria-label="В конец" title="В конец">
        <ChevronsDown className="h-4 w-4" />
      </button>
    </div>
  )
}
