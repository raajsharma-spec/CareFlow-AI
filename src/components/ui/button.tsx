import * as React from 'react'
import { cn } from '../../lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants = {
      default: 'bg-slate-950 text-white hover:bg-slate-800',
      outline: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
      ghost: 'text-slate-700 hover:bg-slate-100',
    }

    return (
      <button
        ref={ref}
        className={cn('inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm font-medium transition', variants[variant], className)}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button }
