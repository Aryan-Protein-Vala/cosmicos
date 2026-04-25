"use client"

import { useEffect, useRef } from "react"

export function AbstractGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resize()
    window.addEventListener("resize", resize)

    let animationId: number
    let time = 0

    const draw = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight

      ctx.clearRect(0, 0, width, height)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)"
      ctx.lineWidth = 1

      // Draw flowing lines
      for (let i = 0; i < 5; i++) {
        ctx.beginPath()
        for (let x = 0; x <= width; x += 4) {
          const y =
            height / 2 +
            Math.sin((x / width) * Math.PI * 2 + time * 0.015 + i * 0.5) * (40 + i * 18) +
            Math.sin((x / width) * Math.PI * 4 + time * 0.008) * 15
          if (x === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.stroke()
      }

      // Draw data points
      ctx.fillStyle = "rgba(255, 255, 255, 0.25)"
      for (let i = 0; i < 24; i++) {
        const x = (width / 24) * i + width / 48
        const y =
          height / 2 +
          Math.sin((i / 24) * Math.PI * 2 + time * 0.015) * 50 +
          Math.cos((i / 24) * Math.PI * 3 + time * 0.01) * 25
        ctx.beginPath()
        ctx.arc(x, y, 1.5, 0, Math.PI * 2)
        ctx.fill()
      }

      time++
      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className="relative w-full h-64 md:h-80 border border-border/30 bg-card/10 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute bottom-4 left-4 text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-light">
        Pattern Visualization
      </div>
    </div>
  )
}
