import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Render the shared buttonVariants primitive with semantic design tokens. */
export const buttonVariants = cva("inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-base font-medium leading-tight transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-5 [&_svg]:shrink-0 motion", {
  variants: {
    variant: {
      default: "bg-[hsl(var(--color-primary))] text-[hsl(var(--color-primary-text))] hover:bg-[hsl(var(--color-primary-hover))]",
      outline: "border border-border text-foreground hover:border-foreground",
      ghost: "text-[hsl(var(--color-muted))] hover:bg-[hsl(var(--color-hover))] hover:text-[hsl(var(--color-text))]",
      destructive: "border border-border text-destructive hover:border-destructive",
      secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
      link: "text-link",
    },
    size: { default: "min-h-12 px-6 py-2.5", sm: "min-h-10 px-4 py-1.5 text-[.9375rem]", lg: "min-h-12 px-7 py-2.5", icon: "size-10" },
  },
  defaultVariants: { variant: "default", size: "default" },
});

/** Shadcn-style polymorphic button with semantic CSS-variable variants. */
export const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & { asChild?: boolean }>(function Button({ className, variant, size, asChild = false, ...props }, ref) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
