'use client'

import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import type { Application } from '@splinetool/runtime'

const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const appRef = useRef<Application | null>(null)
  const isVisibleRef = useRef(true)

  const handleLoad = useCallback((app: Application) => {
    appRef.current = app
    setIsLoaded(true)
    // If the hero has already been scrolled past, don't burn frames rendering it.
    if (!isVisibleRef.current) app.stop()
  }, [])

  // Pause the WebGL render loop whenever the scene is off-screen so it stops
  // competing with scroll (this is the main source of the "projects section" jank).
  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting
        isVisibleRef.current = visible
        const app = appRef.current
        if (!app) return
        if (visible) app.play()
        else app.stop()
      },
      { rootMargin: '200px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="w-full h-full">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            {!isLoaded && <span className="loader"></span>}
          </div>
        }
      >
        <Spline
          scene={scene}
          className={className}
          onLoad={handleLoad}
        />
      </Suspense>
    </div>
  )
}
