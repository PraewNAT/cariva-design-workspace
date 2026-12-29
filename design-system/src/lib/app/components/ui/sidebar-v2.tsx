import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import * as React from "react";

import {
  Sidebar,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarProvider,
  SidebarSeparator,
  useSidebar,
} from "@/lib/app/components/ui/sidebar";
import { Switch } from "@/lib/app/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/lib/app/components/ui/tooltip";

/**
 * Figma page "Sidebar V.2" (docs/components/SIDEBAR-V2-FIGMA.md). Only the look is new: open/collapse,
 * the Cmd/Ctrl+B shortcut, the mobile sheet and tooltips all come from `ui/sidebar`, so use
 * `useSidebar`, `SidebarTrigger`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`
 * and `SidebarMenuItem` from there.
 *
 * V.1 stays untouched while its screens are migrated one by one. Once nothing uses V.1 the DS manager
 * removes it and these parts take over the plain `Sidebar*` names.
 */

/** Figma `sidebar-v2` widths: 280 expanded, 64 collapsed. */
const SIDEBAR_V2_WIDTH = "17.5rem";
const SIDEBAR_V2_WIDTH_ICON = "4rem";

/**
 * Figma `nav-item`: 36 high, radius 8, padding 8, gap 8, label/medium. hover, pressed and focusVisible
 * are CSS states. The focus ring is inset because the sidebar clips anything outside a row.
 */
const rowClassName = cn(
  "min-h-9 gap-2 rounded-sm p-2 text-sm leading-5 font-medium text-[var(--cds-content-secondary)] ring-[var(--cds-border-system)] outline-hidden ring-inset focus-visible:ring-2",
  "hover:bg-[var(--cds-on-surface-action-hover)] active:bg-[var(--cds-on-surface-action-pressed)]",
  "data-active:bg-[var(--cds-on-surface-action-selected)] data-active:text-[var(--cds-brand-primary-content-default)]",
  "[&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-[var(--cds-content-secondary)] data-active:[&_svg]:text-[var(--cds-content-secondary)] data-active:[&>svg:first-child]:text-[var(--cds-brand-primary-content-default)]",
  "disabled:text-[var(--cds-content-disabled)] disabled:[&_svg]:text-[var(--cds-content-disabled)] aria-disabled:text-[var(--cds-content-disabled)] aria-disabled:[&_svg]:text-[var(--cds-content-disabled)]",
  // The label is the first span and takes the free space; a count or a trailing icon follows it.
  "[&>span:first-of-type]:min-w-0 [&>span:first-of-type]:flex-1 [&>span:first-of-type]:truncate"
);

function SidebarV2Provider({
  style,
  ...props
}: React.ComponentProps<typeof SidebarProvider>) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": SIDEBAR_V2_WIDTH,
          "--sidebar-width-icon": SIDEBAR_V2_WIDTH_ICON,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    />
  );
}

/** Figma `sidebar-v2`: `collapsed` is the provider's `open` state with `collapsible="icon"`. */
function SidebarV2({
  collapsible = "icon",
  className,
  children,
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      collapsible={collapsible}
      className={cn(
        "border-[var(--cds-border-default)]",
        collapsible === "none" && "border-r",
        className
      )}
      {...props}
    >
      {/* The mobile sheet keeps its own 16px padding, so the panel covers it instead of sitting inside. */}
      <div
        data-slot="sidebar-v2"
        className="in-data-[mobile=true]:absolute in-data-[mobile=true]:inset-0 flex size-full min-h-0 flex-col gap-3 bg-[var(--cds-on-surface-subtle)] p-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-3"
      >
        {children}
      </div>
    </Sidebar>
  );
}

function SidebarV2GroupLabel({
  className,
  ...props
}: React.ComponentProps<typeof SidebarGroupLabel>) {
  return (
    <SidebarGroupLabel
      className={cn(
        "mb-0.5 h-auto rounded-none px-2 leading-[18px] text-[var(--cds-content-placeholder)] group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  );
}

function SidebarV2Separator({
  className,
  ...props
}: React.ComponentProps<typeof SidebarSeparator>) {
  return (
    <SidebarSeparator
      className={cn("mx-0 bg-[var(--cds-border-default)]", className)}
      {...props}
    />
  );
}

function SidebarV2Menu({
  className,
  ...props
}: React.ComponentProps<typeof SidebarMenu>) {
  return <SidebarMenu className={cn("gap-0.5", className)} {...props} />;
}

function SidebarV2MenuButton({
  className,
  disabled,
  tooltip,
  ...props
}: Omit<React.ComponentProps<typeof SidebarMenuButton>, "size" | "variant">) {
  return (
    <SidebarMenuButton
      className={cn(
        rowClassName,
        "h-9 group-data-[collapsible=icon]:size-9!",
        className
      )}
      disabled={disabled}
      // Base UI's tooltip trigger takes `disabled` for itself, which would leave the row clickable.
      tooltip={disabled ? undefined : tooltip}
      {...props}
    />
  );
}

/**
 * Figma `nav-item` with `showSwitch`: a setting that turns on and off in place. The row is a label, not a
 * button, so the whole row toggles the one switch inside it. Collapsed there is no room for the track:
 * the switch covers the icon invisibly and the icon turns brand while on.
 */
function SidebarV2MenuSwitch({
  children,
  className,
  tooltip,
  disabled,
  ...props
}: Omit<React.ComponentProps<typeof Switch>, "size" | "children" | "className"> & {
  children: React.ReactNode;
  className?: string;
  tooltip?: string;
}) {
  const { isMobile, state } = useSidebar();
  const row = (
    <label
      data-slot="sidebar-v2-menu-switch"
      className={cn(
        "relative flex h-9 w-full cursor-pointer items-center overflow-hidden text-left",
        rowClassName,
        "has-focus-visible:ring-2 group-data-[collapsible=icon]:size-9 group-data-[collapsible=icon]:has-data-checked:[&>svg:first-child]:text-[var(--cds-brand-primary-content-default)]",
        disabled &&
          "pointer-events-none text-[var(--cds-content-disabled)] [&_svg]:text-[var(--cds-content-disabled)]",
        className
      )}
    >
      {children}
      <Switch
        size="sm"
        disabled={disabled}
        // The row draws the focus ring, as in Figma `nav-item`.
        className="focus-visible:outline-none group-data-[collapsible=icon]:absolute group-data-[collapsible=icon]:inset-0 group-data-[collapsible=icon]:opacity-0"
        {...props}
      />
    </label>
  );
  if (!tooltip) return row;
  return (
    <Tooltip>
      <TooltipTrigger render={row} />
      <TooltipContent
        side="right"
        align="center"
        hidden={state !== "collapsed" || isMobile}
      >
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
}

/** Figma `count`: a number at the end of a row, placed after the label. */
function SidebarV2MenuCount({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="sidebar-v2-menu-count"
      className={cn(
        "shrink-0 text-xs leading-4 font-normal text-[var(--cds-content-secondary)] tabular-nums group-disabled/menu-button:text-[var(--cds-content-disabled)] group-aria-disabled/menu-button:text-[var(--cds-content-disabled)]",
        className
      )}
      {...props}
    />
  );
}

function SidebarV2MenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-v2-menu-sub"
      className={cn(
        "mt-0.5 ml-4 flex min-w-0 flex-col group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  );
}

/** Figma `sidebar-sub-menu-item`: each row owns its 2px rail segment, which turns brand when active. */
function SidebarV2MenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-v2-menu-sub-item"
      className={cn(
        "relative pl-2.5 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-[var(--cds-border-default)] has-data-active:before:bg-[var(--cds-brand-primary-on-surface-default)]",
        className
      )}
      {...props}
    />
  );
}

function SidebarV2MenuSubButton({
  render,
  isActive = false,
  className,
  ...props
}: useRender.ComponentProps<"a"> &
  React.ComponentProps<"a"> & { isActive?: boolean }) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "group/menu-button flex w-full min-w-0 items-center text-left aria-disabled:pointer-events-none",
          rowClassName,
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "sidebar-v2-menu-sub-button",
      active: isActive,
    },
  });
}

export {
  SidebarV2,
  SidebarV2GroupLabel,
  SidebarV2Menu,
  SidebarV2MenuButton,
  SidebarV2MenuCount,
  SidebarV2MenuSub,
  SidebarV2MenuSubButton,
  SidebarV2MenuSubItem,
  SidebarV2MenuSwitch,
  SidebarV2Provider,
  SidebarV2Separator,
};
