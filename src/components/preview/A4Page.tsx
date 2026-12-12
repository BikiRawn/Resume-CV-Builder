import type { ReactNode } from 'react'
import { PAGE_H_MM, PAGE_W_MM } from './constants'

export function A4Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`a4-page bg-white overflow-hidden ${className}`}
      style={{ width: `${PAGE_W_MM}mm`, height: `${PAGE_H_MM}mm` }}
    >
      {children}
    </div>
  )
}
