import { cn } from "@/lib/cn";

import { Link } from "@/i18n/navigation";

import type { ComponentPropsWithoutRef } from "react";



type Variant = "primary" | "secondary" | "ghost" | "outline" | "enquire";

type Size = "sm" | "md" | "lg";



/** Magpie brand purple (#635BFF) — same as section icons */

export const brandButtonHover =

  "hover:!bg-[var(--accent-hover)] hover:!text-white hover:!border-[var(--accent-hover)] hover:shadow-[0_6px_22px_rgba(99,91,255,0.45)] hover:[&_svg]:!text-white";



const variants: Record<Variant, string> = {

  primary: cn(

    "bg-accent text-accent-foreground shadow-[0_4px_16px_rgba(99,91,255,0.35)] active:scale-[0.98]",

    brandButtonHover

  ),

  secondary: cn(

    "bg-accent text-accent-foreground shadow-[0_4px_16px_rgba(99,91,255,0.35)]",

    brandButtonHover

  ),

  ghost: cn("text-foreground", brandButtonHover),

  outline: cn(

    "border border-border bg-surface text-foreground",

    brandButtonHover

  ),

  enquire: cn(

    "bg-accent text-accent-foreground shadow-[0_4px_16px_rgba(99,91,255,0.35)] active:scale-[0.98]",

    brandButtonHover

  ),

};



const sizes: Record<Size, string> = {

  sm: "h-9 px-4 text-sm gap-1.5",

  md: "h-11 px-5 text-sm gap-2",

  lg: "h-12 px-7 text-base gap-2",

};



type ButtonProps = ComponentPropsWithoutRef<"button"> & {

  variant?: Variant;

  size?: Size;

};



export function Button({

  className,

  variant = "primary",

  size = "md",

  ...props

}: ButtonProps) {

  return (

    <button

      className={cn(

        "btn-brand-hover inline-flex items-center justify-center rounded-full font-semibold transition-all disabled:opacity-50",

        variants[variant],

        sizes[size],

        className

      )}

      {...props}

    />

  );

}



type ButtonLinkProps = {

  href: string;

  variant?: Variant;

  size?: Size;

  external?: boolean;

  className?: string;

  children?: React.ReactNode;

};



export function ButtonLink({

  className,

  variant = "primary",

  size = "md",

  external,

  href,

  children,

}: ButtonLinkProps) {

  const classes = cn(

    "btn-brand-hover inline-flex items-center justify-center rounded-full font-semibold transition-all",

    variants[variant],

    sizes[size],

    className

  );



  if (external) {

    return (

      <a

        href={href}

        className={classes}

        target="_blank"

        rel="noopener noreferrer"

      >

        {children}

      </a>

    );

  }



  return (

    <Link href={href as "/"} className={classes}>

      {children}

    </Link>

  );

}

