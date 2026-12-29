import { Switch } from "@/lib/app/components/ui/switch";
import { cn } from "cn";
import * as React from "react";

/**
 * Figma `switch-field` (docs/components/SWITCH-FIGMA.md): Switch + label 14/20 Medium + description
 * 12/16, gap 16. `error` only recolors the label (`status/error/content/default`). Disabled fades the
 * whole field to 50%, so the switch inside does not fade a second time.
 */
type SwitchFieldProps = Omit<
  React.ComponentProps<typeof Switch>,
  "children"
> & {
  label: React.ReactNode;
  description?: React.ReactNode;
  /** Figma `labelPlacement`: `end` = label after the switch, `start` = label before it. */
  labelPlacement?: "end" | "start";
  error?: boolean;
};

function SwitchField({
  label,
  description,
  labelPlacement = "end",
  error = false,
  disabled,
  id,
  className,
  ...props
}: SwitchFieldProps) {
  const uid = React.useId();
  const sid = id ?? uid;
  return (
    <div
      data-slot="switch-field"
      data-label-placement={labelPlacement}
      className={cn(
        "flex items-start gap-4",
        labelPlacement === "start" && "flex-row-reverse justify-end",
        disabled && "opacity-50",
        className
      )}
    >
      <Switch
        id={sid}
        disabled={disabled}
        aria-invalid={error || undefined}
        className="data-disabled:opacity-100"
        {...props}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <label
          htmlFor={sid}
          className={cn(
            "text-sm leading-5 font-medium",
            error && !disabled
              ? "text-[var(--cds-status-error-content-default)]"
              : "text-[var(--cds-content-primary)]"
          )}
        >
          {label}
        </label>
        {description ? (
          <p className="text-xs leading-4 text-[var(--cds-content-secondary)]">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export { SwitchField };
