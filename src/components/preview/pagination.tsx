import { useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export interface FlowBlock {
  key: string
  node: ReactNode
  /** Space reserved after this block, in px, before the next one. Lets a
   * block use a tight gap (e.g. between items in the same list) instead of
   * the default section gap - the renderer must apply the same value as
   * marginBottom so the measured height matches what's actually painted. */
  gapAfter?: number
}

/**
 * Renders `blocks` off-screen at `widthPx` and reports each block's real
 * rendered height in px. Used to decide how content is distributed across
 * A4 pages without guessing heights.
 */
export function useMeasuredHeights(blocks: FlowBlock[], widthPx: number, deps: unknown[] = []) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [heights, setHeights] = useState<number[]>([])

  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return
    const kids = Array.from(el.children) as HTMLElement[]
    setHeights(kids.map((k) => k.getBoundingClientRect().height))
    // deps intentionally drive re-measurement when content/layout changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blocks.length, widthPx, ...deps])

  const measurer = (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: -99999,
        width: widthPx,
        visibility: 'hidden',
        pointerEvents: 'none',
        zIndex: -1,
      }}
    >
      {blocks.map((b) => (
        <div key={b.key}>{b.node}</div>
      ))}
    </div>
  ) 

  return { heights, measurer, ready: heights.length === blocks.length && blocks.length > 0 }
}

/**
 * Greedily packs blocks (in order, never reordered or split) into pages so
 * each page's total height stays within its budget. `getBudget(pageIndex)`
 * lets the first page have a different budget than continuation pages.
 */
export function packIntoPages(heights: number[], getBudget: (pageIndex: number) => number): number[][] {
  if (heights.length === 0) return [[]]
  const pages: number[][] = [[]]
  let used = 0
  heights.forEach((h, i) => {
    const pageIdx = pages.length - 1
    const budget = getBudget(pageIdx)
    const isEmpty = pages[pageIdx].length === 0
    if (!isEmpty && used + h > budget) {
      pages.push([])
      used = 0
    }
    pages[pages.length - 1].push(i)
    used += h
  })
  return pages
}
