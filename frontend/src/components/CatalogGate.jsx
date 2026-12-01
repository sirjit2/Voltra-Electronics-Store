import { useEffect, useState } from 'react'
import { loadCatalog } from '../catalog'

// Shows the site once the products have arrived from the backend.
export default function CatalogGate({ children }) {
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    loadCatalog()
      .then(() => active && setStatus('ready'))
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [attempt])

  if (status === 'ready') return children

  return (
    <div role="status" className="grid min-h-screen place-content-center justify-items-center gap-5 p-6 text-center">
      {status === 'loading' ? (
        <p className="text-white/60">Loading products…</p>
      ) : (
        <>
          <h1 className="text-2xl font-semibold">We couldn’t load the products</h1>
          <p className="text-white/60">Please check your connection and try again.</p>
          <button
            onClick={() => {
              setStatus('loading')
              setAttempt(attempt + 1)
            }}
            className="rounded-full bg-white px-6 py-3 text-sm font-bold text-ink hover:bg-neutral-200"
          >
            Try again
          </button>
        </>
      )}
    </div>
  )
}
