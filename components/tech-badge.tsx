import { cn } from "@/lib/utils"

// A technology name as a small text badge.
function TechBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-full bg-secondary px-3 text-sm whitespace-nowrap text-secondary-foreground",
        className
      )}
      {...props}
    />
  )
}

export { TechBadge }
