import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import type { ComponentPropsWithoutRef } from "react"

const Grid = ({
  className,
  isLoading,
  isRefetching,
  ...props
}: ComponentPropsWithoutRef<"div"> & {
  isLoading: boolean
  isRefetching: boolean
}) =>
  isLoading ? (
    <Skeleton className="size-full h-80 " />
  ) : (
    <div
      className={cn(
        "fade-in zoom-in-95 grid animate-in grid-cols-2 items-center gap-y-8 text-lg transition-opacity duration-300",
        isRefetching ? "opacity-50" : "opacity-100",
        className,
      )}
      {...props}
    />
  )

const Row = ({
  className,
  children,
  title,
  ...props
}: ComponentPropsWithoutRef<"div">) => (
  <>
    <div className="font-bold">{title}</div>

    <div className={cn("text-muted-foreground", className)} {...props}>
      {children}
    </div>
  </>
)

export const MintDataGrid = Object.assign(Grid, {
  Row,
})
