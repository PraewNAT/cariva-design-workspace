import { cn } from "cn";
import * as React from "react";
import { ChevronDownRounded } from "@/lib/app/components/app/icons";
import { Button } from "@/lib/app/components/ui/button";
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/lib/app/components/ui/sidebar";
import {
  SidebarV2,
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
        aria-controls={open ? subId : undefined}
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
          className={cn("transition-transform", open && "rotate-180")}
        />
      </SidebarV2MenuButton>
      {open ? (
        <SidebarV2MenuSub id={subId}>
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
      ) : null}
    </SidebarMenuItem>
  );
}

function AppSidebarV2({
  logo,
  logoMark,
  sections,
  preferences,
  card,
  action,
  account,
  collapsible = "icon",
  ...props
}: Omit<React.ComponentProps<typeof SidebarV2>, "children"> & {
  /** Full logo, shown while expanded. */
  logo: React.ReactNode;
  /** Square mark, shown while collapsed. */
  logoMark: React.ReactNode;
  sections: AppSidebarV2Section[];
  /** Language and theme switches. Hidden while collapsed. */
  preferences?: React.ReactNode;
  /** Product content above the main button, such as a credit card. Hidden while collapsed. */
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
      <SidebarHeader className="flex-row items-center justify-between p-0">
        {collapsed ? (
          <button
            type="button"
            aria-label="Expand sidebar"
            aria-expanded={false}
            onClick={toggleSidebar}
            className="flex size-9 items-center justify-center rounded-sm ring-[var(--cds-border-system)] outline-hidden ring-inset focus-visible:ring-2"
          >
            {logoMark}
          </button>
        ) : (
          <>
            {logo}
            {collapsible === "none" ? null : (
              <SidebarTrigger className="ml-auto" />
            )}
          </>
        )}
      </SidebarHeader>
      <SidebarContent className="w-full gap-3">
        {sections.map((section, i) => (
          <React.Fragment key={section.label ?? i}>
            {i > 0 ? <SidebarV2Separator /> : null}
            <SidebarGroup className="p-0 group-data-[collapsible=icon]:items-center">
              {section.label ? (
                <SidebarV2GroupLabel>{section.label}</SidebarV2GroupLabel>
              ) : null}
              <SidebarV2Menu
                aria-label={section.label}
                className="group-data-[collapsible=icon]:w-auto"
              >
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
      </SidebarContent>
      {preferences || card || action || account ? (
        <SidebarFooter className="w-full gap-3 p-0 group-data-[collapsible=icon]:items-center">
          {preferences && !collapsed ? (
            <div className="flex items-center gap-3 border-t border-[var(--cds-border-default)] pt-3">
              {preferences}
            </div>
          ) : null}
          {collapsed ? null : card}
          {action ? (
            <Button
              size={collapsed ? "icon" : "default"}
              aria-label={collapsed ? action.label : undefined}
              onClick={action.onClick}
              className={collapsed ? undefined : "w-full"}
            >
              {action.icon}
              {collapsed ? null : action.label}
            </Button>
          ) : null}
          {account ? (
            <div className="flex min-w-0 items-center gap-2">
              {account.avatar}
              {collapsed ? null : (
                <>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm leading-5 font-medium text-[var(--cds-content-primary)]">
                      {account.name}
                    </p>
                    {account.detail ? (
                      <p className="truncate text-xs leading-4 text-[var(--cds-content-placeholder)]">
                        {account.detail}
                      </p>
                    ) : null}
                  </div>
                  {account.menu}
                </>
              )}
            </div>
          ) : null}
        </SidebarFooter>
      ) : null}
    </SidebarV2>
  );
}

export { AppSidebarV2 };
