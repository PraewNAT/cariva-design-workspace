import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Avatar, AvatarFallback } from "./avatar";
import { Chip } from "./chip";

const meta = {
  id: "core-components-chip", title: "Design Systems/Core/Components/Chip",
  tags: ["autodocs"],
  component: Chip,
  args: { children: "ชิป" },
  decorators: [
    (Story) => (
      <div className="p-6">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Chip ตาม Figma `chip` (เดิม crv-chip-action): ผิวนูน มุม 12 ทุกโหมด, color default/primary, size default/sm, thumbnail และ onDelete; variant outlined/surface เลิกใช้แล้ว (chip-legacy) ให้ใช้ filled ดู docs/components/CHIP-FIGMA.md",
      },
    },
  },
} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Chip>ชิป</Chip>,
  play: async ({ canvasElement }) => {
    const c = canvasElement.querySelector('[data-slot="chip"]') as HTMLElement;
    const r = c.getBoundingClientRect();
    await expect(Math.round(r.height)).toBe(32);
    await expect(getComputedStyle(c).borderTopLeftRadius).toBe("12px");
    await expect(getComputedStyle(c).backgroundImage).toContain("rgb(248, 250, 252)");
    await expect(getComputedStyle(c).boxShadow).toContain("226, 232, 240");
  },
};

/** Only `filled` is current. `outlined` and `surface` are retired in Figma (`chip-legacy`) and kept for existing screens. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(["filled", "outlined", "surface"] as const).map((v) => (
        <div key={v} className="flex gap-3">
          <Chip variant={v}>ชิป</Chip>
          <Chip variant={v} color="primary">
            ชิป
          </Chip>
          <Chip variant={v} disabled>
            ชิป
          </Chip>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const chips = canvasElement.querySelectorAll('[data-slot="chip"]');
    await expect(getComputedStyle(chips[1]).backgroundColor).toBe(
      "rgb(23, 137, 250)"
    );
    await expect(getComputedStyle(chips[2]).backgroundColor).toBe(
      "rgb(241, 245, 249)"
    );
    await expect(getComputedStyle(chips[4]).boxShadow).toContain(
      "226, 232, 240"
    );
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Chip>Chip</Chip>
      <Chip size="sm">Chip</Chip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [a, b] = canvasElement.querySelectorAll('[data-slot="chip"]');
    await expect([
      Math.round(a.getBoundingClientRect().height),
      Math.round(b.getBoundingClientRect().height),
    ]).toEqual([32, 24]);
    await expect(Math.round(a.getBoundingClientRect().width)).toBe(45);
    await expect(Math.round(b.getBoundingClientRect().width)).toBe(41);
  },
};

export const ThumbnailAndDelete: Story = {
  render: () => {
    const onDelete = fn();
    return (
      <Chip
        thumbnail={
          <Avatar size="sm">
            <AvatarFallback>OP</AvatarFallback>
          </Avatar>
        }
        onDelete={onDelete}
      >
        ชิป
      </Chip>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const del = canvas.getByRole("button", { name: "ลบ" });
    const r = del.getBoundingClientRect();
    await expect([Math.round(r.width), Math.round(r.height)]).toEqual([24, 24]);
    await userEvent.click(del);
  },
};

/** The delete icon stays quiet: 26% on neutral, 70% on primary (Figma `cancel` layer). */
export const Deletable: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(["default", "sm"] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <Chip size={size} onDelete={fn()}>Chip</Chip>
          <Chip size={size} color="primary" onDelete={fn()}>Chip</Chip>
          <Chip size={size} disabled onDelete={fn()}>Chip</Chip>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const icons = [...canvasElement.querySelectorAll('[data-slot="chip-delete"] svg')];
    await expect(icons.map((icon) => getComputedStyle(icon).opacity)).toEqual(["0.26", "0.7", "0.26", "0.26", "0.7", "0.26"]);
    await expect(icons.map((icon) => icon.getBoundingClientRect().width)).toEqual([24, 24, 24, 16, 16, 16]);
  },
};

/** Raised at rest (hover and pressed are CSS, checked by hand); disabled is flat. */
export const PressedShadow: Story = {
  render: () => (
    <div className="flex gap-3">
      <Chip>Chip</Chip>
      <Chip disabled>Chip</Chip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [a, b] = canvasElement.querySelectorAll(
      '[data-slot="chip"]'
    ) as NodeListOf<HTMLElement>;
    await expect(getComputedStyle(a).boxShadow).toContain("15, 23, 41");
    await expect(getComputedStyle(b).boxShadow).toBe("none");
  },
};
