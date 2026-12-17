import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg font-button-md font-medium transition duration-200 active:scale-50 active:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-ink text-on-primary",
        secondary: "bg-soft-cloud text-ink",
        onImage: "bg-canvas text-ink",
      },
      size: { default: "h-12 px-8", sm: "h-10 px-xl" },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export const Button = React.forwardRef<HTMLButtonElement, Props>(
  ({ className, variant, size, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    // cva output is concatenated as is: tailwind-merge does not know the custom token names.
    return <Comp ref={ref} className={`${buttonVariants({ variant, size })} ${className ?? ""}`} {...props} />;
  },
);
