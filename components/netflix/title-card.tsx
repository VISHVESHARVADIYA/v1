"use client"

import Link from "next/link"
import { Play } from "lucide-react"
import type { Series } from "@/lib/types"

interface TitleCardProps {
  series: Series
}

export function TitleCard({ series }: TitleCardProps) {
  return (
    <Link
      href={`/series/${series.id}`}
      className="group relative flex-shrink-0 w-[150px] sm:w-[180px] md:w-[200px] lg:w-[240px] xl:w-[280px] snap-start
      transition-transform duration-300 hover:scale-105"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-sm overflow-hidden">
        {/* card shadow for depth */}
        <div className="absolute inset-0 shadow-lg pointer-events-none rounded-sm" />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${series.thumbnailGradient} transition-transform duration-300 ease-out lg:group-hover:scale-110`}
        />
        {/* Play badge (mobile) / Play overlay (desktop) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
          <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-background/30 backdrop-blur-sm border border-foreground/30 flex items-center justify-center">
            <Play className="w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 text-foreground fill-current ml-0.5" />
          </div>
        </div>
      </div>

      {/* Title always visible on mobile, hover on desktop */}
      <div className="mt-1.5 lg:mt-0 lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:p-2 lg:opacity-0 lg:group-hover:opacity-100 lg:transition-opacity lg:bg-gradient-to-t lg:from-background lg:to-transparent">
        <p className="text-xs md:text-sm text-foreground font-medium truncate">
          {series.title}
        </p>
        <div className="hidden lg:flex items-center gap-2 mt-0.5">
          <span className="text-[10px] text-green-500 font-semibold">
            {series.matchPercentage}% Match
          </span>
          <span className="text-[10px] text-muted-foreground border border-muted-foreground/50 px-1">
            {series.maturityRating}
          </span>
          <span className="text-[10px] text-muted-foreground">
            {series.year}
          </span>
        </div>
      </div>
    </Link>
  )
}
