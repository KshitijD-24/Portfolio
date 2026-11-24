import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost";

const base = "sf-btn";

const variants: Record<Variant, string> = {
  primary: "sf-btn-primary",
  ghost: "sf-btn-ghost",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

interface LinkButtonProps extends Omit<ComponentProps<"a">, "href"> {
  href: string;
  variant?: Variant;
  children: ReactNode;
}

export function LinkButton({ href, variant = "primary", className, children, ...rest }: LinkButtonProps) {
  const cls = buttonClass(variant, className);
  if (href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || rest.download !== undefined) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
