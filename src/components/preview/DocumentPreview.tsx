import type { ReactNode } from 'react'
import { PAGE_H_MM, PAGE_W_MM } from './constants'

export function DocumentPreview({ pages, zoom }: { pages: ReactNode[]; zoom: number }) {
  return (
    <div className="flex-1 overflow-auto bg-[#dbe2ee]">
      <div className="flex flex-col items-center gap-10 py-10 print:hidden">
        {pages.map((p, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div
              className="relative"
              style={{ width: `${PAGE_W_MM * zoom}mm`, height: `${PAGE_H_MM * zoom}mm` }}
            >
              <div
                className="absolute top-0 left-0 shadow-[0_8px_30px_rgba(15,31,61,0.25)] ring-1 ring-black/5"
                style={{
                  width: `${PAGE_W_MM}mm`,
                  height: `${PAGE_H_MM}mm`,
                  transform: `scale(${zoom})`,
                  transformOrigin: 'top left',
                }}
              >
                {p}
              </div>
            </div>
            <span className="text-xs font-medium text-[#5b6b85]">
              Page {i + 1} of {pages.length}
            </span>
          </div>
        ))}
      </div>

      {/* Print-only: real, unscaled A4 pages */}
      <div className="hidden print:block">
        {pages.map((p, i) => (
          <div key={i} className="print-page" style={{ width: `${PAGE_W_MM}mm`, height: `${PAGE_H_MM}mm` }}>
            {p}
          </div>
        ))}
      </div>
    </div>
  )
}
