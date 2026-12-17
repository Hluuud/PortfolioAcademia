import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-display tracking-[0.04em] transition duration-150",
  {
    variants: {
      variant: {
        default: "bg-[#d42a1a] text-white hover:bg-[#b02114]",
        outline: "border border-white bg-transparent text-white hover:bg-white hover:text-[#0a0a0a]",
        outlineRed: "border border-[#d42a1a] bg-transparent text-[#d42a1a] hover:bg-[#d42a1a] hover:text-white",
        inverse: "bg-white text-[#d42a1a] duration-200 hover:bg-[#0a0a0a] hover:text-white",
      },
      size: {
        default: "px-6 py-3 text-lg",
        nav: "px-6 py-3 text-base",
        hero: "px-8 py-4 text-lg hover:scale-[1.03]",
        cta: "px-10 py-5 text-xl",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: Props) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
