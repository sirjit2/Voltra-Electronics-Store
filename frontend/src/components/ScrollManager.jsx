import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// Where each visited page was scrolled to, for going back.
const positions = new Map()
window.history.scrollRestoration = 'manual'

// A new page starts at its top (or #section) at once. Going back returns to
// where the visitor was. Links within a page scroll smoothly.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const previousPath = useRef(pathname)

  // Layout effect: runs before the browser paints, so the old scroll position never flashes.
  useLayoutEffect(() => {
    const samePage = previousPath.current === pathname
    previousPath.current = pathname
    // 'auto' follows the CSS, which is smooth unless the visitor prefers reduced motion.
    const behavior = samePage ? 'auto' : 'instant'
    const target = hash && document.getElementById(hash.slice(1))
    if (type === 'POP' && positions.has(key)) window.scrollTo({ top: positions.get(key), behavior: 'instant' })
    else if (target) target.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })

    const remember = () => positions.set(key, window.scrollY)
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [pathname, hash, key, type])

  return null
}
