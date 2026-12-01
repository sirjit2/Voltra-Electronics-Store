import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router'

// A new page starts at its top (or #section) at once. Links within a page scroll smoothly.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const previousPath = useRef(pathname)

  // Layout effect: runs before the browser paints, so the old scroll position never flashes.
  useLayoutEffect(() => {
    const samePage = previousPath.current === pathname
    previousPath.current = pathname
    // 'auto' follows the CSS, which is smooth unless the visitor prefers reduced motion.
    const behavior = samePage ? 'auto' : 'instant'
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })
  }, [pathname, hash, key])

  return null
}
