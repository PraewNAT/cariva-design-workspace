import { useEffect, useRef, useState } from "react";
import { SidebarIconRail, SidebarIconRailItem } from "@/lib/app/components/app/sidebar-rail";
import { Avatar, AvatarFallback } from "@/lib/app/components/ui/avatar";
import { Button } from "@/lib/app/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/lib/app/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/lib/app/components/ui/input-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/lib/app/components/ui/tabs";
import { Toaster, createToastManager } from "@/lib/app/components/ui/toast";
import { SegmentedControl, ToggleGroupItem } from "@/lib/app/components/ui/toggle-group";
import { TooltipProvider } from "@/lib/app/components/ui/tooltip";
import { CalendarTodayOutlined, DescriptionOutlined, DownloadRounded, GridViewRounded, SearchRounded, SettingsRounded } from "@/lib/app/components/app/icons";
import logo from "./assets/cariva-mark.svg";
import "./dashboard.css";
import { asOf, departmentNames, departments, periodData, periods, queue, type Department, type Period } from "./data";
import { ActionPanel, FlowPanel, LoadingOverview, MetricStrip, QueueTable, VisitPanel, WardPanel } from "./parts";

export type DashboardProps = {
  initialState?: "loading" | "ready";
  initialPeriod?: Period;
  initialDepartment?: Department;
  /** Keep the loading screen still (Canvas frames and state stories). */
  holdInitial?: boolean;
};

export function Dashboard({ initialState = "ready", initialPeriod = "today", initialDepartment = "all", holdInitial = false }: DashboardProps) {
  const [loading, setLoading] = useState(initialState === "loading");
  const [period, setPeriod] = useState<Period>(initialPeriod);
  const [department, setDepartment] = useState<Department>(initialDepartment);
  const [search, setSearch] = useState("");
  const [toasts] = useState(() => createToastManager());
  const queueRef = useRef<HTMLDivElement>(null);
  const canvasStill = new URLSearchParams(window.location.search).get("canvasStill") === "1";

  useEffect(() => {
    if (!loading || holdInitial || canvasStill) return;
    const id = window.setTimeout(() => setLoading(false), 1200); // demo timing, not a measured load
    return () => window.clearTimeout(id);
  }, [loading, holdInitial, canvasStill]);

  const needle = search.trim().toLowerCase();
  const rows = queue.filter(row => (department === "all" || row.department === department) && (!needle || `${row.name} ${row.hn}`.toLowerCase().includes(needle)));

  function openErQueue() {
    setDepartment("er");
    setSearch("");
    queueRef.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    queueRef.current?.focus({ preventScroll: true });
  }

  return <TooltipProvider><div className="mdash">
    <SidebarIconRail className="mdash-rail" aria-label="เมนูหลัก"
      logo={<img src={logo} alt="Cariva" width="24" height="24" />}
      secondary={<SidebarIconRailItem icon={<SettingsRounded />} aria-label="ตั้งค่า (ยังไม่ได้ทำ)" disabled />}
      profile={<Avatar><AvatarFallback>สด</AvatarFallback></Avatar>}>
      <SidebarIconRailItem icon={<GridViewRounded />} aria-label="ภาพรวม" isActive />
      <SidebarIconRailItem icon={<CalendarTodayOutlined />} aria-label="นัดหมาย (ยังไม่ได้ทำ)" disabled />
      <SidebarIconRailItem icon={<DescriptionOutlined />} aria-label="รายงาน (ยังไม่ได้ทำ)" disabled />
    </SidebarIconRail>

    <main className="mdash-main">
      <header className="mdash-header">
        <div><h1>ภาพรวมโรงพยาบาล</h1><p><span className="mdash-live" aria-hidden />ข้อมูลวันที่ {asOf.date} อัปเดตล่าสุด {asOf.time} น.</p></div>
        <div className="mdash-header-actions">
          <SegmentedControl aria-label="ช่วงเวลา" value={[period]} onValueChange={value => { const next = periods.find(item => item === value[0]); if (next) setPeriod(next); }}>
            {periods.map(item => <ToggleGroupItem key={item} value={item}>{periodData[item].label}</ToggleGroupItem>)}
          </SegmentedControl>
          <Button onClick={() => toasts.add({ type: "info", title: "ยังไม่ได้สร้างไฟล์", description: "Prototype นี้ใช้ข้อมูลจำลอง การออกรายงานยังไม่ได้ทำ" })}><DownloadRounded aria-hidden />ออกรายงาน</Button>
        </div>
      </header>

      {loading ? <LoadingOverview /> : <>
        <MetricStrip period={period} />
        <div className="mdash-grid">
          <FlowPanel period={period} />
          <ActionPanel onOpenErQueue={openErQueue} />
        </div>
        <div className="mdash-grid">
          <Card className="mdash-queue" ref={queueRef} tabIndex={-1} role="region" aria-label="คิวผู้ป่วยตอนนี้">
            <CardHeader><CardTitle><h2>คิวผู้ป่วยตอนนี้</h2></CardTitle><CardDescription>เรียงจากรอนานที่สุด</CardDescription></CardHeader>
            <CardContent>
              <Tabs value={department} onValueChange={value => setDepartment(value as Department)}>
                <div className="mdash-queue-tools">
                  <TabsList variant="standard" size="sm" aria-label="แผนก">
                    {departments.map(item => <TabsTrigger key={item} value={item}>{departmentNames[item]}</TabsTrigger>)}
                  </TabsList>
                  <InputGroup className="mdash-search">
                    <InputGroupAddon><SearchRounded aria-hidden /></InputGroupAddon>
                    <InputGroupInput type="search" aria-label="ค้นหาชื่อหรือ HN" placeholder="ค้นหาชื่อหรือ HN" value={search} onChange={event => setSearch(event.target.value)} />
                  </InputGroup>
                </div>
                {departments.map(item => <TabsContent key={item} value={item}><QueueTable rows={rows} /></TabsContent>)}
              </Tabs>
            </CardContent>
          </Card>
          <div className="mdash-side"><WardPanel /><VisitPanel period={period} /></div>
        </div>
      </>}
      <p className="mdash-demo-note">Prototype demo ข้อมูลผู้ป่วยและตัวเลขทั้งหมดเป็นข้อมูลจำลอง</p>
    </main>
    <Toaster toastManager={toasts} />
  </div></TooltipProvider>;
}
