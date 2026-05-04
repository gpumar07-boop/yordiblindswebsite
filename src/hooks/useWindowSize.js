import { useState, useEffect } from 'react'

/**
 * useWindowSize – returns the current window width and height.
 * Useful for responsive logic inside components.
 *
 * Usage:
 *   const { width, height } = useWindowSize()
 */
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handler = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight })

    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return size
}

export default useWindowSize
