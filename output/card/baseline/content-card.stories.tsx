import { Button } from "@/lib/app/components/ui/button";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import {
  CardHorizontal,
  CardMetric,
  CardProfile,
  CardSmallHorizontal,
  CardVertical,
} from "./content-card";

const img = <div className="size-full bg-[var(--cds-on-surface-sunken)]" />;
const common = {
  image: img,
  tag: "ใหม่",
  title: "หัวข้อการ์ด",
  description: "คำอธิบายสั้นๆ ของการ์ด",
};

const meta: Meta = {
  title: "Core/Patterns/Content Card",
  tags: ["autodocs"],
  component: CardVertical,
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

export const Vertical: Story = {
  render: () => (
    <CardVertical
      {...common}
      actions={<Button size="sm">ดูรายละเอียด</Button>}
    />
  ),
  play: async ({ canvasElement }) => {
    const c = canvasElement.querySelector(
      '[data-slot="card-vertical"]'
    ) as HTMLElement;
    const cs = getComputedStyle(c);
    await expect(cs.paddingTop).toBe("16px");
    await expect(cs.borderTopLeftRadius).toBe("16px");
    await expect(Math.round(c.getBoundingClientRect().width)).toBe(330);
  },
};

export const Horizontal: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["left", "right", "absolute"] as const).map((p) => (
        <CardHorizontal
          key={p}
          {...common}
          imagePosition={p}
          actions={<Button size="sm">ดูรายละเอียด</Button>}
        />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll(
      '[data-slot="card-horizontal"]'
    );
    await expect(cards.length).toBe(3);
    for (const c of cards)
      await expect(Math.round(c.getBoundingClientRect().width)).toBe(420);
  },
};

export const SmallHorizontal: Story = {
  render: () => <CardSmallHorizontal {...common} />,
  play: async ({ canvasElement }) => {
    const c = canvasElement.querySelector(
      '[data-slot="card-small-horizontal"]'
    ) as HTMLElement;
    const r = c.getBoundingClientRect();
    await expect([Math.round(r.width), Math.round(r.height)]).toEqual([
      344, 104,
    ]);
    await expect(getComputedStyle(c).borderTopLeftRadius).toBe("12px");
  },
};

export const Profile: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["subtle", "white", "outlined"] as const).map((st) => (
        <CardProfile
          key={st}
          style={st}
          avatar={
            <div className="size-10 rounded-full bg-[var(--cds-on-surface-sunken)]" />
          }
          name="ชื่อ"
          identifier="รหัส"
          details={[
            { label: "ป้าย", value: "ค่า" },
            { label: "ป้าย", value: "ค่า" },
          ]}
        />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll('[data-slot="card-profile"]');
    await expect(cards.length).toBe(3);
    for (const c of cards) {
      const r = c.getBoundingClientRect();
      await expect([Math.round(r.width), Math.round(r.height)]).toEqual([
        320, 116,
      ]);
      await expect(getComputedStyle(c).borderTopLeftRadius).toBe("12px");
    }
  },
};

export const Metric: Story = {
  render: () => (
    <div className="flex gap-4">
      <CardMetric label="HR" unit="bpm" value="72" />
      <CardMetric label="HR" unit="bpm" value="120" status="abnormal" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const c of canvasElement.querySelectorAll(
      '[data-slot="card-metric"]'
    )) {
      const r = c.getBoundingClientRect();
      await expect([Math.round(r.width), Math.round(r.height)]).toEqual([
        90, 56,
      ]);
    }
  },
};
