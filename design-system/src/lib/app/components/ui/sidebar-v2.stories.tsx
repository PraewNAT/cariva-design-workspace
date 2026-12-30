import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import {
  BedDoubleIcon,
  Building2Icon,
  ChartColumnIcon,
  ClipboardListIcon,
  FileTextIcon,
  FlaskConicalIcon,
  HeartPulseIcon,
  LifeBuoyIcon,
  MessageSquareIcon,
  MicIcon,
  MoonIcon,
  PillIcon,
  ReceiptTextIcon,
  ScanLineIcon,
  SettingsIcon,
  StethoscopeIcon,
  SunIcon,
  UsersIcon,
} from "lucide-react";
import { AppSidebarV2, type AppSidebarV2Section } from "../app/app-sidebar-v2";
import { SidebarV2CreditCard } from "../app/sidebar-v2-credit-card";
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
import { SidebarGroup, SidebarMenuItem, SidebarTrigger } from "./sidebar";
import {
  SidebarV2,
  SidebarV2Content,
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
        code: '<SidebarV2Provider><AppSidebarV2 sections={[{ label: "งานประจำวัน", items: [{ label: "ภาพรวม", icon: <GridViewRounded />, href: "/", active: true }] }]} /></SidebarV2Provider>',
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

/** Mock content: many groups and sub menus, like the shadcn sidebar example. */
const manySections: AppSidebarV2Section[] = [
  {
    label: "งานประจำวัน",
    items: [
      {
        label: "ผู้ป่วยนอก",
        icon: <StethoscopeIcon />,
        active: true,
        children: [
          { label: "คัดกรอง", href: "#triage", count: 4 },
          { label: "รอตรวจ", href: "#opd-waiting", active: true, count: 12 },
          { label: "กำลังตรวจ", href: "#opd-in-progress", count: 3 },
          { label: "ตรวจเสร็จแล้ว", href: "#opd-done" },
        ],
      },
      {
        label: "ผู้ป่วยใน",
        icon: <BedDoubleIcon />,
        children: [
          { label: "อายุรกรรม วอร์ด 5A", href: "#ward-5a", count: 18 },
          { label: "ศัลยกรรม วอร์ด 6B", href: "#ward-6b", count: 21 },
          { label: "ผู้ป่วยวิกฤต", href: "#icu", count: 6 },
        ],
      },
      { label: "นัดหมาย", icon: <CalendarTodayOutlined />, href: "#many-appointments", count: 28 },
      { label: "ข้อความ", icon: <MessageSquareIcon />, href: "#messages", count: 2 },
    ],
  },
  {
    label: "การรักษา",
    items: [
      {
        label: "ผลตรวจทางห้องปฏิบัติการ",
        icon: <FlaskConicalIcon />,
        children: [
          { label: "รอผล", href: "#lab-pending", count: 7 },
          { label: "ผลผิดปกติ", href: "#lab-abnormal", count: 2 },
          { label: "ประวัติผลตรวจ", href: "#lab-history" },
        ],
      },
      { label: "ภาพรังสี", icon: <ScanLineIcon />, href: "#imaging" },
      {
        label: "ใบสั่งยา",
        icon: <PillIcon />,
        children: [
          { label: "รอจ่ายยา", href: "#rx-pending", count: 9 },
          { label: "ยาที่ใช้ประจำ", href: "#rx-regular" },
        ],
      },
      { label: "สัญญาณชีพ", icon: <HeartPulseIcon />, href: "#vitals" },
      { label: "บันทึกเสียง", icon: <MicIcon />, href: "#voice" },
    ],
  },
  {
    label: "เอกสารและรายงาน",
    items: [
      {
        label: "เอกสาร",
        icon: <FileTextIcon />,
        children: [
          { label: "ใบรับรองแพทย์", href: "#certificates" },
          { label: "ใบส่งตัว", href: "#referrals" },
          { label: "แบบฟอร์มยินยอม", href: "#consents" },
        ],
      },
      { label: "แผนการรักษา", icon: <ClipboardListIcon />, href: "#plans" },
      { label: "สถิติ", icon: <ChartColumnIcon />, href: "#stats" },
      { label: "ค่าใช้จ่าย", icon: <ReceiptTextIcon />, href: "#billing" },
    ],
  },
  {
    label: "ระบบ",
    items: [
      { label: "ทีมแพทย์และพยาบาล", icon: <UsersIcon />, href: "#staff" },
      { label: "แผนก", icon: <Building2Icon />, href: "#departments" },
      { label: "แปลอัตโนมัติ", icon: <LanguageRounded />, switch: { defaultChecked: true } },
      {
        label: "ตั้งค่า",
        icon: <SettingsIcon />,
        children: [
          { label: "ทั่วไป", href: "#settings-general" },
          { label: "สิทธิ์การใช้งาน", href: "#settings-access" },
          { label: "การแจ้งเตือน", href: "#settings-alerts" },
        ],
      },
      { label: "ช่วยเหลือ", icon: <LifeBuoyIcon />, href: "#help" },
    ],
  },
];

/** `contain` keeps the fixed sidebar inside the example instead of the whole page. */
function Example({
  defaultOpen,
  collapsible,
  variant,
  items = sections,
}: {
  defaultOpen?: boolean;
  collapsible?: "icon" | "none";
  variant?: "sidebar" | "floating";
  items?: AppSidebarV2Section[];
}) {
  return (
    <SidebarV2Provider
      defaultOpen={defaultOpen}
      className="h-[880px] min-h-0 [contain:layout]"
    >
      <AppSidebarV2
        className="h-full"
        collapsible={collapsible}
        variant={variant}
        sections={items}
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
        card={
          <SidebarV2CreditCard
            balance={6500}
            total={10000}
            setting={{ label: "แนะนำ ICD อัตโนมัติ", defaultChecked: true }}
          />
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
    expect(getComputedStyle(panel).backgroundColor).toBe(token("--cds-bg-white"));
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
    await waitFor(() => expect(canvas.queryByRole("link", { name: /รอตรวจ/ })).toBeNull());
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

/** Figma `variant=floating`: 12 from the screen edge, radius 24, full border and shadow. The panel stays 280 / 64. */
export const Floating: Story = {
  render: () => <Example variant="floating" />,
  play: async ({ canvasElement }) => {
    const container = get(canvasElement, "sidebar-container");
    const panel = get(canvasElement, "sidebar-inner");
    const gap = get(canvasElement, "sidebar-gap");
    const frame = container.getBoundingClientRect();
    const box = panel.getBoundingClientRect();
    expect([box.left - frame.left, box.top - frame.top, frame.bottom - box.bottom, frame.right - box.right]).toEqual([12, 12, 12, 0]);
    expect([box.width, gap.offsetWidth]).toEqual([280, 292]);
    expect(getComputedStyle(panel).borderRadius).toBe("24px");
    expect(getComputedStyle(panel).boxShadow).toContain("30, 58, 138");
    await userEvent.click(get(canvasElement, "sidebar-trigger"));
    await waitFor(() => expect([panel.offsetWidth, gap.offsetWidth]).toEqual([64, 76]));
  },
};

export const FloatingCollapsed: Story = {
  render: () => <Example variant="floating" defaultOpen={false} />,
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
    await waitFor(() => expect(canvas.getByText("รอตรวจ")).toBeVisible());
  },
};

/** Collapsing moves as one: icons keep their place while the panel narrows, and hidden parts cannot be reached. */
export const SmoothCollapse: Story = {
  render: () => <Example />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const container = get(canvasElement, "sidebar-container");
    const icons = Array.from(canvasElement.querySelectorAll('[data-slot="sidebar-v2-menu"] > li > * > svg:first-child, [data-sidebar="menu"] > li > * > svg:first-child'));
    expect(icons.length).toBe(6);
    // The logo symbol is one element that keeps its place too.
    icons.push(canvas.getByRole("img", { name: "Cariva" }));
    const left = () => icons.map((icon) => icon.getBoundingClientRect().left - container.getBoundingClientRect().left);
    const start = left();
    for (const target of [64, 280]) {
      await userEvent.keyboard("{Control>}b{/Control}");
      // Every frame until the panel arrives, not only the two ends.
      for (let frame = 0; frame < 120 && container.offsetWidth !== target; frame++) {
        await new Promise(requestAnimationFrame);
        left().forEach((x, i) => expect(Math.abs(x - start[i])).toBeLessThanOrEqual(3));
      }
      expect(container.offsetWidth).toBe(target);
      if (target === 64) {
        await waitFor(() => expect(canvas.queryByRole("group", { name: "ภาษา" })).toBeNull());
        await waitFor(() => expect(canvas.queryByRole("link", { name: /รอตรวจ/ })).toBeNull());
        await waitFor(() => expect(canvas.queryByRole("button", { name: "เมนูบัญชี" })).toBeNull());
      }
    }
    await waitFor(() => expect(canvas.getByRole("group", { name: "ภาษา" })).toBeVisible());
    await waitFor(() => expect(canvas.queryByRole("button", { name: "Expand sidebar" })).toBeNull());
  },
};

/** Many groups and sub menus. Opening one slides the rows below it instead of jumping. */
export const ManyMenus: Story = {
  render: () => <Example items={manySections} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const row = canvas.getByRole("button", { name: "ผู้ป่วยใน" });
    const next = canvas.getByRole("link", { name: /นัดหมาย/ });
    const top = () => next.getBoundingClientRect().top - row.getBoundingClientRect().top;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const closed = top();
    expect(canvas.queryByRole("link", { name: /วอร์ด 5A/ })).toBeNull();
    // Three 36px rows and the 2px gap above them.
    for (const [expanded, target] of [["true", closed + 110], ["false", closed]] as const) {
      const from = top();
      const seen: number[] = [];
      const watch = setInterval(() => seen.push(top()), 10);
      await userEvent.click(row);
      expect(row).toHaveAttribute("aria-expanded", expanded);
      await waitFor(() => expect(Math.abs(top() - target)).toBeLessThan(1));
      clearInterval(watch);
      if (!reduced) expect(seen.some((y) => Math.abs(y - from) > 5 && Math.abs(y - target) > 5)).toBe(true);
    }
    await waitFor(() => expect(canvas.queryByRole("link", { name: /วอร์ด 5A/ })).toBeNull());

    // Collapsed, a menu taller than the panel still scrolls to its last icon.
    await userEvent.keyboard("{Control>}b{/Control}");
    await waitFor(() => expect(get(canvasElement, "sidebar-container").offsetWidth).toBe(64));
    const content = get(canvasElement, "sidebar-content");
    content.style.maxHeight = "400px";
    expect(getComputedStyle(content).overflowY).toBe("auto");
    content.scrollTop = content.scrollHeight;
    const last = canvas.getByRole("link", { name: "ช่วยเหลือ" }).getBoundingClientRect();
    expect(last.bottom).toBeLessThanOrEqual(content.getBoundingClientRect().bottom + 1);
    content.style.maxHeight = "";
    content.scrollTop = 0;
    await userEvent.keyboard("{Control>}b{/Control}");
    await waitFor(() => expect(get(canvasElement, "sidebar-container").offsetWidth).toBe(280));
  },
};

/**
 * More menus than fit: a button says so until the first scroll or press, then stays away until the page
 * loads again. Only a thin fade keeps showing that rows are left below.
 */
export const MoreMenus: Story = {
  render: () => <Example items={manySections} />,
  play: async ({ canvasElement }) => {
    const more = get(canvasElement, "sidebar-v2-more");
    const fade = get(canvasElement, "sidebar-v2-fade");
    const list = get(canvasElement, "sidebar-content");
    const settled = () =>
      new Promise((resolve) => list.addEventListener("scrollend", resolve, { once: true }));
    await waitFor(() => expect(more).toHaveAttribute("data-hint", "true"));

    const pressed = settled();
    await userEvent.click(within(more).getByRole("button", { name: "ดูเมนูเพิ่ม" }));
    await pressed;
    expect(list.scrollTop).toBeGreaterThan(4);
    // Gone and out of the tab order, with focus kept in the menu.
    await waitFor(() => expect(more).toHaveAttribute("data-hint", "false"));
    expect(more).toHaveAttribute("inert");
    expect(list).toHaveFocus();

    // At the end nothing covers the last row.
    const end = settled();
    list.scrollTop = list.scrollHeight;
    await end;
    await waitFor(() => expect(fade).toHaveAttribute("data-more", "false"));

    // Back at the top only the fade returns.
    const back = settled();
    list.scrollTop = 0;
    await back;
    await waitFor(() => expect(fade).toHaveAttribute("data-more", "true"));
    expect(more).toHaveAttribute("data-hint", "false");
  },
};

/** The same button in the floating sidebar, not pressed. */
export const MoreMenusFloating: Story = {
  render: () => <Example items={manySections} variant="floating" />,
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(get(canvasElement, "sidebar-v2-more")).toHaveAttribute("data-hint", "true")
    );
  },
};

/** On phones the sheet unmounts when it closes; once scrolled, the button does not come back with it. */
export const MoreMenusMobile: Story = {
  globals: { viewport: { value: "mobile390" } },
  render: () => <Example items={manySections} />,
  play: async ({ canvasElement }) => {
    const page = within(document.body);
    const trigger = get(canvasElement, "sidebar-trigger");
    await userEvent.click(trigger);
    let dialog = await page.findByRole("dialog");
    await waitFor(() => expect(get(dialog, "sidebar-v2-more")).toHaveAttribute("data-hint", "true"));
    get(dialog, "sidebar-content").scrollTop = 40;
    await waitFor(() => expect(get(dialog, "sidebar-v2-more")).toHaveAttribute("data-hint", "false"));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("dialog")).toBeNull());
    await userEvent.click(trigger);
    dialog = await page.findByRole("dialog");
    await waitFor(() => expect(get(dialog, "sidebar-v2-fade")).toHaveAttribute("data-more", "true"));
    expect(get(dialog, "sidebar-v2-more")).toHaveAttribute("data-hint", "false");
  },
};

/** Figma `credit-card`: the bar is the share of credit left, and the setting is optional. */
export const CreditCard: Story = {
  render: () => (
    <div className="grid w-[246px] gap-4">
      <SidebarV2CreditCard balance={6500} total={10000} setting={{ label: "แนะนำ ICD อัตโนมัติ", defaultChecked: true }} data-testid="setting" />
      <SidebarV2CreditCard balance={1200} total={10000} data-testid="plain" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("setting");
    const style = getComputedStyle(card);
    expect(card.offsetWidth).toBe(246);
    // The 0.5px border is drawn as 1px on a 1x screen, so measure inside it.
    expect(card.clientHeight).toBe(84);
    const probe = document.createElement("i");
    probe.style.boxShadow = "var(--cds-shadow-md)";
    document.body.append(probe);
    expect(style.boxShadow).toContain(getComputedStyle(probe).boxShadow);
    probe.remove();
    expect([style.padding, style.borderRadius, style.rowGap]).toEqual(["12px", "12px", "8px"]);
    expect(style.backgroundColor).toBe(token("--cds-on-surface-default"));
    expect(style.borderTopColor).toBe(token("--cds-border-default"));
    const bar = within(card).getByRole("progressbar", { name: "เครดิตคงเหลือ" });
    expect(bar).toHaveAttribute("aria-valuetext", "6,500/10,000");
    await waitFor(() => expect(get(bar, "progress-indicator").offsetWidth / get(bar, "progress-track").offsetWidth).toBeCloseTo(0.65, 2));
    // The whole row toggles the setting.
    const setting = within(card).getByRole("switch", { name: "แนะนำ ICD อัตโนมัติ" });
    await userEvent.click(within(card).getByText("แนะนำ ICD อัตโนมัติ"));
    expect(setting).toHaveAttribute("aria-checked", "false");
    await userEvent.click(setting);
    expect(setting).toHaveAttribute("aria-checked", "true");
    expect(within(canvas.getByTestId("plain")).queryByRole("switch")).toBeNull();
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
        <SidebarV2Content>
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
        </SidebarV2Content>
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
