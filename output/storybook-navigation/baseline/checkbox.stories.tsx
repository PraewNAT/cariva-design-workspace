import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Checkbox } from "./checkbox";
import { Label } from "./label";

const meta = {
  title: "Core/Components/Checkbox",
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="max-w-xl p-6">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Checkbox ตาม Figma `checkbox`: เช็กถูก, indeterminate, error (aria-invalid), disabled; ป้ายชื่อและคำอธิบายดู Patterns/Checkbox. ดู docs/components/CHECKBOX-FIGMA.md",
      },
      source: {
        code: "<Label><Checkbox defaultChecked />ยอมรับเงื่อนไข</Label>",
        language: "tsx",
      },
    },
  },
  component: Checkbox,
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: () => (
    <Label>
      <Checkbox defaultChecked />
      ยอมรับเงื่อนไข
    </Label>
  ),
};

Default.play = async ({ canvas, userEvent }) => {
  const item = canvas.getByRole("checkbox");
  await expect(item).toBeChecked();
  await userEvent.click(item);
  await expect(item).not.toBeChecked();
};

export const States: Story = {
  render: () => (
    <div className="flex gap-4">
      <Checkbox aria-label="ว่าง" />
      <Checkbox aria-label="เลือก" defaultChecked />
      <Checkbox aria-label="บางส่วน" indeterminate />
      <Checkbox aria-label="ผิดพลาด" error />
      <Checkbox aria-label="ปิดใช้งาน" disabled />
      <Checkbox aria-label="ปิดใช้งานและเลือก" disabled defaultChecked />
    </div>
  ),
  play: async ({ canvas }) => {
    const bg = (n: string) =>
      getComputedStyle(canvas.getByLabelText(n)).backgroundColor;
    const ring = (n: string) =>
      getComputedStyle(canvas.getByLabelText(n)).boxShadow;
    await expect(bg("เลือก")).toBe("rgb(23, 137, 250)");
    await expect(bg("บางส่วน")).toBe("rgb(23, 137, 250)");
    await expect(canvas.getByLabelText("บางส่วน")).toHaveAttribute(
      "aria-checked",
      "mixed"
    );
    await expect(ring("ผิดพลาด")).toContain("239, 68, 68");
    await expect(bg("ปิดใช้งาน")).toBe("rgb(241, 245, 249)");
    await expect(bg("ปิดใช้งานและเลือก")).toBe("rgb(241, 245, 249)");
    await expect(
      getComputedStyle(canvas.getByLabelText("ปิดใช้งาน")).opacity
    ).toBe("1");
  },
};
