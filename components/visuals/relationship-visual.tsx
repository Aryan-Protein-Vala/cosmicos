"use client"

import { useEffect, useRef } from "react"

export function RelationshipVisual() {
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

      const entity1 = { x: width * 0.32, y: height / 2 }
      const entity2 = { x: width * 0.68, y: height / 2 }

      ctx.strokeStyle = "rgba(255, 255, 255, 0.06)"
      ctx.lineWidth = 1

      for (let i = 0; i < 4; i++) {
        ctx.beginPath()
        ctx.ellipse(entity1.x, entity1.y, 35 + i * 18, 50 + i * 25, 0, 0, Math.PI * 2)
        ctx.stroke()

        ctx.beginPath()
        ctx.ellipse(entity2.x, entity2.y, 35 + i * 18, 50 + i * 25, 0, 0, Math.PI * 2)
        ctx.stroke()
      }

      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)"
      for (let i = 0; i < 10; i++) {
        const angle1 = (time * 0.008 + (i * Math.PI) / 5) % (Math.PI * 2)
        const angle2 = (-time * 0.006 + (i * Math.PI) / 5) % (Math.PI * 2)

        const p1 = {
          x: entity1.x + Math.cos(angle1) * 55,
          y: entity1.y + Math.sin(angle1) * 70,
        }
        const p2 = {
          x: entity2.x + Math.cos(angle2) * 55,
          y: entity2.y + Math.sin(angle2) * 70,
        }

        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.stroke()
      }

      ctx.fillStyle = "rgba(255, 255, 255, 0.3)"
      ctx.beginPath()
      ctx.arc(entity1.x, entity1.y, 3, 0, Math.PI * 2)
      ctx.fill()

      ctx.beginPath()
      ctx.arc(entity2.x, entity2.y, 3, 0, Math.PI * 2)
      ctx.fill()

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
        Interaction Mapping
      </div>
    </div>
  )
}
