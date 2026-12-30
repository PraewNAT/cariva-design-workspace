import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      color: {
        primary: "", error: "", success: "", warning: "", info: "", default: "",
      },
      size: { sm: "", default: "", lg: "" },
      glow: { true: "", false: "" },
      variant: {
        dot: "border-0 p-0 font-[family-name:var(--font-ui)] leading-4 transition-colors",
        standard: "border-0 py-0.5 font-[family-name:var(--font-ui)] transition-colors",
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border bg-card text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    compoundVariants: [
      // Figma `size`, for dot and standard only.
      { variant: "dot", size: "sm", class: "size-2" },
      { variant: "dot", size: "default", class: "size-2.5" },
      { variant: "dot", size: "lg", class: "size-3" },
      { variant: "standard", size: "sm", class: "h-5 min-w-5 px-1 leading-4" },
      { variant: "standard", size: "default", class: "h-6 min-w-6 px-1.5 leading-4" },
      { variant: "standard", size: "lg", class: "h-7 min-w-7 px-2 text-sm leading-5" },
      { variant: "standard", color: ["primary", "error", "success", "warning", "info"], class: "shadow-[var(--cds-glossy-fill)]" },
      // Same near-white surface as Tag outlined. The dot stays neutral grey: it would disappear on white.
      { variant: "standard", color: "default", class: "bg-[var(--cds-neutral-on-surface-subtle)] text-[var(--cds-content-secondary)] shadow-[var(--cds-glossy-tint)]" },
      { variant: "dot", glow: false, color: ["primary", "error", "success", "warning", "info"], class: "shadow-[var(--cds-glossy-fill-xs)]" },
      { variant: "dot", glow: false, color: "default", class: "shadow-[var(--cds-glossy-neutral-xs)]" },
      { variant: ["dot", "standard"], color: "primary", class: "bg-[var(--cds-brand-primary-on-surface-default)] text-[var(--cds-brand-primary-content-on-fill)]" },
      { variant: ["dot", "standard"], color: "error", class: "bg-[var(--cds-status-error-on-surface-default)] text-[var(--cds-status-error-content-on-fill)]" },
      { variant: ["dot", "standard"], color: "success", class: "bg-[var(--cds-status-success-on-surface-default)] text-[var(--cds-status-success-content-on-fill)]" },
      { variant: ["dot", "standard"], color: "warning", class: "bg-[var(--cds-status-warning-on-surface-default)] text-[var(--cds-status-warning-content-on-fill)]" },
      { variant: ["dot", "standard"], color: "info", class: "bg-[var(--cds-status-info-on-surface-default)] text-[var(--cds-status-info-content-on-fill)]" },
      { variant: "dot", color: "default", class: "bg-[var(--cds-neutral-on-surface-default)]" },
      { variant: "dot", glow: true, color: "primary", class: "shadow-[var(--cds-glossy-fill-xs),0_0_4px_color-mix(in_srgb,var(--cds-brand-primary-on-surface-default)_36%,transparent)]" },
      { variant: "dot", glow: true, color: "error", class: "shadow-[var(--cds-glossy-fill-xs),0_0_4px_color-mix(in_srgb,var(--cds-status-error-on-surface-default)_36%,transparent)]" },
      { variant: "dot", glow: true, color: "success", class: "shadow-[var(--cds-glossy-fill-xs),0_0_4px_color-mix(in_srgb,var(--cds-status-success-on-surface-default)_36%,transparent)]" },
      { variant: "dot", glow: true, color: "warning", class: "shadow-[var(--cds-glossy-fill-xs),0_0_4px_color-mix(in_srgb,var(--cds-status-warning-on-surface-default)_36%,transparent)]" },
      { variant: "dot", glow: true, color: "info", class: "shadow-[var(--cds-glossy-fill-xs),0_0_4px_color-mix(in_srgb,var(--cds-status-info-on-surface-default)_36%,transparent)]" },
      { variant: "dot", glow: true, color: "default", class: "shadow-[var(--cds-glossy-neutral-xs),0_0_4px_color-mix(in_srgb,var(--cds-on-surface-sunken)_36%,transparent)]" },
    ],
    defaultVariants: {
      variant: "default",
      color: "primary",
      size: "default",
      glow: false,
    },
  },
);

function Badge({
  className,
  variant = "default",
  color = "primary",
  size = "default",
  glow = false,
  children,
  render,
  ...props
}: Omit<useRender.ComponentProps<"span">, "color"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant, color, size, glow: variant === "dot" ? glow : false }), className),
        children: variant === "dot" ? undefined : children,
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
      color: variant === "dot" || variant === "standard" ? color : undefined,
    },
  });
}

export { Badge, badgeVariants };
