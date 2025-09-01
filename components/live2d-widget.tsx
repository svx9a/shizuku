"use client"

import { useEffect, useState, useCallback, useRef } from "react"

declare global {
  interface Window {
    L2Dwidget: any
  }
}

export default function Live2DWidget() {
  const [webglSupported, setWebglSupported] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const mountedRef = useRef(true)

  const checkWebGLSupport = useCallback(() => {
    try {
      const canvas = document.createElement("canvas")
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
      return !!gl
    } catch (e) {
      return false
    }
  }, [])

  const cleanupLive2D = useCallback(() => {
    try {
      // Remove any existing Live2D canvases safely
      const canvases = document.querySelectorAll('#live2dcanvas, canvas[id*="live2d"]')
      canvases.forEach((canvas) => {
        try {
          if (canvas && canvas.parentNode) {
            canvas.parentNode.removeChild(canvas)
          }
        } catch (e) {
          // Ignore removeChild errors
        }
      })

      // Clear any Live2D containers
      const containers = document.querySelectorAll('[id*="live2d"], .live2d-widget')
      containers.forEach((container) => {
        try {
          if (container && container.parentNode) {
            container.parentNode.removeChild(container)
          }
        } catch (e) {
          // Ignore removeChild errors
        }
      })
    } catch (e) {
      // Ignore all cleanup errors
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true

    if (!checkWebGLSupport()) {
      setWebglSupported(false)
      setError("WebGL is not supported in your browser. Live2D widgets require WebGL to function.")
      return
    }

    const loadScript = async () => {
      try {
        if (window.L2Dwidget) {
          cleanupLive2D()
          await new Promise((resolve) => setTimeout(resolve, 100))
        }

        const script = document.createElement("script")
        script.src = "https://unpkg.com/live2d-widget@3.1.4/lib/L2Dwidget.min.js"
        script.onload = () => {
          if (!mountedRef.current) return

          setTimeout(() => {
            if (!mountedRef.current) return

            try {
              if (window.L2Dwidget) {
                window.L2Dwidget.init({
                  model: {
                    jsonPath: "https://unpkg.com/live2d-widget-model-shizuku@1.0.5/assets/shizuku.model.json",
                    scale: 1.0,
                  },
                  display: {
                    position: "right",
                    width: 180,
                    height: 320,
                    hOffset: 0,
                    vOffset: -20,
                    superSample: 2,
                  },
                  dialog: {
                    enable: true,
                    script: {
                      "tap face": "Hey! I'm Shizuku!",
                      "tap body": "Don't touch me!",
                      "idle 10": "Still with you~",
                    },
                  },
                  mobile: {
                    show: true,
                    scale: 0.8,
                  },
                  react: {
                    opacity: 0.8,
                  },
                  log: false,
                  tagMode: false,
                  debug: false,
                })

                if (mountedRef.current) {
                  setIsLoaded(true)
                }
              }
            } catch (initError) {
              console.error("Live2D init error:", initError)
              if (mountedRef.current) {
                setError("Failed to initialize Live2D character")
              }
            }
          }, 200)
        }
        script.onerror = () => {
          if (mountedRef.current) {
            setError("Failed to load Live2D library")
          }
        }
        document.head.appendChild(script)
      } catch (err) {
        console.error("Live2D script loading error:", err)
        if (mountedRef.current) {
          setError("Failed to load Live2D widget")
        }
      }
    }

    loadScript()

    return () => {
      mountedRef.current = false
      setTimeout(() => {
        cleanupLive2D()
      }, 100)
    }
  }, [checkWebGLSupport, cleanupLive2D])

  if (!webglSupported) {
    return (
      <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-sm">
        <strong className="font-bold">WebGL Not Supported</strong>
        <span className="block sm:inline"> Live2D widgets require WebGL support.</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="fixed bottom-4 right-4 bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded max-w-sm">
        <strong className="font-bold">Live2D Error</strong>
        <span className="block sm:inline"> {error}</span>
      </div>
    )
  }

  return (
    <div className="fixed top-20 right-4 z-[99999]">
      <div className="bg-background/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
        <h3 className="text-sm font-medium text-foreground mb-2">Live2D Character</h3>
        <p className="text-xs text-muted-foreground">{isLoaded ? "Shizuku is active" : "Loading character..."}</p>
      </div>
    </div>
  )
}
