import { useEffect } from 'react'
import { useLocation } from 'react-router'

// On navigation, jump to the #section in the address, or to the top of the new page.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return null
}
