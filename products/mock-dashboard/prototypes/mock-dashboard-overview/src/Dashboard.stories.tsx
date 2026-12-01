import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";
import { PrototypeShell } from "../../../../../workspace/presentation/PrototypeShell";
import { Dashboard } from "./Dashboard";
import { dashboardCase } from "./cases";
const meta = {
  title: "Products/Mock Dashboard/Prototypes/Overview",
  component: Dashboard,
  decorators: [(Story) => {
    const query = new URLSearchParams(window.location.search);
    const screenOnly = query.get("canvasStill") === "1" || query.get("screenOnly") === "1";
    return screenOnly ? <Story /> : <PrototypeShell currentId="mock-dashboard-overview"><Story /></PrototypeShell>;
  }],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Dashboard>;
export default meta;
type Story = StoryObj<typeof meta>;
// State stories hold their first screen so each Canvas frame stays on the step it names.
const still = (id: string) => ({ ...dashboardCase(id), holdInitial: true });
export const Loading: Story = { args: still("dashboard-loading") };
export const Ready: Story = { args: still("dashboard-ready") };
export const WeekView: Story = { args: still("dashboard-week") };
export const ErQueue: Story = { args: still("dashboard-er-queue") };
export const EmptyQueue: Story = { args: still("dashboard-empty-queue") };
export const Mobile: Story = { args: still("dashboard-ready-mobile"), globals: { viewport: { value: "mobile320", isRotated: false } }, play: async ({ canvas, canvasElement }) => {
  await expect(await canvas.findByRole("heading", { name: "ภาพรวมโรงพยาบาล" })).toBeInTheDocument();
  const root = canvasElement.ownerDocument.documentElement;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
} };
export const Interaction: Story = { args: { initialState: "loading" }, play: async ({ canvas, canvasElement, userEvent }) => {
  await expect(canvas.getByRole("status", { name: "กำลังโหลดภาพรวม" })).toBeInTheDocument();
  await expect(await canvas.findByText("ผู้รับบริการวันนี้", {}, { timeout: 4000 })).toBeVisible();
  await userEvent.click(canvas.getByRole("button", { name: "7 วัน" }));
  await expect(canvas.getByText("ผู้รับบริการ 7 วัน")).toBeVisible();
  await userEvent.click(canvas.getByRole("button", { name: "ดูคิวฉุกเฉิน" }));
  await expect(canvas.getByRole("tab", { name: "ฉุกเฉิน" })).toHaveAttribute("aria-selected", "true");
  await expect(canvas.queryByText("นางมาลี สายบุญ")).not.toBeInTheDocument();
  await userEvent.click(canvas.getByRole("tab", { name: "ทันตกรรม" }));
  await expect(await canvas.findByText("ไม่มีคนไข้ในคิวนี้")).toBeVisible();
  await userEvent.click(canvas.getByRole("tab", { name: "ทั้งหมด" }));
  await userEvent.type(canvas.getByRole("searchbox", { name: "ค้นหาชื่อหรือ HN" }), "มาลี");
  await expect(await canvas.findByText("นางมาลี สายบุญ")).toBeVisible();
  await expect(canvas.queryByText("นายประเสริฐ วงศ์สุวรรณ")).not.toBeInTheDocument();
  await userEvent.click(canvas.getByRole("button", { name: "ออกรายงาน" }));
  const body = within(canvasElement.ownerDocument.body);
  await waitFor(() => expect(body.getByText("ยังไม่ได้สร้างไฟล์")).toBeInTheDocument());
} };
export const Workspace: Story = { render: () => <Dashboard />, play: async ({ canvas }) => {
  await expect(canvas.getByRole("complementary", { name: "เลือก prototype" })).toBeVisible();
} };
