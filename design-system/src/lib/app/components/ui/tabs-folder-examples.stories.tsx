import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { ClipboardListIcon, FileTextIcon, FlaskConicalIcon, HeartPulseIcon, LayoutDashboardIcon, PillIcon } from "lucide-react";
import { expect, waitFor, within } from "storybook/test";
import { Avatar, AvatarFallback } from "./avatar";
import { Button } from "./button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";
import { Tag } from "./tag";

/** Folder tabs with their content panel on whole screens. All data is invented. */
type Args = { size: "sm" | "default" | "lg"; panel: boolean; background: "subtle" | "sunken" | "white" };

const meta = {
  title: "Design Systems/Core/Components/Tabs Folder Examples",
  id: "core-components-tabs-folder-examples",
  parameters: { layout: "fullscreen" },
  args: { size: "default", panel: true, background: "sunken" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "default", "lg"], description: "ขนาดแท็บ มุมและระยะขอบของกล่องเปลี่ยนตาม" },
    panel: { control: "boolean", description: "มีกล่องเนื้อหาต่อจากแท็บ" },
    background: { control: "inline-radio", options: ["subtle", "sunken", "white"], description: "พื้นหลังของหน้า" },
  },
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

const backgrounds = {
  subtle: "bg-[var(--cds-on-surface-subtle)]",
  sunken: "bg-[var(--cds-on-surface-sunken)]",
  white: "bg-[var(--cds-on-surface-default)]",
};

type Item = { value: string; label: string; icon: ReactNode; badge?: number; content: ReactNode };

function FolderPanel({ items, label, size, panel }: { items: Item[]; label: string } & Pick<Args, "size" | "panel">) {
  return (
    <Tabs defaultValue={items[0].value}>
      <TabsList variant="folder" size={size} panel={panel} aria-label={label}>
        {items.map(({ value, label, icon, badge }) => (
          <TabsTrigger key={value} value={value} icon={icon} badge={badge}>{label}</TabsTrigger>
        ))}
      </TabsList>
      {items.map(({ value, content }) => <TabsContent key={value} value={value}>{content}</TabsContent>)}
    </Tabs>
  );
}

function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="grid min-w-0 gap-3">
      <div className="flex min-h-8 items-center justify-between gap-3">
        <h3 className="text-base leading-6 font-medium text-[var(--cds-content-primary)]">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function Facts({ rows, columns = false }: { rows: [string, string][]; columns?: boolean }) {
  return (
    <dl className={columns ? "grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4" : "grid gap-3"}>
      {rows.map(([name, value]) => (
        <div key={name} className="grid gap-0.5">
          <dt className="text-xs leading-4 text-[var(--cds-content-secondary)]">{name}</dt>
          <dd className="text-sm leading-5 text-[var(--cds-content-primary)]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function List({ rows }: { rows: [string, string][] }) {
  return (
    <ul className="grid divide-y divide-[var(--cds-border-default)]">
      {rows.map(([name, detail]) => (
        <li key={name} className="grid gap-0.5 py-3 first:pt-0 last:pb-0">
          <span className="text-sm leading-5 font-medium text-[var(--cds-content-primary)]">{name}</span>
          <span className="text-xs leading-4 text-[var(--cds-content-secondary)]">{detail}</span>
        </li>
      ))}
    </ul>
  );
}

const vitals: [string, string][] = [["ความดันโลหิต", "128/82 mmHg"], ["ชีพจร", "84 ครั้ง/นาที"], ["อุณหภูมิ", "37.2 °C"], ["ออกซิเจนในเลือด", "97%"]];
const labs: [string, string, string, boolean][] = [["เม็ดเลือดขาว (WBC)", "13,200 /µL", "4,500–11,000", true], ["CRP", "48 mg/L", "น้อยกว่า 5", true], ["Creatinine", "0.9 mg/dL", "0.6–1.2", false], ["Potassium", "4.1 mmol/L", "3.5–5.1", false]];
const orders: [string, string][] = [["Ceftriaxone 2 g IV", "วันละครั้ง · เริ่ม 30/12/2026"], ["Chest X-ray", "ซ้ำภายใน 48 ชั่วโมง"], ["วัดสัญญาณชีพ", "ทุก 4 ชั่วโมง"]];
const meds: [string, string][] = [["Paracetamol 500 mg", "1 เม็ด ทุก 6 ชั่วโมง เมื่อมีไข้"], ["Omeprazole 20 mg", "1 เม็ด ก่อนอาหารเช้า"]];
const notes: [string, string][] = [["บันทึกแรกรับ", "30/12/2026 · ไข้ ไอมีเสมหะ 3 วัน"], ["บันทึกความก้าวหน้า", "31/12/2026 · ไข้ลดลง หายใจสะดวกขึ้น"]];
const documents: [string, string][] = [["ใบยินยอมรับการรักษา", "ลงนามแล้ว 30/12/2026"], ["แบบประเมินแรกรับ", "รอพยาบาลตรวจ"]];

function LabTable() {
  return (
    <Table>
      <TableHeader><TableRow><TableHead>รายการ</TableHead><TableHead>ผล</TableHead><TableHead>ค่าปกติ</TableHead><TableHead>สถานะ</TableHead></TableRow></TableHeader>
      <TableBody>
        {labs.map(([name, value, range, high]) => (
          <TableRow key={name}><TableCell>{name}</TableCell><TableCell>{value}</TableCell><TableCell>{range}</TableCell><TableCell><Tag size="sm" variant={high ? "filled" : "outlined"} color={high ? "error" : "default"}>{high ? "สูง" : "ปกติ"}</Tag></TableCell></TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function items(compact: boolean): Item[] {
  return [
    { value: "overview", label: "ภาพรวม", icon: <LayoutDashboardIcon />, content: <div className="grid gap-6"><Section title="สัญญาณชีพล่าสุด"><Facts rows={vitals} columns /></Section><Section title="การวินิจฉัยและการแพ้ยา"><Facts rows={[["การวินิจฉัยหลัก", "ปอดอักเสบจากชุมชน"], ["แพ้ยา", "Penicillin"]]} /></Section></div> },
    { value: "lab", label: "ผลแล็บ", icon: <FlaskConicalIcon />, badge: 4, content: <Section title="ผลแล็บวันที่ 31/12/2026">{compact ? <List rows={labs.map(([name, value, range]) => [name, `${value} · ค่าปกติ ${range}`])} /> : <LabTable />}</Section> },
    { value: "orders", label: "คำสั่งแพทย์", icon: <ClipboardListIcon />, badge: 3, content: <Section title="คำสั่งที่ใช้อยู่" action={<Button size="sm" variant="outline">เพิ่มคำสั่ง</Button>}><List rows={orders} /></Section> },
    { value: "meds", label: "รายการยา", icon: <PillIcon />, badge: 2, content: <Section title="ยาที่ใช้อยู่"><List rows={meds} /></Section> },
    { value: "notes", label: "บันทึก", icon: <HeartPulseIcon />, content: <Section title="บันทึกการรักษา"><List rows={notes} /></Section> },
    { value: "docs", label: "เอกสาร", icon: <FileTextIcon />, content: <Section title="เอกสารของผู้ป่วย"><List rows={documents} /></Section> },
  ];
}

function Patient() {
  return (
    <header className="flex min-w-0 items-center gap-3">
      <Avatar><AvatarFallback>สม</AvatarFallback></Avatar>
      <div className="grid min-w-0 gap-0.5">
        <h2 className="truncate text-base leading-6 font-medium text-[var(--cds-content-primary)]">สมหญิง ตัวอย่าง</h2>
        <p className="truncate text-xs leading-4 text-[var(--cds-content-secondary)]">HN 000123 · หญิง 54 ปี · เตียง 12</p>
      </div>
    </header>
  );
}

// The stories render these by name: Storybook's code panel hangs when it has to print the tab contents as props.
function PatientScreen({ size, panel, background }: Args) {
  return (
    <main className={`min-h-screen p-6 ${backgrounds[background]}`}>
      <div className="mx-auto grid max-w-5xl gap-6"><Patient /><FolderPanel items={items(false)} label="ข้อมูลผู้ป่วย" size={size} panel={panel} /></div>
    </main>
  );
}

function SidePanelScreen({ size, panel, background }: Args) {
  return (
    <div className="flex min-h-screen justify-end bg-[var(--cds-on-surface-sunken-strong)]">
      <aside aria-label="ข้อมูลผู้ป่วย" className={`grid w-[360px] max-w-full content-start gap-4 p-4 ${backgrounds[background]}`}><Patient /><FolderPanel items={items(true)} label="ข้อมูลผู้ป่วย" size={size} panel={panel} /></aside>
    </div>
  );
}

const corner = (canvasElement: HTMLElement) => getComputedStyle(canvasElement.querySelector("[data-slot=tabs-content]")!).borderTopLeftRadius;

/** หน้าผู้ป่วยเต็มจอ: ลองสลับแท็บ และเปลี่ยนขนาด กล่อง หรือพื้นหลังได้ที่ Controls */
export const PatientPage: Story = {
  render: args => <PatientScreen {...args} />,
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    if (!args.panel) return;
    await expect(corner(canvasElement)).toBe("0px");
    await userEvent.click(canvas.getByRole("tab", { name: /ผลแล็บ/ }));
    await expect(canvas.getByText("Creatinine")).toBeVisible();
    await waitFor(() => expect(corner(canvasElement)).toBe({ sm: "8px", default: "12px", lg: "16px" }[args.size]));
    await userEvent.click(canvas.getByRole("tab", { name: /ภาพรวม/ }));
    await waitFor(() => expect(corner(canvasElement)).toBe("0px"));
  },
};

/** Side panel กว้าง 360: แท็บที่ไม่พออยู่ในเมนู "เพิ่มเติม" */
export const SidePanel: Story = {
  args: { size: "sm" },
  render: args => <SidePanelScreen {...args} />,
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    if (!args.panel || args.size !== "sm") return;
    await userEvent.click(await canvas.findByRole("button", { name: /เพิ่มเติม/ }));
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await body.findByRole("menuitem", { name: /เอกสาร/ }));
    await expect(await canvas.findByRole("tab", { name: /เอกสาร/ })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("แบบประเมินแรกรับ")).toBeVisible();
    await waitFor(() => expect(corner(canvasElement)).toBe("8px"));
    await waitFor(() => expect(body.queryByRole("menu")).toBeNull());
  },
};
