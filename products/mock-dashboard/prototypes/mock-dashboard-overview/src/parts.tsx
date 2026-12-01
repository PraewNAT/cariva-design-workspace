// Product-local compositions for the overview. Every control and surface comes from the Core DS.
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/lib/app/components/ui/card";
import { Button } from "@/lib/app/components/ui/button";
import { Progress } from "@/lib/app/components/ui/progress";
import { Skeleton } from "@/lib/app/components/ui/skeleton";
import { Tag } from "@/lib/app/components/ui/tag";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableTextCell } from "@/lib/app/components/ui/table";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/lib/app/components/ui/empty";
import { TrendChart } from "@/lib/app/components/app/TrendChart";
import { VisualizationChart } from "@/lib/app/components/app/visualization-chart";
import { ArrowDownwardFilled, CheckCircleOutlineRounded, InfoOutlined, TrendingUpRounded, WarningRounded } from "@/lib/app/components/app/icons";
import { departmentNames, periodData, queue, statusLabels, visitTypes, wards, type Period, type QueueRow, type QueueStatus } from "./data";

const number = new Intl.NumberFormat("en-US");

/** One shared panel, split by dividers: four related numbers read as one group. */
export function MetricStrip({ period }: { period: Period }) {
  return <Card className="mdash-metrics" role="region" aria-label="ตัวเลขสำคัญ">
    {periodData[period].metrics.map(metric => <div className="mdash-metric" key={metric.id}>
      <p className="mdash-metric-label">{metric.label}</p>
      <p className="mdash-metric-value"><strong>{metric.value}</strong><span>{metric.unit}</span></p>
      <p className="mdash-metric-note" data-tone={metric.tone}>
        {metric.trend === "up" && <TrendingUpRounded aria-hidden />}{metric.trend === "down" && <ArrowDownwardFilled aria-hidden />}{metric.note}
      </p>
    </div>)}
  </Card>;
}

export function FlowPanel({ period }: { period: Period }) {
  const { flow } = periodData[period];
  return <Card className="mdash-flow">
    <CardHeader>
      <CardTitle><h2>{flow.title}</h2></CardTitle>
      <CardDescription>จำนวนผู้รับบริการ (ราย)</CardDescription>
      <CardAction><ul className="mdash-legend"><li data-series="current">{flow.current}</li><li data-series="previous">{flow.previous}</li></ul></CardAction>
    </CardHeader>
    <CardContent className="mdash-flow-chart">
      <TrendChart data={flow.points} comparison valueLabel={flow.current} comparisonLabel={flow.previous} unit="ราย" label={`${flow.title} ${flow.current}เทียบ${flow.previous}`} />
    </CardContent>
  </Card>;
}

export function ActionPanel({ onOpenErQueue }: { onOpenErQueue: () => void }) {
  const late = queue.filter(row => row.department === "er" && row.status === "late").length;
  return <Card className="mdash-actions-panel">
    <CardHeader><CardTitle><h2>ต้องจัดการตอนนี้</h2></CardTitle><CardDescription>เรียงตามความเร่งด่วน</CardDescription></CardHeader>
    <CardContent>
      <ul className="mdash-alerts">
        <li data-level="error"><span className="mdash-alert-icon"><WarningRounded aria-hidden /></span>
          <div><p>ห้องฉุกเฉินมีคนรอเกิน 45 นาที {late} ราย</p><span>รอนานสุด 62 นาที</span>
            <Button size="sm" onClick={onOpenErQueue}>ดูคิวฉุกเฉิน</Button></div></li>
        <li data-level="warning"><span className="mdash-alert-icon"><WarningRounded aria-hidden /></span>
          <div><p>อายุรกรรมชายเหลือ 2 เตียง</p><span>ใช้อยู่ 46 จาก 48 เตียง</span></div></li>
        <li data-level="info"><span className="mdash-alert-icon"><InfoOutlined aria-hidden /></span>
          <div><p>นัดที่ยังไม่มา 41 ราย</p><span>ติดต่อกลับเพื่อเลื่อนนัด</span></div></li>
      </ul>
    </CardContent>
  </Card>;
}

const statusColor: Record<QueueStatus, "error" | "warning" | "secondary" | "success"> = { late: "error", slow: "warning", waiting: "secondary", seeing: "success" };

export function QueueTable({ rows }: { rows: QueueRow[] }) {
  if (!rows.length) return <Empty className="mdash-empty">
    <EmptyHeader><span className="mdash-empty-icon"><CheckCircleOutlineRounded aria-hidden /></span><EmptyTitle>ไม่มีคนไข้ในคิวนี้</EmptyTitle><EmptyDescription>ลองเลือกแผนกอื่น หรือล้างคำค้นหา</EmptyDescription></EmptyHeader>
  </Empty>;
  return <Table className="mdash-table">
    <TableHeader><TableRow><TableHead>ผู้ป่วย</TableHead><TableHead className="mdash-wide">แผนก</TableHead><TableHead className="mdash-wide">อาการหรือนัด</TableHead><TableHead className="mdash-number mdash-wide">รอแล้ว (นาที)</TableHead><TableHead>สถานะ</TableHead></TableRow></TableHeader>
    <TableBody>{rows.map(row => <TableRow key={row.hn}>
      <TableCell className="mdash-patient"><TableTextCell description={<>HN {row.hn} อายุ {row.age} ปี<span className="mdash-narrow">{departmentNames[row.department]} รอ {row.wait} นาที</span></>}>{row.name}</TableTextCell></TableCell>
      <TableCell className="mdash-wide">{departmentNames[row.department]}</TableCell>
      <TableCell className="mdash-wide">{row.reason}</TableCell>
      <TableCell className="mdash-number mdash-wide">{row.wait}</TableCell>
      <TableCell><Tag color={statusColor[row.status]}>{statusLabels[row.status]}</Tag></TableCell>
    </TableRow>)}</TableBody>
  </Table>;
}

/** Mock thresholds: 95% and up is "almost full", 90% and up is "busy". */
function occupancy(percent: number) {
  if (percent >= 95) return { color: "error", label: "เกือบเต็ม" } as const;
  if (percent >= 90) return { color: "warning", label: "หนาแน่น" } as const;
  return { color: "primary", label: "ปกติ" } as const;
}

export function WardPanel() {
  return <Card>
    <CardHeader><CardTitle><h2>เตียงตามหอผู้ป่วย</h2></CardTitle><CardDescription>เตียงที่ใช้อยู่ ณ ขณะนี้</CardDescription></CardHeader>
    <CardContent>
      <ul className="mdash-wards">{wards.map(ward => {
        const percent = Math.round(ward.used / ward.total * 100);
        const state = occupancy(percent);
        return <li key={ward.name}>
          <div className="mdash-ward-head"><span>{ward.name}</span><strong>{ward.used}/{ward.total}</strong></div>
          <Progress value={percent} color={state.color} aria-label={`${ward.name} ใช้ ${percent}% ${state.label}`} />
          <p data-tone={state.color}>{state.label} {percent}%</p>
        </li>;
      })}</ul>
    </CardContent>
  </Card>;
}

export function VisitPanel({ period }: { period: Period }) {
  const values = periodData[period].visits;
  return <VisualizationChart className="mdash-visits" variant="donut-total" title={`ประเภทการรับบริการ ${periodData[period].label}`} totalLabel="ราย"
    data={visitTypes.map((label, i) => ({ label, value: values[i] }))}
    series={visitTypes.map((label, i) => ({ key: `slice${i}`, label: `${label} ${number.format(values[i])}` }))} />;
}

export function LoadingOverview() {
  return <div className="mdash-loading" role="status" aria-label="กำลังโหลดภาพรวม">
    <Skeleton className="mdash-skeleton-metrics" />
    <div className="mdash-grid"><Skeleton className="mdash-skeleton-large" /><Skeleton className="mdash-skeleton-large" /></div>
    <div className="mdash-grid"><Skeleton className="mdash-skeleton-large" /><Skeleton className="mdash-skeleton-large" /></div>
  </div>;
}
