import { Badge } from "@/lib/app/components/ui/badge";
import { WarningRounded } from "@/lib/app/components/app/icons";
import { Card } from "@/lib/app/components/ui/card";
import { cn } from "cn";
import * as React from "react";

/**
 * Figma `card-vertical`, `card-horizontal`, `card-small-horizontal`
 * (docs/components/CARD-FIGMA.md). Compositions of Card + Badge (tag) + Button sm.
 * `image` is the slot (an <img> or any node); `profile` and `metric` cards are not built yet.
 */
type ContentCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  image?: React.ReactNode;
  tag?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
};

const titleCls =
  "text-xl leading-7 font-semibold text-[var(--cds-content-primary)]";
const descCls = "text-sm leading-5 text-[var(--cds-content-secondary)]";

function Tag({ children }: { children: React.ReactNode }) {
  return children ? (
    <Badge variant="standard" color="success" className="w-fit">
      {children}
    </Badge>
  ) : null;
}

/** Figma `card-vertical` — `button` 1 or 2 = number of actions passed. */
function CardVertical({
  image,
  tag,
  title,
  description,
  actions,
  className,
  ...props
}: ContentCardProps) {
  return (
    <Card
      data-slot="card-vertical"
      className={cn("w-[330px] p-4", className)}
      {...props}
    >
      {image ? (
        <div className="aspect-[3/2] w-full overflow-hidden rounded-md [&>img]:size-full [&>img]:object-cover">
          {image}
        </div>
      ) : null}
      <div className="flex flex-col gap-2">
        <Tag>{tag}</Tag>
        <div>
          <div className={titleCls}>{title}</div>
          {description ? <div className={descCls}>{description}</div> : null}
        </div>
      </div>
      {actions ? (
        <div className="flex flex-col gap-2 [&>button]:w-full">{actions}</div>
      ) : null}
    </Card>
  );
}

/** Figma `card-horizontal` — `imagePosition` left / right / absolute (image beside, or stacked above). */
function CardHorizontal({
  image,
  imagePosition = "left",
  tag,
  title,
  description,
  actions,
  className,
  ...props
}: ContentCardProps & { imagePosition?: "left" | "right" | "absolute" }) {
  const imgBox = image ? (
    <div
      data-slot="card-image"
      className={cn(
        "shrink-0 overflow-hidden [&>img]:size-full [&>img]:object-cover",
        imagePosition === "absolute"
          ? "h-[189px] w-[183px] self-end"
          : "w-[178px] self-stretch"
      )}
    >
      {image}
    </div>
  ) : null;
  return (
    <Card
      data-slot="card-horizontal"
      data-image-position={imagePosition}
      className={cn(
        "h-[190px] w-[420px] flex-row gap-0 py-0",
        imagePosition === "absolute" && "flex-col",
        className
      )}
      {...props}
    >
      {imagePosition === "left" ? imgBox : null}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-4">
        <div className="flex flex-col gap-2">
          <Tag>{tag}</Tag>
          <div>
            <div className={titleCls}>{title}</div>
            {description ? <div className={descCls}>{description}</div> : null}
          </div>
        </div>
        {actions}
      </div>
      {imagePosition !== "left" ? imgBox : null}
    </Card>
  );
}

/** Figma `card-small-horizontal` — 344×104, 80px image slot on the left. */
function CardSmallHorizontal({
  image,
  tag,
  title,
  description,
  actions,
  className,
  ...props
}: ContentCardProps) {
  return (
    <Card
      data-slot="card-small-horizontal"
      size="sm"
      className={cn(
        "h-[104px] w-[344px] flex-row items-center gap-4 px-4 py-3",
        className
      )}
      {...props}
    >
      {image ? (
        <div className="size-20 shrink-0 overflow-hidden rounded-sm [&>img]:size-full [&>img]:object-cover">
          {image}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <Tag>{tag}</Tag>
        <div className={cn(titleCls, "truncate")}>{title}</div>
        {description ? (
          <div className={cn(descCls, "truncate")}>{description}</div>
        ) : null}
      </div>
      {actions}
    </Card>
  );
}

/** Figma `card-profile` — `style` subtle / white / outlined. 320 wide, padding 12, radius 12. */
function CardProfile({
  avatar,
  name,
  identifier,
  details,
  style = "subtle",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "style"> & {
  avatar?: React.ReactNode;
  name: React.ReactNode;
  identifier?: React.ReactNode;
  details?: { label: React.ReactNode; value: React.ReactNode }[];
  style?: "subtle" | "white" | "outlined";
}) {
  return (
    <div
      data-slot="card-profile"
      data-style={style}
      className={cn(
        "flex w-[320px] flex-col gap-3 rounded-md p-3",
        style === "subtle"
          ? "bg-[var(--cds-on-surface-subtle)]"
          : "bg-[var(--cds-on-surface-default)]",
        style === "outlined" &&
          "ring-1 ring-inset ring-[var(--cds-border-default)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        {avatar}
        <div className="min-w-0 flex-1">
          <div className="truncate text-base leading-6 font-semibold text-[var(--cds-content-primary)]">
            {name}
          </div>
          {identifier ? (
            <div className="truncate text-xs leading-4 text-[var(--cds-content-secondary)]">
              {identifier}
            </div>
          ) : null}
        </div>
      </div>
      {details?.length ? (
        <div className="flex gap-1">
          {details.map((d, i) => (
            <div key={i} className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="text-xs leading-4 font-medium text-[var(--cds-content-secondary)]">
                {d.label}
              </div>
              <div className="text-sm leading-5 font-medium text-[var(--cds-content-primary)]">
                {d.value}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Figma `card-metric` — `status` normal / abnormal (error fill, warning icon, error value). 90×56. */
function CardMetric({
  label,
  unit,
  value,
  status = "normal",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  label: React.ReactNode;
  unit?: React.ReactNode;
  value: React.ReactNode;
  status?: "normal" | "abnormal";
}) {
  const abnormal = status === "abnormal";
  return (
    <div
      data-slot="card-metric"
      data-status={status}
      className={cn(
        "flex h-14 w-[90px] flex-col gap-1 rounded-md p-2",
        abnormal
          ? "bg-[var(--cds-status-error-on-surface-subtle)]"
          : "bg-[var(--cds-on-surface-subtle)]",
        className
      )}
      {...props}
    >
      <div className="flex justify-between gap-1 text-xs leading-4 font-medium">
        <span className="text-[var(--cds-content-secondary)]">{label}</span>
        {unit ? (
          <span className="text-[var(--cds-content-disabled)]">{unit}</span>
        ) : null}
      </div>
      <div className="flex items-center gap-1 text-sm leading-5 font-medium">
        {abnormal ? (
          <WarningRounded className="text-[var(--cds-status-error-content-default)]" />
        ) : null}
        <span
          className={
            abnormal
              ? "text-[var(--cds-status-error-content-default)]"
              : "text-[var(--cds-content-primary)]"
          }
        >
          {value}
        </span>
      </div>
    </div>
  );
}

export {
  CardHorizontal,
  CardMetric,
  CardProfile,
  CardSmallHorizontal,
  CardVertical,
};
export type { ContentCardProps };
