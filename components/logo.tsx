import { cn } from "@/lib/utils"

// The word "pinkkila" as a neon sign: white letters in Tilt Neon with a
// violet glow. The font file has only the letters of the word, see
// app/layout.tsx.
//
// The glow is drawn with copies of the text that show only their shadow:
// - the bloom is the wide outer glow, and it is the part that pulses slowly
// - the halo is the tight glow close to the letters
// The letters themselves are the top layer and never change.
//
// The glow is a little dimmed. It gets its full brightness while the link
// around the logo is hovered or has keyboard focus. Only opacity changes, in
// the dimming and in the pulse, which the browser can do without drawing the
// glow again.
const GLOW_LAYER = "absolute top-0 left-0 text-transparent"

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
        className="pointer-events-none absolute inset-0 opacity-80 transition-opacity duration-300 in-[a:focus-visible]:opacity-100 in-[a:hover]:opacity-100 motion-reduce:transition-none"
      >
        <span
          className={cn(
            GLOW_LAYER,
            "animate-bloom text-shadow-logo-bloom motion-reduce:animate-none"
          )}
        >
          pinkkila
        </span>
        <span className={cn(GLOW_LAYER, "text-shadow-logo-halo")}>
          pinkkila
        </span>
      </span>
      <span className="relative text-shadow-logo-letters">pinkkila</span>
    </span>
  )
}

export { Logo }
