"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "peer inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-0",
        "bg-slate-200 shadow-inner",
        "transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d7a5e]/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "data-[checked]:bg-[#2d7a5e]",
        "data-[state=checked]:bg-[#2d7a5e]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "pointer-events-none block size-5 rounded-full bg-white",
          "shadow-[0_2px_6px_rgba(0,0,0,0.18)]",
          "transition-transform duration-200",
          "data-[checked]:translate-x-[-20px]",
          "data-[state=checked]:translate-x-[-20px]",
          "data-[unchecked]:translate-x-0",
          "data-[state=unchecked]:translate-x-0"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }