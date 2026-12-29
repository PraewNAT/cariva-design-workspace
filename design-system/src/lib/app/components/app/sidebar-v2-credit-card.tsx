import { cn } from "cn";
import * as React from "react";
import { Progress } from "@/lib/app/components/ui/progress";
import { Switch } from "@/lib/app/components/ui/switch";
import coin from "./assets/credit/coin.svg";

/**
 * Figma `credit-card` (7509:6086, page Sidebar V.2): credit left over the total, with an optional setting
 * below. Pass it to `AppSidebarV2` as `card`; it hides while the sidebar is collapsed.
 *
 * It only shows numbers: the Product owns the balance, the total and what the setting does.
 */
export type SidebarV2CreditCardProps = Omit<
  React.ComponentProps<"div">,
  "children"
> & {
  label?: string;
  /** Credit left. The bar shows its share of `total`. */
  balance: number;
  total: number;
  /** A setting tied to credit, such as automatic ICD suggestions. */
  setting?: { label: string } & Pick<
    React.ComponentProps<typeof Switch>,
    "checked" | "defaultChecked" | "onCheckedChange" | "disabled"
  >;
};

const format = (value: number) => value.toLocaleString("en-US");

function SidebarV2CreditCard({
  label = "เครดิตคงเหลือ",
  balance,
  total,
  setting,
  className,
  ...props
}: SidebarV2CreditCardProps) {
  const { label: settingLabel, ...switchProps } = setting ?? {};
  const amount = `${format(balance)}/${format(total)}`;
  return (
    <div
      data-slot="sidebar-v2-credit-card"
      className={cn(
        "flex flex-col gap-2 rounded-md border-[0.5px] border-[var(--cds-border-default)] bg-[var(--cds-on-surface-default)] p-3 shadow-[var(--cds-shadow-md)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-1 px-0.5">
        <span className="min-w-0 flex-1 truncate text-sm leading-5 font-medium text-[var(--cds-content-primary)]">
          {label}
        </span>
        {/* The file is 24px so the coin's glow is not cut; the coin itself is 16px. */}
        <img src={coin} alt="" className="-m-1 size-6 shrink-0" />
        <span className="shrink-0 text-xs leading-4 text-[var(--cds-content-secondary)] tabular-nums">
          {amount}
        </span>
      </div>
      <Progress
        value={balance}
        max={total}
        aria-label={label}
        aria-valuetext={amount}
      />
      {setting ? (
        <label
          className={cn(
            "flex items-center gap-1",
            setting.disabled ? "cursor-not-allowed" : "cursor-pointer"
          )}
        >
          <span className="min-w-0 flex-1 truncate text-xs leading-4 text-[var(--cds-content-secondary)]">
            {settingLabel}
          </span>
          <Switch size="sm" {...switchProps} />
        </label>
      ) : null}
    </div>
  );
}

export { SidebarV2CreditCard };
