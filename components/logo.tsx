import { cn } from "@/lib/utils"

// The word "pinkkila" in Oxanium SemiBold (600) with 0.06em letter spacing.
// The letters were converted to paths once, so no Oxanium font file is loaded.
// The viewBox is in font units (1000 per em) and fits the letters exactly.
// The default width and height equal Oxanium set at 27 px.
const LETTERS = [
  "M0 940V215H288Q445 215 445 373V582Q445 740 288 740H117V940ZM117 638H282Q328 638 328 592V363Q328 317 282 317H117Z",
  "M644 124V5H767V124ZM647 740V215H764V740Z",
  "M974 740V215H1262Q1419 215 1419 373V740H1302V363Q1302 317 1256 317H1091V740Z",
  "M1625 740V0H1742V438L1946 215H2061L2071 235L1887 434L2085 720L2075 740H1960L1810 518L1742 591V740Z",
  "M2246 740V0H2363V438L2567 215H2682L2692 235L2508 434L2706 720L2696 740H2581L2431 518L2363 591V740Z",
  "M2864 124V5H2987V124ZM2867 740V215H2984V740Z",
  "M3190 566V0H3307V578Q3307 643 3373 648V749Q3190 749 3190 566Z",
  "M3676 740Q3518 740 3518 584Q3518 428 3676 428H3830V363Q3830 317 3784 317H3572V254L3624 215H3790Q3947 215 3947 373V740ZM3635 592Q3635 638 3681 638H3830V519H3681Q3635 519 3635 564Z",
]

function Logo({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      role="img"
      aria-label="pinkkila"
      viewBox="0 0 3947 940"
      width={106.57}
      height={25.38}
      fill="currentColor"
      className={cn("shrink-0 text-brand", className)}
      {...props}
    >
      {LETTERS.map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  )
}

export { Logo }
