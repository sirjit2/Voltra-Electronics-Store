import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

// On phones the items sit in one row that swipes left and right, with a bar
// showing how far along it is. From tablet size up, className lays them out as a grid.
export default function Swipe({ children, className = '' }) {
  const track = useRef(null)
  const { scrollXProgress } = useScroll({ container: track })
  const filled = useTransform(scrollXProgress, [0, 1], [0.15, 1])

  return (
    <>
      <div
        ref={track}
        className={`-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-1 scrollbar-none *:w-[80%] *:shrink-0 *:snap-start sm:mx-0 sm:grid sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:*:w-auto ${className}`}
      >
        {children}
      </div>
      <div aria-hidden className="mx-auto mt-5 h-1 w-28 overflow-hidden rounded-full bg-current/15 sm:hidden">
        <motion.div className="h-full origin-left rounded-full bg-current" style={{ scaleX: filled }} />
      </div>
    </>
  )
}
