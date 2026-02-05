import { MyBadgeVariantProps, myBadgeVariants } from "@/components/ui/myBadgeVariants";
import clsx from "clsx";
import React from "react";

type MyBadgeProps =
    React.HTMLAttributes<HTMLSpanElement> &
    MyBadgeVariantProps;

function MyBadge({
    variant,
    size,
    className,
    ...props
}: MyBadgeProps) {
    return (
        <span
            className={clsx(
                myBadgeVariants({ variant, size }),
                className
            )}
            {...props}
        />
    )
}

export { MyBadge }