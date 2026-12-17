import { cn } from "@/lib/utils"

// The word "pinkkila" as a neon sign: white letters in Tilt Neon with a
// violet glow. The font file has only the letters of the word, see
// app/layout.tsx.
//
// The glow is two layers of the same text. The lower layer is only the wide
// outer bloom, and it is the part that pulses slowly. The upper layer is the
// letters with the tight glow around them, and it never moves. Only the
// opacity of the lower layer is animated, which the browser can do without
// drawing the glow again.
function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-block shrink-0 font-logo text-[28.62px] leading-none tracking-[0.05em] whitespace-nowrap text-white select-none",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 animate-bloom text-transparent text-shadow-logo-bloom motion-reduce:animate-none"
      >
        pinkkila
      </span>
      <span className="relative text-shadow-logo-core">pinkkila</span>
    </span>
  )
}

export { Logo }
