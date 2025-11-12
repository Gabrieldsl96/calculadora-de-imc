import { forwardRef, type HTMLAttributes } from "react"

import { cn } from "@/lib/utils"

type AlertProps = HTMLAttributes<HTMLDivElement>

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn(
        "w-full rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700",
        className
      )}
      {...props}
    />
  )
)

Alert.displayName = "Alert"

type AlertTitleProps = HTMLAttributes<HTMLHeadingElement>

export const AlertTitle = forwardRef<HTMLHeadingElement, AlertTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("mb-1 font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  )
)

AlertTitle.displayName = "AlertTitle"

type AlertDescriptionProps = HTMLAttributes<HTMLParagraphElement>

export const AlertDescription = forwardRef<
  HTMLParagraphElement,
  AlertDescriptionProps
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm leading-relaxed text-red-700/90", className)}
    {...props}
  />
))

AlertDescription.displayName = "AlertDescription"

