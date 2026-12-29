import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { MoonIcon, SunIcon } from "lucide-react";
import { AppSidebarV2, type AppSidebarV2Section } from "../app/app-sidebar-v2";
import {
  AddRounded,
  CalendarTodayOutlined,
  ChevronDownRounded,
  DescriptionOutlined,
  GridViewRounded,
  LanguageRounded,
  MoreHorizRounded,
  ScienceOutlined,
  SettingsRounded,
} from "../app/icons";
import { Avatar, AvatarFallback } from "./avatar";
import { Button } from "./button";
import { SidebarContent, SidebarGroup, SidebarMenuItem, SidebarTrigger } from "./sidebar";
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
  SidebarV2Provider,
} from "./sidebar-v2";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

const meta = {
  id: "core-components-sidebar-v2",
  title: "Design Systems/Core/Components/Sidebar V.2",
  tags: ["autodocs"],
  component: SidebarV2,
  // Below 768px the sidebar becomes a sheet, so the desktop examples pin a desktop width.
  globals: { viewport: { value: "desktop1024" } },
  parameters: {
    viewport: {
      options: {
        desktop1024: {
          name: "Desktop 1024px",
          styles: { width: "1024px", height: "912px" },
          type: "desktop",
        },
        mobile390: {
          name: "Mobile 390px",
          styles: { width: "390px", height: "844px" },
          type: "mobile",
        },
      },
    },
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Sidebar รุ่นใหม่ตาม Figma หน้า Sidebar V.2 ใช้ระบบเปิด/ย่อ คีย์ลัด Cmd/Ctrl+B และ mobile ร่วมกับ Sidebar เดิม งานใหม่ให้ใช้ตัวนี้ ส่วนหน้าจอเดิมยังใช้ V.1 จนกว่าจะย้ายทีละหน้า",
      },
      source: {
        code: '<SidebarV2Provider><AppSidebarV2 logo={<Logo />} logoMark={<LogoMark />} sections={[{ label: "งานประจำวัน", items: [{ label: "ภาพรวม", icon: <GridViewRounded />, href: "/", active: true }] }]} /></SidebarV2Provider>',
        language: "tsx",
      },
    },
  },
} satisfies Meta<typeof SidebarV2>;
export default meta;
type Story = StoryObj<typeof meta>;

const sections: AppSidebarV2Section[] = [
  {
    label: "งานประจำวัน",
    items: [
      {
        label: "ผู้ป่วย",
        icon: <GridViewRounded />,
        active: true,
        children: [
          { label: "รอตรวจ", href: "#waiting", count: 9 },
          { label: "กำลังตรวจ", href: "#in-progress", active: true },
          { label: "ตรวจเสร็จแล้ว", href: "#done", count: 3 },
        ],
      },
      { label: "นัดหมาย", icon: <CalendarTodayOutlined />, href: "#appointments", count: 5 },
      { label: "ผลตรวจทางห้องปฏิบัติการและรังสีวิทยา", icon: <ScienceOutlined />, href: "#lab", count: 128 },
    ],
  },
  {
    label: "จัดการ",
    items: [
      { label: "รายงาน", icon: <DescriptionOutlined />, href: "#reports" },
      { label: "แปลอัตโนมัติ", icon: <LanguageRounded />, switch: { defaultChecked: true } },
      { label: "ตั้งค่า", icon: <SettingsRounded />, disabled: true },
    ],
  },
];

/** `contain` keeps the fixed sidebar inside the example instead of the whole page. */
function Example({
  defaultOpen,
  collapsible,
}: {
  defaultOpen?: boolean;
  collapsible?: "icon" | "none";
}) {
  return (
    <SidebarV2Provider
      defaultOpen={defaultOpen}
      className="h-[880px] min-h-0 [contain:layout]"
    >
      <AppSidebarV2
        className="h-full"
        collapsible={collapsible}
        logo={<span className="text-lg font-semibold">Cariva</span>}
        logoMark={<span className="text-lg font-semibold">C</span>}
        sections={sections}
        preferences={
          <>
            <ToggleGroup variant="pill" size="sm" aria-label="ภาษา" defaultValue={["th"]}>
              <ToggleGroupItem value="th">ไทย</ToggleGroupItem>
              <ToggleGroupItem value="en">EN</ToggleGroupItem>
            </ToggleGroup>
            <ToggleGroup variant="pill" size="sm" aria-label="ธีม" defaultValue={["light"]}>
              <ToggleGroupItem value="light" aria-label="สว่าง"><SunIcon /></ToggleGroupItem>
              <ToggleGroupItem value="dark" aria-label="มืด"><MoonIcon /></ToggleGroupItem>
            </ToggleGroup>
          </>
        }
        action={{ label: "เพิ่มผู้ป่วย", icon: <AddRounded /> }}
        account={{
          name: "พญ. กานดา ศรีสุข",
          detail: "อายุรกรรม วอร์ด 5A",
          avatar: <Avatar><AvatarFallback>กศ</AvatarFallback></Avatar>,
          menu: (
            <Button variant="ghost" color="secondary" size="icon-sm" aria-label="เมนูบัญชี">
              <MoreHorizRounded />
            </Button>
          ),
        }}
      />
      <div className="p-6">
        <SidebarTrigger className="md:hidden" />
      </div>
    </SidebarV2Provider>
  );
}

const get = (root: ParentNode, slot: string) =>
  root.querySelector(`[data-slot="${slot}"]`) as HTMLElement;
const token = (name: string) => {
  const probe = document.createElement("i");
  probe.style.color = `var(${name})`;
  document.body.append(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value;
};

export const Default: Story = {
  render: () => <Example />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const panel = get(canvasElement, "sidebar-v2");
    expect(get(canvasElement, "sidebar-container").offsetWidth).toBe(280);
    expect(getComputedStyle(panel).backgroundColor).toBe(token("--cds-on-surface-subtle"));
    expect(getComputedStyle(panel).padding).toBe("16px");
    expect(getComputedStyle(panel).rowGap).toBe("12px");

    const row = canvas.getByRole("button", { name: "ผู้ป่วย" });
    expect(row.offsetHeight).toBe(36);
    const rowStyle = getComputedStyle(row);
    expect(rowStyle.borderRadius).toBe("8px");
    expect(rowStyle.paddingLeft).toBe("8px");
    expect(rowStyle.columnGap).toBe("8px");
    expect(rowStyle.backgroundColor).toBe(token("--cds-on-surface-action-selected"));
    expect(rowStyle.color).toBe(token("--cds-brand-primary-content-default"));

    // Figma sub-menu: 16 indent, rows touch, the active row owns a brand rail segment.
    const items = canvasElement.querySelectorAll<HTMLElement>('[data-slot="sidebar-v2-menu-sub-item"]');
    expect(items.length).toBe(3);
    expect(getComputedStyle(get(canvasElement, "sidebar-v2-menu-sub")).marginLeft).toBe("16px");
    expect(items[1].offsetTop - items[0].offsetTop).toBe(36);
    expect(getComputedStyle(items[0], "::before").backgroundColor).toBe(token("--cds-border-default"));
    expect(getComputedStyle(items[1], "::before").backgroundColor).toBe(token("--cds-brand-primary-on-surface-default"));

    // A long label truncates and leaves its count visible.
    const long = canvas.getByRole("link", { name: /ผลตรวจ/ });
    const count = get(long, "sidebar-v2-menu-count");
    expect(count.getBoundingClientRect().right).toBeLessThanOrEqual(long.getBoundingClientRect().right - 8);

    await userEvent.click(row);
    expect(row).toHaveAttribute("aria-expanded", "false");
    expect(canvas.queryByText("รอตรวจ")).toBeNull();
    await userEvent.click(row);
    expect(canvas.getByRole("button", { name: "ตั้งค่า" })).toBeDisabled();
  },
};

export const Collapsed: Story = {
  render: () => <Example defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(get(canvasElement, "sidebar-container").offsetWidth).toBe(64);
    const row = canvas.getByRole("button", { name: "ผู้ป่วย" });
    expect([row.offsetWidth, row.offsetHeight]).toEqual([36, 36]);
    const add = canvas.getByRole("button", { name: "เพิ่มผู้ป่วย" });
    expect([add.offsetWidth, add.offsetHeight]).toEqual([40, 40]);
    expect(canvas.queryByRole("group", { name: "ภาษา" })).toBeNull();
  },
};

/** Collapse button, logo mark, shortcut, and an expandable row while collapsed. */
export const CollapseAndExpand: Story = {
  render: () => <Example />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const container = get(canvasElement, "sidebar-container");
    const width = (value: number) =>
      waitFor(() => expect(container.offsetWidth).toBe(value));
    await userEvent.click(get(canvasElement, "sidebar-trigger"));
    await width(64);
    await userEvent.click(canvas.getByRole("button", { name: "Expand sidebar" }));
    await width(280);
    await userEvent.keyboard("{Control>}b{/Control}");
    await width(64);
    await userEvent.click(canvas.getByRole("button", { name: "ผู้ป่วย" }));
    await width(280);
    expect(canvas.getByText("รอตรวจ")).toBeVisible();
  },
};

/** A row with a switch: the whole row toggles it, by mouse or keyboard, expanded or collapsed. */
export const MenuSwitch: Story = {
  render: () => (
    <div className="flex gap-6">
      {[true, false].map((open) => (
        <SidebarV2Provider
          key={String(open)}
          open={open}
          className={`h-48 min-h-0 [contain:layout] ${open ? "w-72" : "w-16"}`}
        >
          <SidebarV2 className="h-full" data-testid={open ? "expanded" : "collapsed"}>
            <SidebarV2Menu>
              {(["เปิด", "ปิด", "ใช้ไม่ได้"] as const).map((name) => (
                <SidebarMenuItem key={name}>
                  <SidebarV2MenuSwitch
                    tooltip={name}
                    defaultChecked={name === "เปิด"}
                    disabled={name === "ใช้ไม่ได้"}
                  >
                    <LanguageRounded />
                    <span>{name}</span>
                  </SidebarV2MenuSwitch>
                </SidebarMenuItem>
              ))}
            </SidebarV2Menu>
          </SidebarV2>
        </SidebarV2Provider>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const wide = within(canvas.getByTestId("expanded"));
    const off = wide.getByRole("switch", { name: "ปิด" });
    const row = off.closest("label") as HTMLElement;
    expect(row.offsetHeight).toBe(36);
    expect([off.offsetWidth, off.offsetHeight]).toEqual([36, 20]);
    expect(row.getBoundingClientRect().right - off.getBoundingClientRect().right).toBe(8);
    await userEvent.click(wide.getByText("ปิด"));
    expect(off).toBeChecked();
    await userEvent.click(off);
    expect(off).not.toBeChecked();
    off.focus();
    await userEvent.keyboard(" ");
    expect(off).toBeChecked();
    // A browser window that is not in front draws no focus ring.
    if (document.hasFocus()) expect(getComputedStyle(row).boxShadow).toContain("inset");
    expect(getComputedStyle(off).outlineStyle).toBe("none"); // one ring, on the row
    off.blur();
    const disabled = wide.getByRole("switch", { name: "ใช้ไม่ได้" });
    expect(disabled).toHaveAttribute("aria-disabled", "true");
    expect(getComputedStyle(disabled.closest("label")!).color).toBe(token("--cds-content-disabled"));

    const icon = within(canvas.getByTestId("collapsed")).getByRole("switch", { name: "ปิด" });
    const iconRow = icon.closest("label") as HTMLElement;
    expect([iconRow.offsetWidth, iconRow.offsetHeight]).toEqual([36, 36]);
    await userEvent.click(iconRow);
    expect(icon).toBeChecked();
    expect(getComputedStyle(iconRow.querySelector("svg")!).color).toBe(token("--cds-brand-primary-content-default"));
  },
};

/** Row states. Hover and pressed are CSS, so point at a row to see them. */
export const MenuStates: Story = {
  render: () => (
    <SidebarV2Provider className="min-h-0 w-auto">
      <SidebarV2 collapsible="none">
        <SidebarContent>
          <SidebarGroup className="p-0">
            <SidebarV2GroupLabel>สถานะของเมนู</SidebarV2GroupLabel>
            <SidebarV2Menu>
              {(["Default", "Active", "Disabled"] as const).map((name) => (
                <SidebarMenuItem key={name}>
                  <SidebarV2MenuButton isActive={name === "Active"} disabled={name === "Disabled"}>
                    <GridViewRounded />
                    <span>{name}</span>
                    <SidebarV2MenuCount>12</SidebarV2MenuCount>
                    <ChevronDownRounded />
                  </SidebarV2MenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarV2Menu>
            <SidebarV2MenuSub>
              {(["Sub default", "Sub active", "Sub disabled"] as const).map((name) => (
                <SidebarV2MenuSubItem key={name}>
                  <SidebarV2MenuSubButton
                    href={name === "Sub disabled" ? undefined : "#sub"}
                    isActive={name === "Sub active"}
                    aria-disabled={name === "Sub disabled" || undefined}
                  >
                    <GridViewRounded />
                    <span>{name}</span>
                    <SidebarV2MenuCount>3</SidebarV2MenuCount>
                  </SidebarV2MenuSubButton>
                </SidebarV2MenuSubItem>
              ))}
            </SidebarV2MenuSub>
          </SidebarGroup>
        </SidebarContent>
      </SidebarV2>
    </SidebarV2Provider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const active = canvas.getByRole("button", { name: /^Active/ });
    const disabled = canvas.getByRole("button", { name: /^Disabled/ });
    const secondary = token("--cds-content-secondary");
    const brand = token("--cds-brand-primary-content-default");
    const off = token("--cds-content-disabled");
    const [icon, chevron] = active.querySelectorAll("svg");
    expect(getComputedStyle(icon).color).toBe(brand);
    expect(getComputedStyle(chevron).color).toBe(secondary);
    expect(getComputedStyle(get(active, "sidebar-v2-menu-count")).color).toBe(secondary);
    expect(getComputedStyle(disabled).color).toBe(off);
    expect(getComputedStyle(get(disabled, "sidebar-v2-menu-count")).color).toBe(off);
    const subDisabled = canvas.getByText("Sub disabled").parentElement!;
    expect(getComputedStyle(subDisabled).color).toBe(off);
    expect(getComputedStyle(get(subDisabled, "sidebar-v2-menu-count")).color).toBe(off);

    await userEvent.tab();
    const focused = canvas.getByRole("button", { name: /^Default/ });
    expect(focused).toHaveFocus();
    if (document.hasFocus()) {
      expect(getComputedStyle(focused).boxShadow).toContain("inset");
      expect(getComputedStyle(focused).boxShadow).toContain(token("--cds-border-system"));
    }
    focused.blur();
  },
};

export const Mobile: Story = {
  globals: { viewport: { value: "mobile390" } },
  render: () => <Example />,
  play: async ({ canvasElement }) => {
    expect(window.innerWidth).toBeLessThan(768);
    await userEvent.click(get(canvasElement, "sidebar-trigger"));
    const page = within(document.body);
    const dialog = await page.findByRole("dialog");
    await waitFor(() => expect(within(dialog).getByText("รอตรวจ")).toBeVisible());
    // The panel fills the sheet: no white frame around it.
    expect(get(dialog, "sidebar-v2").offsetHeight).toBe(dialog.clientHeight);
    expect(get(dialog, "sidebar-v2").offsetWidth).toBe(dialog.clientWidth);
  },
};
