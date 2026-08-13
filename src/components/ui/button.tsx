import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'secondary' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    let classes = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 "
    
    if (variant === 'default') classes += "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm "
    if (variant === 'outline') classes += "border border-input bg-background hover:bg-accent hover:text-accent-foreground shadow-sm "
    if (variant === 'ghost') classes += "hover:bg-accent hover:text-accent-foreground "
    if (variant === 'secondary') classes += "bg-secondary text-secondary-foreground hover:bg-secondary/80 "
    if (variant === 'link') classes += "text-primary underline-offset-4 hover:underline "

    if (size === 'default') classes += "h-10 px-4 py-2 "
    if (size === 'sm') classes += "h-9 rounded-md px-3 "
    if (size === 'lg') classes += "h-11 rounded-md px-8 text-base "
    if (size === 'icon') classes += "h-10 w-10 "

    return (
      <button ref={ref} className={classes + className} {...props} />
    )
  }
)
Button.displayName = "Button"
