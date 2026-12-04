import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { buttonVariants } from "../../../../design-system/src/lib/app/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../../../design-system/src/lib/app/components/ui/card";
import { Badge } from "../../../../design-system/src/lib/app/components/ui/badge";
import { ArrowUpRight } from "lucide-react";
import "./asr-docs.css";
import registry from "../../../../workspace/prototypes.json";

const asr = registry.prototypes.find(item => item.id === "asr")!;
const meta = {
  id: "products-asr-claude-artifacts-asr",
  title: "Products/Cariva Space Extension/Claude Artifacts/Cariva Space Extension",
  parameters: { layout: "fullscreen", a11y: { config: { rules: [{ id: "color-contrast", enabled: false }] } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Links: Story = {
  name: "Cariva Space Extension",
  render: () => <main className="asr-docs">
    <div className="asr-docs-inner">
      <header className="asr-docs-header">
        <p className="asr-docs-breadcrumb">Products / Cariva Space Extension</p>
        <div className="asr-docs-heading"><h1>Cariva Space Extension</h1><Badge variant="secondary">MUI เดิม</Badge></div>
        <p className="asr-docs-intro">พื้นที่รวม Prototype และ Source code ของทีม</p>
      </header>
      <div className="asr-docs-resources">
        <Card>
          <CardHeader>
            <CardDescription>Claude Artifact</CardDescription>
            <CardTitle role="heading" aria-level={2}>Prototype</CardTitle>
          </CardHeader>
          <CardContent><p className="asr-docs-copy">เปิดดูหน้าจอและทดลอง flow ใน Claude Artifact</p></CardContent>
          <CardFooter>
            <div className="asr-docs-artifacts">{asr.claudeArtifacts?.map(link => <div key={link.id} className="asr-docs-artifact">
              <a className={buttonVariants()} href={link.url} target="_blank" rel="noopener noreferrer" aria-label="เปิด Prototype Cariva Space Extension ใน Claude (แท็บใหม่)">เปิด Prototype <ArrowUpRight aria-hidden="true" data-icon="inline-end" /></a>
              <span className="asr-docs-date">เพิ่มเมื่อ <time dateTime={link.addedOn}>{link.addedOn.split("-").reverse().join("/")}</time>{asr.claudeArtifacts!.length > 1 && ` — ${link.title}`}</span>
            </div>)}</div>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>GitHub</CardDescription>
            <CardTitle role="heading" aria-level={2}>Source code</CardTitle>
          </CardHeader>
          <CardContent><p className="asr-docs-copy">crv-prototype-playground</p></CardContent>
          <CardFooter><a className={buttonVariants({ variant: "outline", color: "secondary" })} href={asr.sourceRepoUrl} target="_blank" rel="noopener noreferrer" aria-label="เปิด Repository Cariva Space Extension ใน GitHub (แท็บใหม่)">เปิด Repository <ArrowUpRight aria-hidden="true" data-icon="inline-end" /></a></CardFooter>
        </Card>
      </div>
      <section className="asr-docs-details" aria-labelledby="asr-details-title">
        <h2 id="asr-details-title">เกี่ยวกับงานนี้</h2>
        <dl>
          <div><dt>UI framework</dt><dd>MUI เดิม <span>ตามข้อมูลจากทีม</span></dd></div>
          <div><dt>การตรวจสอบ</dt><dd>ได้รับลิงก์แล้ว <span>ยังไม่ยืนยันการเข้าถึงและความตรงกันของโค้ด</span></dd></div>
          <div><dt>การอัปเดต</dt><dd>เผยแพร่แยกกัน <span>GitHub ไม่อัปเดต Claude Artifact อัตโนมัติ</span></dd></div>
        </dl>
      </section>
    </div>
  </main>,
  play: async ({ canvas, userEvent }) => {
    const artifact = canvas.getByRole("link", { name: "เปิด Prototype Cariva Space Extension ใน Claude (แท็บใหม่)" });
    const source = canvas.getByRole("link", { name: "เปิด Repository Cariva Space Extension ใน GitHub (แท็บใหม่)" });
    await expect(artifact).toHaveAttribute("href", asr.url);
    await expect(source).toHaveAttribute("href", asr.sourceRepoUrl);
    for (const link of [artifact, source]) {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    await userEvent.tab();
    await expect(artifact).toHaveFocus();
    await userEvent.tab();
    await expect(source).toHaveFocus();
  },
};
