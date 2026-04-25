"use client"

import { useEffect, useRef } from "react"

export function PredictionVisual() {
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

      const centerX = width * 0.25
      const centerY = height / 2

      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)"
      ctx.lineWidth = 1

      for (let i = 0; i < 12; i++) {
        const spread = 8 + i * 12
        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.lineTo(width - 40, centerY - spread + Math.sin(time * 0.015 + i) * 8)
        ctx.lineTo(width - 40, centerY + spread + Math.sin(time * 0.015 + i) * 8)
        ctx.closePath()
        ctx.stroke()
      }

      ctx.fillStyle = "rgba(255, 255, 255, 0.15)"
      for (let i = 0; i < 6; i++) {
        const progress = (time * 0.008 + i * 0.18) % 1
        const x = centerX + (width - centerX - 40) * progress
        const opacity = 1 - progress
        ctx.globalAlpha = opacity * 0.4
        ctx.beginPath()
        ctx.arc(x, centerY + Math.sin(progress * Math.PI * 2 + i) * 25, 2.5, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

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
        Signal Detection
      </div>
    </div>
  )
}
