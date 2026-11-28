import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import {
  CheckboxCard,
  CheckboxField,
  CheckboxGroup,
} from "./checkbox-patterns";

const meta: Meta = {
  title: "Core/Patterns/Checkbox",
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="p-6">
        <Story />
      </div>
    ),
  ],
  parameters: { controls: { disable: true } },
};
export default meta;
type Story = StoryObj;

const text = {
  label: "ยอมรับเงื่อนไข",
  description: "คุณยอมรับข้อกำหนดการใช้งานและนโยบายความเป็นส่วนตัว",
};

export const Field: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <CheckboxField {...text} defaultChecked />
      <CheckboxField {...text} labelPlacement="start" />
      <CheckboxField {...text} error />
      <CheckboxField {...text} disabled />
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const boxes = canvasElement.querySelectorAll('[data-slot="checkbox"]');
    for (const b of boxes) {
      const r = b.getBoundingClientRect();
      await expect([Math.round(r.width), Math.round(r.height)]).toEqual([
        16, 16,
      ]);
      await expect(getComputedStyle(b).borderTopLeftRadius).toBe("4px");
    }
    await expect(getComputedStyle(boxes[0]).backgroundColor).toBe(
      "rgb(23, 137, 250)"
    );
    await userEvent.click(boxes[1] as HTMLElement);
    await expect(boxes[1]).toBeChecked();
    await expect(getComputedStyle(boxes[3]).backgroundColor).toBe(
      "rgb(241, 245, 249)"
    );
  },
};

export const Group: Story = {
  render: () => (
    <CheckboxGroup label="แถบด้านข้าง" description="เลือกรายการที่ต้องการแสดง">
      <CheckboxField label="ล่าสุด" defaultChecked />
      <CheckboxField label="หน้าแรก" />
      <CheckboxField label="แอปพลิเคชัน" />
    </CheckboxGroup>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll('[data-slot="checkbox"]').length
    ).toBe(3);
  },
};

export const Card: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <CheckboxCard {...text} />
      <CheckboxCard {...text} defaultChecked />
      <CheckboxCard {...text} error />
      <CheckboxCard {...text} disabled />
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const cards = canvasElement.querySelectorAll('[data-slot="checkbox-card"]');
    const r = cards[0].getBoundingClientRect();
    await expect(Math.round(r.width)).toBe(409);
    await expect(getComputedStyle(cards[1]).backgroundColor).toBe(
      "rgb(238, 249, 255)"
    );
    await userEvent.click(cards[0] as HTMLElement);
    await expect(
      cards[0].querySelector('[data-slot="checkbox"]')
    ).toBeChecked();
  },
};
