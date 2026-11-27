import * as React from "react"

import { cn } from "@/lib/utils"

/** Render the shared Textarea primitive with semantic design tokens. */
const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn("motion-fade",
        "input min-h-24 py-3",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }
