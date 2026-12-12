import type { InputHTMLAttributes, TextareaHTMLAttributes, ReactNode } from 'react'
import { ChevronUp, ChevronDown, X, Plus } from 'lucide-react'

export function Field({ label, htmlFor, error, hint, children }: { label: string; htmlFor: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="text-xs font-semibold text-gray-600 dark:text-gray-400">
        {label}
      </label>
      {children}
      {error ? (
        <span className="text-[11px] text-red-600 dark:text-red-400">{error}</span>
      ) : hint ? (
        <span className="text-[11px] text-gray-400 dark:text-gray-500">{hint}</span>
      ) : null}
    </div>
  )
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  const { invalid, className = '', ...rest } = props
  return (
    <input
      {...rest}
      className={`w-full rounded-md border px-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 dark:scheme-dark ${
        invalid ? 'border-red-400 dark:border-red-500' : 'border-gray-300 dark:border-gray-700'
      } ${className}`}
    />
  )
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { className = '', ...rest } = props
  return (
    <textarea
      {...rest}
      className={`w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 resize-y dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500 ${className}`}
    />
  )
}

export function IconButton({
  onClick,
  label,
  variant = 'default',
  disabled,
}: {
  onClick: () => void
  label: string
  variant?: 'default' | 'danger'
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`w-7 h-7 flex items-center justify-center rounded-md border disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
        variant === 'danger'
          ? 'border-red-200 text-red-500 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950'
          : 'border-gray-200 text-gray-500 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800'
      }`}
    >
      {label === 'Move up' && <ChevronUp size={14} />}
      {label === 'Move down' && <ChevronDown size={14} />}
      {label === 'Delete' && <X size={14} />}
    </button>
  )
}

export function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full mt-2 flex items-center justify-center gap-1.5 rounded-md border border-dashed border-blue-300 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-950"
    >
      <Plus size={14} /> {label}
    </button>
  )
}

export function EntryCard({
  title,
  onRemove,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
  children,
}: {
  title: string
  onRemove: () => void
  onMoveUp: () => void
  onMoveDown: () => void
  canMoveUp: boolean
  canMoveDown: boolean
  children: ReactNode
}) {
  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50/60 p-3 dark:border-gray-700 dark:bg-gray-800/60">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide dark:text-gray-400">{title}</span>
        <div className="flex gap-1">
          <IconButton label="Move up" onClick={onMoveUp} disabled={!canMoveUp} />
          <IconButton label="Move down" onClick={onMoveDown} disabled={!canMoveDown} />
          <IconButton label="Delete" onClick={onRemove} variant="danger" />
        </div>
      </div>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  )
}

export function SectionShell({ title, description, children }: { title?: string; description?: string; children: ReactNode }) {
  const hasHeader = Boolean(title || description)
  return (
    <div className="flex flex-col gap-3">
      {hasHeader && (
        <div>
          {title && <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">{title}</h3>}
          {description && <p className="text-xs text-gray-500 mt-0.5 dark:text-gray-400">{description}</p>}
        </div>
      )}
      {children}
    </div>
  )
}
