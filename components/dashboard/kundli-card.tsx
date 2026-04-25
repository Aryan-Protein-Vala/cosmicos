"use client"

import { useEffect, useState } from "react"

interface KundliData {
    ascendant_sign?: string
    sun_house?: number
    moon_house?: number
    mars_house?: number
    mercury_house?: number
    jupiter_house?: number
    venus_house?: number
    saturn_house?: number
    rahu_house?: number
    ketu_house?: number
}

export function KundliCard({ data }: { data?: KundliData }) {
    // House coordinates for North Indian Chart (Diamond style)
    // These are approximate center points for text placement in the SVG
    const houseCoords: Record<number, { x: number, y: number }> = {
        1: { x: 100, y: 45 },   // Top Diamond (Ascendant)
        2: { x: 50, y: 25 },    // Top Left Triangle
        3: { x: 25, y: 50 },    // Left Top Triangle
        4: { x: 45, y: 100 },   // Left Diamond
        5: { x: 25, y: 150 },   // Left Bottom Triangle
        6: { x: 50, y: 175 },   // Bottom Left Triangle
        7: { x: 100, y: 155 },  // Bottom Diamond
        8: { x: 150, y: 175 },  // Bottom Right Triangle
        9: { x: 175, y: 150 },  // Right Bottom Triangle
        10: { x: 155, y: 100 }, // Right Diamond
        11: { x: 175, y: 50 },  // Right Top Triangle
        12: { x: 150, y: 25 },  // Top Right Triangle
    }

    // Helper to render a planet at a house
    const renderPlanet = (planet: string, house?: number, color: string = "fill-white/80") => {
        if (!house || !houseCoords[house]) return null;
        const { x, y } = houseCoords[house];
        // Add slight random offset if multiple planets in same house (simplified for now)
        // In a real app, we'd calculate offsets to avoid overlap
        return (
            <text x={x} y={y + 10} className={`${color} text-[10px] font-bold`} textAnchor="middle">
                {planet}
            </text>
        );
    }

    return (
        <div className="flex flex-col h-full bg-white/5 border border-white/10 rounded-2xl overflow-hidden relative group p-6">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                    <h3 className="text-xs font-medium text-white/80 uppercase tracking-widest">Vedic Chart</h3>
                </div>
                <div className="text-[10px] text-white/40 font-mono">
                    {data?.ascendant_sign ? `${data.ascendant_sign} ASC` : 'CALIBRATING...'}
                </div>
            </div>

            <div className="flex-1 flex items-center justify-center relative">
                {/* North Indian Chart SVG */}
                <svg viewBox="0 0 200 200" className="w-full h-full max-w-[300px] stroke-white/20 fill-none">
                    {/* Outer Border */}
                    <rect x="2" y="2" width="196" height="196" strokeWidth="1" />

                    {/* Diagonals */}
                    <line x1="2" y1="2" x2="198" y2="198" strokeWidth="1" />
                    <line x1="198" y1="2" x2="2" y2="198" strokeWidth="1" />

                    {/* Diamond (Inner Squares) */}
                    <line x1="100" y1="2" x2="2" y2="100" strokeWidth="1" />
                    <line x1="2" y1="100" x2="100" y2="198" strokeWidth="1" />
                    <line x1="100" y1="198" x2="198" y2="100" strokeWidth="1" />
                    <line x1="198" y1="100" x2="100" y2="2" strokeWidth="1" />

                    {/* House Numbers */}
                    {Object.entries(houseCoords).map(([house, { x, y }]) => (
                        <text key={house} x={x} y={y} className="fill-white/30 text-[8px] font-mono" textAnchor="middle">
                            {house}
                        </text>
                    ))}

                    {/* Planets */}
                    {/* Planets */}
                    {data && (() => {
                        // Group planets by house
                        const housePlanets: Record<number, string[]> = {}
                        const planets = [
                            { name: "Su", house: data.sun_house },
                            { name: "Mo", house: data.moon_house },
                            { name: "Ma", house: data.mars_house },
                            { name: "Me", house: data.mercury_house },
                            { name: "Ju", house: data.jupiter_house },
                            { name: "Ve", data: data.venus_house }, // Typo fix: venus_house
                            { name: "Ve", house: data.venus_house },
                            { name: "Sa", house: data.saturn_house },
                            { name: "Ra", house: data.rahu_house },
                            { name: "Ke", house: data.ketu_house },
                        ]

                        planets.forEach(p => {
                            if (p.house) {
                                if (!housePlanets[p.house]) housePlanets[p.house] = []
                                housePlanets[p.house].push(p.name)
                            }
                        })

                        return Object.entries(housePlanets).map(([houseStr, planetNames]) => {
                            const house = parseInt(houseStr)
                            if (!houseCoords[house]) return null

                            const { x, y } = houseCoords[house]
                            const count = planetNames.length

                            // If single planet, render at center
                            if (count === 1) {
                                return (
                                    <text key={`${house}-${planetNames[0]}`} x={x} y={y + 10} className="fill-white/90 text-[10px] font-bold" textAnchor="middle">
                                        {planetNames[0]}
                                    </text>
                                )
                            }

                            // If multiple, distribute them
                            return planetNames.map((planet, index) => {
                                // Simple linear distribution for now
                                // Offset x based on index and total count
                                const spacing = 12
                                const startX = x - ((count - 1) * spacing) / 2
                                const currentX = startX + (index * spacing)

                                return (
                                    <text key={`${house}-${planet}`} x={currentX} y={y + 10} className="fill-white/90 text-[9px] font-bold" textAnchor="middle">
                                        {planet}
                                    </text>
                                )
                            })
                        })
                    })()}
                </svg>
            </div>

            <div className="mt-4 flex justify-between text-[10px] text-white/40 font-mono">
                <span>System: Lahiri</span>
                <span>Mode: Dynamic</span>
            </div>
        </div>
    )
}
