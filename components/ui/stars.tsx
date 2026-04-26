import { cn } from '@/lib/utils'
import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: number
  className?: string
}

export function StarRating({ rating, maxRating = 5, size = 20, className }: StarRatingProps) {
  return (
    <div className={cn('flex gap-0.5', className)}>
      {Array.from({ length: maxRating }, (_, i) => (
        <Star
          key={i}
          size={size}
          className={cn(
            'transition-colors',
            i < rating ? 'fill-warning text-warning' : 'fill-muted/20 text-muted/20'
          )}
        />
      ))}
    </div>
  )
}
