import { CancelFilled } from "@/lib/app/components/app/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import * as React from "react";

/** White to light grey with a 1px inside border at rest; the border gives way to an inner shade on hover and press. */
const raisedNeutral =
  "bg-linear-to-b from-[var(--cds-on-surface-default)] to-[var(--cds-on-surface-subtle)] shadow-[inset_0_0_0_1px_var(--cds-border-default),var(--cds-glossy-raised-neutral)] hover:bg-none hover:shadow-[var(--cds-glossy-raised-neutral-hover)] active:bg-none active:shadow-[var(--cds-glossy-raised-neutral-pressed)]";

/**
 * Figma `chip` (docs/components/CHIP-FIGMA.md): a raised action chip, radius 12 in every product mode.
 * size default = 32px (text 14/20), sm = 24px (text 12/16); color default / primary (selected).
 * `thumbnail` (e.g. an Avatar) shows before the label and `onDelete` adds the cancel button. Hover and
 * pressed are CSS.
 */
const chipVariants = cva(
  "group/chip inline-flex w-fit items-center rounded-[12px] p-1 text-[var(--cds-content-primary)] transition-[color,background-color,box-shadow] select-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--cds-border-system)]",
  {
    variants: {
      size: { default: "h-8", sm: "h-6" },
      /** @deprecated `outlined` and `surface` are retired in Figma (`chip-legacy`): use `filled`. */
      variant: { filled: "", outlined: "", surface: "" },
      color: { default: "", primary: "" },
      disabled: {
        true: "cursor-not-allowed bg-[var(--cds-on-surface-action-disabled)] text-[var(--cds-content-disabled)]",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: ["filled", "outlined"],
        color: "default",
        disabled: false,
        class: cn(raisedNeutral, "hover:bg-[var(--cds-neutral-on-surface-subtle)] active:bg-[var(--cds-neutral-on-surface-muted)]"),
      },
      {
        variant: "filled",
        color: "primary",
        disabled: false,
        class:
          "bg-[var(--cds-brand-primary-on-surface-default)] text-[var(--cds-brand-primary-content-on-fill)] shadow-[var(--cds-glossy-raised-primary)] hover:bg-[var(--cds-brand-primary-on-surface-hover)] hover:shadow-[var(--cds-glossy-raised-primary-hover)] active:bg-[var(--cds-brand-primary-on-surface-pressed)] active:shadow-[var(--cds-glossy-raised-primary-pressed)]",
      },
      {
        variant: "outlined",
        color: "primary",
        disabled: false,
        class: cn(raisedNeutral, "text-[var(--cds-brand-primary-content-default)] hover:bg-[var(--cds-brand-primary-on-surface-subtle)] active:bg-[var(--cds-brand-primary-on-surface-muted)] active:text-[var(--cds-brand-primary-content-strong)]"),
      },
      {
        variant: "surface",
        disabled: false,
        class:
          "bg-[var(--cds-on-surface-default)] shadow-[var(--cds-glossy-elevated)] hover:shadow-[var(--cds-glossy-elevated-hover)] active:bg-[var(--cds-on-surface-action-pressed)] active:shadow-[var(--cds-glossy-raised-neutral-pressed)]",
      },
      {
        variant: "surface",
        color: "primary",
        disabled: false,
        class: "text-[var(--cds-brand-primary-content-default)]",
      },
    ],
    defaultVariants: { size: "default", variant: "filled", color: "default", disabled: false },
  }
);

type ChipProps = Omit<React.ComponentProps<"span">, "color" | "children"> &
  Omit<VariantProps<typeof chipVariants>, "disabled"> & {
    children: React.ReactNode;
    thumbnail?: React.ReactNode;
    /** Adds the delete (cancel) button. */
    onDelete?: () => void;
    deleteLabel?: string;
    disabled?: boolean;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
  };

function Chip({
  className,
  size = "default",
  variant = "filled",
  color = "default",
  thumbnail,
  onDelete,
  deleteLabel = "ลบ",
  disabled,
  onClick,
  children,
  ...props
}: ChipProps) {
  const sm = size === "sm";
  const iconColor =
    variant === "filled" && color === "primary"
      ? "text-[var(--cds-content-on-brand)]"
      : color === "primary"
      ? "text-[var(--cds-brand-primary-content-default)]"
      : "text-[var(--cds-content-secondary)]";
  return (
    <span
      data-slot="chip"
      data-size={size}
      data-variant={variant}
      data-color={color}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        chipVariants({ size, variant, color, disabled: Boolean(disabled) }),
        className
      )}
      {...props}
    >
      {thumbnail ? (
        <span
          data-slot="chip-thumbnail"
          className={cn(
            "flex shrink-0 items-center justify-center [&>*]:size-full",
            sm ? "size-5" : "size-6"
          )}
        >
          {thumbnail}
        </span>
      ) : null}
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        className={cn(
          "flex items-center rounded-[8px] px-1 font-medium outline-none disabled:cursor-not-allowed",
          sm ? "h-4 text-xs leading-4" : "h-6 text-sm leading-5"
        )}
      >
        {children}
      </button>
      {onDelete ? (
        <button
          type="button"
          data-slot="chip-delete"
          aria-label={deleteLabel}
          disabled={disabled}
          onClick={onDelete}
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full outline-none disabled:cursor-not-allowed",
            disabled ? "text-[var(--cds-content-disabled)]" : iconColor,
            sm ? "size-4" : "size-6"
          )}
        >
          {/* Figma fades the icon, not its colour: 26% on neutral, 70% on primary, in every state. */}
          <CancelFilled className={cn(sm ? "size-4" : "size-6", color === "primary" ? "opacity-70" : "opacity-26")} />
        </button>
      ) : null}
    </span>
  );
}

export { Chip, chipVariants };
