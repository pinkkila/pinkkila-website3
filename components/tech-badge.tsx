import { Badge } from "@/components/ui/badge"

// A technology name as a small text badge.
function TechBadge(props: React.ComponentProps<typeof Badge>) {
  return <Badge variant="secondary" {...props} />
}

export { TechBadge }
