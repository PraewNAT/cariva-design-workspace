import { cn } from "cn";
import * as React from "react";
import { ChevronDownRounded } from "@/lib/app/components/app/icons";
import { Button } from "@/lib/app/components/ui/button";
import {
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/lib/app/components/ui/sidebar";
import {
  SidebarV2,
  SidebarV2Collapsible,
  SidebarV2Content,
  SidebarV2GroupLabel,
  SidebarV2Menu,
  SidebarV2MenuButton,
  SidebarV2MenuCount,
  SidebarV2MenuSub,
  SidebarV2MenuSubButton,
  SidebarV2MenuSubItem,
  SidebarV2MenuSwitch,
  SidebarV2Separator,
} from "@/lib/app/components/ui/sidebar-v2";
import carivaMark from "./assets/brand/cariva-mark.svg";
import carivaWordmark from "./assets/brand/cariva-wordmark.svg";

/**
 * Figma `sidebar-v2` assembled (docs/components/SIDEBAR-V2-FIGMA.md): logo and collapse button, menu
 * groups, then preferences, the main button and the account. Must sit inside `SidebarV2Provider`.
 *
 * Figma has no control for expanding the collapsed sidebar, so here the logo mark does it.
 */
export type AppSidebarV2SubItem = {
  label: string;
  href?: string;
  active?: boolean;
  count?: React.ReactNode;
};

export type AppSidebarV2Item = {
  label: string;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
  count?: React.ReactNode;
  /** Makes the row a setting with a switch instead of a link; `href`, `active` and `count` do not apply. */
  switch?: {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
  };
  children?: AppSidebarV2SubItem[];
  defaultOpen?: boolean;
};

export type AppSidebarV2Section = {
  label?: string;
  items: AppSidebarV2Item[];
};

/** Fades out, and leaves the tab order, while the sidebar is collapsed. */
const fadeClassName =
  "transition-[opacity,visibility] duration-200 ease-linear group-data-[collapsible=icon]:invisible group-data-[collapsible=icon]:opacity-0";

function ExpandableItem({
  item,
  collapsed,
}: {
  item: AppSidebarV2Item;
  collapsed: boolean;
}) {
  const { setOpen: setSidebarOpen } = useSidebar();
  const [open, setOpen] = React.useState(
    item.defaultOpen ?? Boolean(item.active)
  );
  const subId = React.useId();
  return (
    <SidebarMenuItem>
      <SidebarV2MenuButton
        isActive={item.active}
        disabled={item.disabled}
        tooltip={item.label}
        aria-expanded={open && !collapsed}
        aria-controls={subId}
        onClick={() => {
          // Collapsed rows have no room for sub items: open the sidebar first.
          if (collapsed) {
            setSidebarOpen(true);
            setOpen(true);
          } else {
            setOpen((value) => !value);
          }
        }}
      >
        {item.icon}
        <span>{item.label}</span>
        <ChevronDownRounded
          className={cn("transition-transform duration-200 ease-linear", open && "rotate-180")}
        />
      </SidebarV2MenuButton>
      <SidebarV2MenuSub id={subId} open={open}>
        {item.children?.map((child) => (
          <SidebarV2MenuSubItem key={child.label}>
            <SidebarV2MenuSubButton
              isActive={child.active}
              href={child.href ?? "#"}
              aria-current={child.active ? "page" : undefined}
            >
              <span>{child.label}</span>
              {child.count != null ? (
                <SidebarV2MenuCount>{child.count}</SidebarV2MenuCount>
              ) : null}
            </SidebarV2MenuSubButton>
          </SidebarV2MenuSubItem>
        ))}
      </SidebarV2MenuSub>
    </SidebarMenuItem>
  );
}

function AppSidebarV2({
  logoMark = <img src={carivaMark} alt="Cariva" className="size-7" />,
  logoText = <img src={carivaWordmark} alt="" className="h-7 w-auto max-w-none" />,
  sections,
  moreLabel,
  preferences,
  card,
  action,
  account,
  collapsible = "icon",
  ...props
}: Omit<React.ComponentProps<typeof SidebarV2>, "children"> & {
  /** Symbol that stays in place in both states, 28px. The Cariva one by default. */
  logoMark?: React.ReactNode;
  /** Name beside the symbol. It fades out while collapsed. */
  logoText?: React.ReactNode;
  sections: AppSidebarV2Section[];
  /** Text of the button that shows until the first scroll when menus are hidden below. */
  moreLabel?: string;
  /** Language and theme switches. Hidden while collapsed. */
  preferences?: React.ReactNode;
  /** Product content above the main button, such as `SidebarV2CreditCard`. Hidden while collapsed. */
  card?: React.ReactNode;
  action?: { label: string; icon: React.ReactNode; onClick?: () => void };
  account?: {
    name: string;
    detail?: string;
    avatar: React.ReactNode;
    /** Usually an icon button that opens the account menu. */
    menu?: React.ReactNode;
  };
}) {
  const { state, isMobile, toggleSidebar } = useSidebar();
  const collapsed =
    state === "collapsed" && !isMobile && collapsible === "icon";

  return (
    <SidebarV2 collapsible={collapsible} {...props}>
      <SidebarHeader className="relative min-h-8 flex-row items-center justify-between p-0 transition-[min-height] duration-200 ease-linear group-data-[collapsible=icon]:min-h-9">
        {/* One symbol for both states: it only moves with the panel's padding, like the menu icons. */}
        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap transition-[margin] duration-200 ease-linear group-data-[collapsible=icon]:ml-1.5">
          {logoMark}
          <div className={fadeClassName}>{logoText}</div>
        </div>
        {collapsible === "none" ? null : (
          <SidebarTrigger className={cn("ml-auto", fadeClassName)} />
        )}
        {collapsible === "icon" && !isMobile ? (
          // Lies over the symbol, which stays where it is.
          <button
            type="button"
            aria-label="Expand sidebar"
            aria-expanded={false}
            onClick={toggleSidebar}
            className="invisible absolute top-0 left-0.5 size-9 rounded-sm ring-[var(--cds-border-system)] outline-hidden ring-inset group-data-[collapsible=icon]:visible focus-visible:ring-2"
          />
        ) : null}
      </SidebarHeader>
      <SidebarV2Content moreLabel={moreLabel}>
        {sections.map((section, i) => (
          <React.Fragment key={section.label ?? i}>
            {i > 0 ? <SidebarV2Separator /> : null}
            <SidebarGroup className="p-0 transition-[padding] duration-200 ease-linear group-data-[collapsible=icon]:px-0.5">
              {section.label ? (
                <SidebarV2GroupLabel>{section.label}</SidebarV2GroupLabel>
              ) : null}
              <SidebarV2Menu aria-label={section.label}>
                {section.items.map((item) =>
                  item.children ? (
                    <ExpandableItem
                      key={item.label}
                      item={item}
                      collapsed={collapsed}
                    />
                  ) : item.switch ? (
                    <SidebarMenuItem key={item.label}>
                      <SidebarV2MenuSwitch
                        disabled={item.disabled}
                        tooltip={item.label}
                        checked={item.switch.checked}
                        defaultChecked={item.switch.defaultChecked}
                        onCheckedChange={item.switch.onCheckedChange}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </SidebarV2MenuSwitch>
                    </SidebarMenuItem>
                  ) : (
                    <SidebarMenuItem key={item.label}>
                      <SidebarV2MenuButton
                        isActive={item.active}
                        disabled={item.disabled}
                        tooltip={item.label}
                        onClick={item.onClick}
                        aria-current={item.active ? "page" : undefined}
                        render={
                          item.href && !item.disabled ? (
                            <a href={item.href} />
                          ) : undefined
                        }
                      >
                        {item.icon}
                        <span>{item.label}</span>
                        {item.count != null ? (
                          <SidebarV2MenuCount>{item.count}</SidebarV2MenuCount>
                        ) : null}
                      </SidebarV2MenuButton>
                    </SidebarMenuItem>
                  )
                )}
              </SidebarV2Menu>
            </SidebarGroup>
          </React.Fragment>
        ))}
      </SidebarV2Content>
      {preferences || card || action || account ? (
        <SidebarFooter className="w-full gap-3 p-0">
          {preferences ? (
            <SidebarV2Collapsible className="group-data-[collapsible=icon]:-mb-3">
              <div className="flex items-center gap-3 border-t border-[var(--cds-border-default)] pt-3">
                {preferences}
              </div>
            </SidebarV2Collapsible>
          ) : null}
          {card ? (
            <SidebarV2Collapsible className="group-data-[collapsible=icon]:-mb-3">
              {card}
            </SidebarV2Collapsible>
          ) : null}
          {action ? (
            <Button
              onClick={action.onClick}
              className="w-full overflow-hidden duration-200 ease-linear group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:px-2"
            >
              {action.icon}
              <span className="grid min-w-0 grid-cols-[1fr] transition-[grid-template-columns,opacity] duration-200 ease-linear group-data-[collapsible=icon]:grid-cols-[0fr] group-data-[collapsible=icon]:opacity-0">
                <span className="min-w-0 truncate">{action.label}</span>
              </span>
            </Button>
          ) : null}
          {account ? (
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex min-w-0 shrink-0 justify-center transition-[min-width] duration-200 ease-linear group-data-[collapsible=icon]:min-w-10">
                {account.avatar}
              </div>
              <div className="grid min-w-0 flex-1 grid-cols-1 grid-rows-[1fr] transition-[grid-template-rows,opacity,visibility] duration-200 ease-linear group-data-[collapsible=icon]:invisible group-data-[collapsible=icon]:grid-rows-[0fr] group-data-[collapsible=icon]:opacity-0">
                <div className="min-h-0 min-w-0 overflow-hidden">
                  <p className="truncate text-sm leading-5 font-medium text-[var(--cds-content-primary)]">
                    {account.name}
                  </p>
                  {account.detail ? (
                    <p className="truncate text-xs leading-4 text-[var(--cds-content-placeholder)]">
                      {account.detail}
                    </p>
                  ) : null}
                </div>
              </div>
              {account.menu ? (
                <div className={cn("shrink-0", fadeClassName)}>
                  {account.menu}
                </div>
              ) : null}
            </div>
          ) : null}
        </SidebarFooter>
      ) : null}
    </SidebarV2>
  );
}

export { AppSidebarV2 };
