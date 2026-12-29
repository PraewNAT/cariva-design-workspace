import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";
import { SwitchField } from "../app/switch-field";
import { Label } from "./label";
import { Switch } from "./switch";
const meta = {
  id: "core-components-switch", title: "Design Systems/Core/Components/Switch",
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
          "ตัวอย่างจาก Core จริง แสดง subcomponents ที่ต้องประกอบร่วมกัน; ดู source สำหรับวิธีใช้. ไม่ใช่การรับรองทุก variant/state หรือ Figma parity.",
      },
      source: {
        code: "<Label><Switch defaultChecked />แจ้งเตือน</Label>",
        language: "tsx",
      },
    },
  },
  component: Switch,
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: () => (
    <Label>
      <Switch defaultChecked />
      แจ้งเตือน
    </Label>
  ),
};

Default.play = async ({ canvas, userEvent }) => {
  const item = canvas.getByRole("switch");
  await expect(item).toBeChecked();
  await userEvent.click(item);
  await expect(item).not.toBeChecked();
};

export const FigmaSwitch: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4" data-testid="row">
        <Switch defaultChecked aria-label="on" />
        <Switch aria-label="off" />
        <Switch size="sm" defaultChecked aria-label="sm-on" />
        <Switch disabled aria-label="dis-off" />
        <Switch disabled defaultChecked aria-label="dis-on" />
      </div>
      <SwitchField
        defaultChecked
        label="Accept terms and conditions"
        description="You agree to our Terms of Service and Privacy Policy."
      />
      <SwitchField
        labelPlacement="start"
        error
        label="Accept terms and conditions"
        description="You agree to our Terms of Service and Privacy Policy."
      />
      <SwitchField disabled label="Accept terms and conditions" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const rgb = (el: Element) => getComputedStyle(el).backgroundColor;
    const on = canvas.getByRole("switch", { name: "on" });
    const off = canvas.getByRole("switch", { name: "off" });
    const sm = canvas.getByRole("switch", { name: "sm-on" });
    expect([on.offsetWidth, on.offsetHeight]).toEqual([44, 24]);
    expect([sm.offsetWidth, sm.offsetHeight]).toEqual([36, 20]);
    const thumb = on.querySelector('[data-slot="switch-thumb"]') as HTMLElement;
    expect([thumb.offsetWidth, thumb.offsetHeight]).toEqual([20, 20]);
    expect(
      thumb.getBoundingClientRect().left - on.getBoundingClientRect().left
    ).toBe(22);
    expect(rgb(thumb)).toBe("rgb(255, 255, 255)");
    expect(rgb(on)).toBe("rgb(23, 137, 250)");
    expect(rgb(off)).toBe("rgb(226, 232, 240)");
    // Disabled keeps the colours and fades to 50%.
    const disOff = canvas.getByRole("switch", { name: "dis-off" });
    const disOn = canvas.getByRole("switch", { name: "dis-on" });
    expect([rgb(disOff), getComputedStyle(disOff).opacity]).toEqual(["rgb(226, 232, 240)", "0.5"]);
    expect([rgb(disOn), getComputedStyle(disOn).opacity]).toEqual(["rgb(23, 137, 250)", "0.5"]);
    const labels = canvas.getAllByText("Accept terms and conditions");
    expect(getComputedStyle(labels[1]).color).toBe("rgb(220, 38, 38)");
    // A disabled field fades once as a whole, not the switch a second time.
    const disField = labels[2].closest('[data-slot="switch-field"]') as HTMLElement;
    expect(getComputedStyle(disField).opacity).toBe("0.5");
    expect(getComputedStyle(disField.querySelector('[data-slot="switch"]')!).opacity).toBe("1");
    expect(getComputedStyle(labels[2]).color).toBe("rgb(15, 23, 42)");
    const field = canvas
      .getAllByText("You agree to our Terms of Service and Privacy Policy.", {
        selector: "p",
      })[0]
      .closest('[data-slot="switch-field"]') as HTMLElement;
    expect(getComputedStyle(field).columnGap).toBe("16px");
    // Keyboard focus: a 2px ring 2px outside the track, on and off, without changing the track.
    for (const [item, track] of [[on, "rgb(23, 137, 250)"], [off, "rgb(226, 232, 240)"]] as const) {
      await userEvent.tab();
      expect(item).toHaveFocus();
      expect(rgb(item)).toBe(track);
      // A browser window that is not in front draws no focus ring.
      if (!document.hasFocus()) continue;
      const s = getComputedStyle(item);
      await waitFor(() =>
        expect([s.outlineStyle, s.outlineWidth, s.outlineOffset, s.outlineColor]).toEqual([
          "solid", "2px", "2px", "rgb(37, 99, 235)",
        ])
      );
    }
    off.blur();
  },
};
