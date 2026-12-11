import type { CSSProperties } from "react";
import { Star } from "lucide-react";

type StarRatingProps = {
  rating: number;
  max?: number;
  className?: string;
};

export default function StarRating({ rating, max = 5, className = "" }: StarRatingProps) {
  return (
    <span role="img" aria-label={`Rating ${rating} dari ${max}`} className={`inline-flex gap-1 ${className}`}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          strokeWidth={2}
          style={{ "--urutan": i } as CSSProperties}
          className={`reveal-bintang h-3.5 w-3.5 ${i < rating ? "fill-current" : "fill-none"}`}
        />
      ))}
    </span>
  );
}
