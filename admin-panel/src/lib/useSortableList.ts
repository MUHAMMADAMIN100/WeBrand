import { useState, type Dispatch, type SetStateAction } from 'react'
import { arrayMove } from '@dnd-kit/sortable'
import type { DragEndEvent } from '@dnd-kit/core'

type Id = string | number

/**
 * Puts `reordered` (the visible rows in their new order) back into `all`: the
 * visible rows take each other's places and every other row keeps its own. So
 * with «SMM» selected, dragging an SMM project reorders the SMM projects among
 * themselves while «Разработка» projects stay exactly where they were in the
 * full list. `visible` must be a subsequence of `all` (a filter of it).
 */
export function reorderWithin<T, K extends Id>(all: T[], visible: T[], reordered: T[], getId: (item: T) => K): T[] {
  const shown = new Set(visible.map(getId))
  let next = 0
  return all.map((item) => (shown.has(getId(item)) ? reordered[next++] : item))
}

/**
 * Shared reordering for the admin's drag-and-drop lists (projects, vacancies,
 * reels, partners): the «Сортировка» mode and the optimistic sort_order saving,
 * so every list behaves the same.
 *
 * Reordering always acts on `visible`, the rows the filters leave on screen.
 * Filters stay as they are in both modes:
 * - `sortMode` OFF: the filtered list in pages of 12; rows drag within the page.
 * - `sortMode` ON:  the whole filtered list on one screen, drag across all of
 *                   it, plus «В начало / В конец» (first / last among the
 *                   visible rows).
 *
 * The full list is renumbered 0…n-1, only rows whose sort_order changed are
 * PATCHed, and an error rolls everything back.
 */
export function useSortableList<T extends { sort_order: number }, K extends Id = Id>({
  items,
  visible,
  setItems,
  getId,
  patch,
  toast,
}: {
  items: T[]
  /** The rows the current filters show, in list order (a filter of `items`). */
  visible: T[]
  setItems: Dispatch<SetStateAction<T[]>>
  getId: (item: T) => K
  patch: (id: K, data: { sort_order: number }) => Promise<unknown>
  toast: { success: (m: string) => void; error: (m: string) => void }
}) {
  const [sortMode, setSortMode] = useState(false)
  const toggleSort = () => setSortMode((on) => !on)

  const persist = async (reordered: T[]) => {
    const oldList = items
    const renum = reordered.map((it, i) => ({ ...it, sort_order: i }))
    setItems(renum)
    const changed = renum.filter(
      (it) => oldList.find((o) => getId(o) === getId(it))?.sort_order !== it.sort_order,
    )
    if (changed.length === 0) return
    try {
      await Promise.all(changed.map((it) => patch(getId(it), { sort_order: it.sort_order })))
      toast.success('Порядок обновлён')
    } catch (err) {
      setItems(oldList) // rollback
      toast.error(err instanceof Error ? err.message : 'Не удалось сохранить порядок')
    }
  }

  /** Moves a visible row from one visible position to another. */
  const move = (from: number, to: number) => {
    if (from < 0 || to < 0 || from === to) return
    void persist(reorderWithin(items, visible, arrayMove(visible, from, to), getId))
  }

  const indexOf = (id: K) => visible.findIndex((i) => getId(i) === id)

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    move(indexOf(active.id as K), indexOf(over.id as K))
  }

  const moveToStart = (item: T) => move(indexOf(getId(item)), 0)
  const moveToEnd = (item: T) => move(indexOf(getId(item)), visible.length - 1)

  return { sortMode, toggleSort, onDragEnd, moveToStart, moveToEnd }
}
