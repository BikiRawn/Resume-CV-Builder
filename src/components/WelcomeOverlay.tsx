import { useState } from 'react'
import { FileText, Lock } from 'lucide-react'

const STORAGE_KEY = 'cvr-welcome-dismissed'
const PASSWORD = 'done'

export function WelcomeOverlay() {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) !== '1'
    } catch {
      return true
    }
  })
  const [closing, setClosing] = useState(false)
  const [asking, setAsking] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  if (!visible) return null

  const dismiss = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // ignore (e.g. storage disabled)
    }
    setClosing(true)
    setTimeout(() => setVisible(false), 300)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password.trim() === PASSWORD) {
      dismiss()
    } else {
      setError(true)
    }
  }

  return (
    <div
      className={`print:hidden fixed inset-0 z-50 flex items-center justify-center bg-[#0d1b4b] transition-opacity duration-300 ${
        closing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center">
          <FileText size={32} className="text-[#0d1b4b]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">CV &amp; Resume Maker</h1>
          <p className="mt-2 text-sm text-blue-200">Build a polished CV or resume in minutes.</p>
        </div>

        <button
          type="button"
          onClick={() => setAsking(true)}
          autoFocus
          className="px-6 py-3 text-sm font-semibold rounded-lg bg-white text-[#0d1b4b] hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition"
        >
          Make CV &amp; Resume
        </button>
      </div>

      {asking && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cvr-password-title"
          onClick={() => setAsking(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl flex flex-col gap-4 text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#eef1fb] flex items-center justify-center shrink-0">
                <Lock size={16} className="text-[#0d1b4b]" />
              </div>
              <h2 id="cvr-password-title" className="text-base font-bold text-[#0d1b4b]">
                {/* Please enter the password */} Password Keliye Chiku ke Vai ko 500/- pay karo, aur password lelo 
              </h2>
            </div>
            <input
              id="cvr-password"
              type="password"
              value={password}
              autoFocus
              onChange={(e) => {
                setPassword(e.target.value)
                setError(false)
              }}
              placeholder="Password"
              className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-white text-[#0d1b4b] placeholder-gray-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1a56c4] ${
                error ? 'border-red-400 ring-2 ring-red-200' : 'border-gray-300'
              }`}
            />
            {error && <p className="-mt-1.5 text-xs text-red-600">Incorrect password. Try again.</p>}
            <button
              type="submit"
              className="cursor-pointer w-full px-6 py-3 text-sm font-semibold rounded-lg bg-[#1a56c4] text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a56c4] transition"
            >
              Unlock
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
