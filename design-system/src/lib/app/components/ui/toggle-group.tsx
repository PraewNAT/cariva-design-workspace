"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import * as React from "react";

import { toggleVariants } from "@/lib/app/components/ui/toggle";

/**
 * Figma `toggle-group` (`crv-toggle-group-new`): items 8px apart, horizontal or vertical, appearance
 * default or outline. `variant="segmented"` is the Figma segmented look (as in `language-switcher`):
 * the items sit on a `on-surface/subtle` pill rail with 4px padding and gap. `variant="joined"` is Figma
 * `toggle-button-group` (`crv-toggle-group`): cells share one 1px `border/default` inset frame (radius 8, drawn inside so the group is exactly as tall as its cells) and
 * are divided by 1px lines; `variant="pill"` is Figma `toggle-group-pill` on the Switch page (7441:380): capsules
 * on a `bg/subtle` rail, `size` sm | default | lg = 32 / 40 / 48 high, and one item always stays selected.
 * The pill fill is one shape that slides to the selected item, like the Switch thumb.
 * `joined` takes `size` xs | sm | default | lg (Figma xSmall | small | medium | large).
 */
const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    orientation: "horizontal" | "vertical";
    /** The group draws one sliding fill, so items leave theirs out. */
    sliding: boolean;
  }
>({
  variant: "default",
  size: "default",
  orientation: "horizontal",
  sliding: false,
});

/** The pill's fill: follows the pressed item. It slides on a change of selection and jumps on load or resize. */
function PillIndicator() {
  const ref = React.useRef<HTMLSpanElement>(null);
  React.useLayoutEffect(() => {
    const fill = ref.current;
    const rail = fill?.parentElement;
    if (!fill || !rail) return;
    let shown = false;
    let placed = "";
    const place = (slide: boolean) => {
      const item = rail.querySelector<HTMLElement>(
        '[data-slot="toggle-group-item"][data-pressed]'
      );
      const spot = item
        ? [item.offsetLeft, item.offsetTop, item.offsetWidth, item.offsetHeight].join()
        : "";
      // A resize report that moves nothing must not cut a slide short.
      if (!slide && spot && spot === placed) return;
      placed = spot;
      fill.style.transitionDuration = slide && shown ? "" : "0s";
      shown = Boolean(item);
      fill.style.opacity = !item ? "0" : "disabled" in item.dataset ? "0.5" : "1";
      if (!item) return;
      fill.style.width = `${item.offsetWidth}px`;
      fill.style.height = `${item.offsetHeight}px`;
      fill.style.transform = `translate(${item.offsetLeft}px, ${item.offsetTop}px)`;
    };
    place(false);
    const resize = new ResizeObserver(() => place(false));
    resize.observe(rail);
    const change = new MutationObserver(() => place(true));
    change.observe(rail, {
      attributes: true,
      attributeFilter: ["data-pressed", "data-disabled"],
      childList: true,
      subtree: true,
    });
    return () => {
      resize.disconnect();
      change.disconnect();
    };
  }, []);
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="toggle-group-indicator"
      className="pointer-events-none absolute top-0 left-0 rounded-full bg-[var(--cds-brand-primary-on-surface-default)] opacity-0 shadow-[var(--cds-shadow-sm)] transition-[transform,width,height] motion-reduce:transition-none"
    />
  );
}

function ToggleGroup({
  className,
  variant = "default",
  size = "default",
  orientation = "horizontal",
  children,
  onValueChange,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    orientation?: "horizontal" | "vertical";
  }) {
  const sliding = variant === "pill" && !props.multiple;
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-orientation={orientation}
      orientation={orientation}
      onValueChange={(value, details) => {
        // A pill switches between values, so pressing the selected one must not clear it.
        if (sliding && value.length === 0) {
          details.cancel();
          return;
        }
        onValueChange?.(value, details);
      }}
      className={cn(
        "flex w-fit",
        orientation === "vertical" ? "flex-col" : "flex-row",
        variant === "segmented"
          ? "items-center gap-1 rounded-full bg-[var(--cds-on-surface-subtle)] p-1"
          : variant === "joined"
          ? "overflow-hidden rounded-sm ring-1 ring-inset ring-[var(--cds-border-default)]"
          : variant === "pill"
          ? "relative rounded-full bg-[var(--cds-bg-subtle)] p-1"
          : "gap-2",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size, orientation, sliding }}>
        {sliding && <PillIndicator />}
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
}

function ToggleGroupItem({
  className,
  children,
  ...props
}: TogglePrimitive.Props) {
  const { variant, size, orientation, sliding } = React.useContext(ToggleGroupContext);
  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={variant}
      className={cn(
        toggleVariants({
          variant,
          size: variant === "joined" || variant === "pill" ? size : undefined,
        }),
        variant === "joined" &&
          (orientation === "vertical"
            ? "not-first:border-t not-first:border-[var(--cds-border-default)]"
            : "not-first:border-l not-first:border-[var(--cds-border-default)]"),
        sliding && "relative data-pressed:bg-transparent data-pressed:shadow-none",
        className
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  );
}

/** Figma segmented look: `ToggleGroup variant="segmented"` that always keeps one item selected. */
function SegmentedControl(
  props: Omit<React.ComponentProps<typeof ToggleGroup>, "variant">
) {
  return <ToggleGroup variant="segmented" {...props} />;
}

export { SegmentedControl, ToggleGroup, ToggleGroupItem };
