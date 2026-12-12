import { useResumeStore } from '../../store/useResumeStore'

export function ZoomControls() {
  const zoom = useResumeStore((s) => s.zoom)
  const setZoom = useResumeStore((s) => s.setZoom)

  return (
    <div className="flex items-center gap-1 bg-white rounded-lg border border-gray-200 shadow-sm px-1 py-1">
      <button
        type="button"
        aria-label="Zoom out"
        onClick={() => setZoom(zoom - 0.1)}
        className="w-7 h-7 flex items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
      >
        −
      </button>
      <span className="w-12 text-center text-xs font-semibold text-gray-700 tabular-nums">
        {Math.round(zoom * 100)}%
      </span>
      <button
        type="button"
        aria-label="Zoom in"
        onClick={() => setZoom(zoom + 0.1)}
        className="w-7 h-7 flex items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
      >
        +
      </button>
      <div className="w-px h-5 bg-gray-200 mx-1" />
      <button
        type="button"
        onClick={() => setZoom(0.85)}
        className="px-2 h-7 flex items-center justify-center rounded-md text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
      >
        Fit
      </button>
    </div>
  )
}
