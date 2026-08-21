import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark" | "onDarkOutline" | "coral";

const variants: Record<Variant, string> = {
  primary: "bg-green text-white hover:bg-green-deep",
  secondary: "border border-green/30 bg-white text-green hover:border-green hover:bg-cream",
  ghost: "text-green underline-offset-4 hover:underline",
  onDark: "bg-white text-green-deep hover:bg-cream",
  onDarkOutline: "border border-white/50 text-white hover:bg-white/10",
  coral: "bg-coral text-white hover:bg-coral/90",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-body text-sm font-semibold tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60";

type Shared = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = Shared &
  Omit<ComponentProps<typeof Link>, "className" | "children"> & {
    href: string;
  };

type NativeButtonProps = Shared &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

function omitShared<T extends Shared>(props: T) {
  const { variant, className, children, ...rest } = props;
  void variant;
  void className;
  return { children, rest };
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const variant = props.variant ?? "primary";
  const className = props.className ?? "";
  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if ("href" in props && typeof props.href === "string") {
    const { children, rest } = omitShared(props);
    const { href, ...linkProps } = rest;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const { children, rest } = omitShared(props as NativeButtonProps);
  const { type, ...buttonProps } = rest;
  return (
    <button type={type ?? "button"} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
