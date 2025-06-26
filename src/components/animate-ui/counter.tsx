"use client"

import { type HTMLMotionProps, type Transition, motion } from "motion/react"
import type * as React from "react"

import {
  SlidingNumber,
  type SlidingNumberProps,
} from "@/components/animate-ui/text/sliding-number"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"

type CounterProps = HTMLMotionProps<"div"> & {
  number: number
  setNumber: (number: number) => void
  slidingNumberProps?: Omit<SlidingNumberProps, "number">
  buttonProps?: Omit<React.ComponentProps<typeof Button>, "onClick">
  transition?: Transition
  total: number
}

function Counter({
  number,
  setNumber,
  className,
  slidingNumberProps,
  buttonProps,
  transition = { type: "spring", bounce: 0, stiffness: 300, damping: 30 },
  total,
  ...props
}: CounterProps) {
  const positive = number > 1
  const exceeded = number >= total

  return (
    <motion.div
      data-slot="counter"
      layout
      transition={transition}
      className={cn(
        "flex select-none items-center gap-x-2 rounded-xl p-1",
        className,
      )}
      {...props}
    >
      <motion.div
        whileHover={{ scale: positive ? 1.05 : 1 }}
        whileTap={{ scale: positive ? 0.95 : 1 }}
      >
        <Button
          size="icon"
          {...buttonProps}
          disabled={buttonProps?.disabled || !positive}
          onClick={() => setNumber(number - 1)}
          className={cn(buttonProps?.className)}
          variant="outline"
        >
          <ChevronDownIcon />
        </Button>
      </motion.div>
      <SlidingNumber
        number={number}
        {...slidingNumberProps}
        className={cn("text-lg", slidingNumberProps?.className)}
      />
      /
      <SlidingNumber
        number={total}
        className={cn("text-lg", slidingNumberProps?.className)}
      />
      <motion.div
        whileHover={{ scale: exceeded ? 1 : 1.05 }}
        whileTap={{ scale: exceeded ? 1 : 0.95 }}
      >
        <Button
          size="icon"
          {...buttonProps}
          disabled={buttonProps?.disabled || exceeded}
          onClick={() => setNumber(number + 1)}
          className={cn(buttonProps?.className)}
          variant="outline"
        >
          <ChevronUpIcon />
        </Button>
      </motion.div>
    </motion.div>
  )
}

export { Counter, type CounterProps }
