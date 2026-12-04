// v2 layout learned from the BWC_UI design-phase4 web reference (2026-11-30); colors and controls are Core DS only.
import { useState } from 'react';
import { Button } from '@/lib/app/components/ui/button';
import { Input } from '@/lib/app/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/lib/app/components/ui/card';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/lib/app/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/lib/app/components/ui/tabs';
import { Tag } from '@/lib/app/components/ui/tag';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/lib/app/components/ui/breadcrumb';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/lib/app/components/ui/sidebar';
import { TrendChart } from '@/lib/app/components/app/TrendChart';
import { ArrowUpRight, CalendarDays, ClipboardList, FlaskConical, Search, TrendingDown, UserRound } from 'lucide-react';
import './physician.css';

export type Screen = 'overview' | 'patient' | 'results' | 'trends';
type Status = 'high' | 'near' | 'normal';

const cases = [
  { id: 'HN-MOCK-0001', name: 'ธนภัทร วัฒนกุล', sex: 'ชาย', age: 55, time: '09:15', rounds: 2, flags: 4, report: 'รออนุมัติ' },
  { id: 'HN-MOCK-0002', name: 'ณิชา ศิริวัฒน์', sex: 'หญิง', age: 38, time: '08:30', rounds: 2, flags: 0, report: 'ยังไม่เริ่ม' },
  { id: 'HN-MOCK-0003', name: 'กมล ใจดี', sex: 'ชาย', age: 47, time: '10:00', rounds: 1, flags: 2, report: 'อนุมัติแล้ว' },
  { id: 'HN-MOCK-0004', name: 'พิมพ์ชนก แสงทอง', sex: 'หญิง', age: 61, time: '10:45', rounds: 3, flags: 1, report: 'รออนุมัติ' },
];
const pending = [
  { name: 'ศุภชัย ธารากุล', meta: 'ชาย 49 ปี / 18/11/2026', note: 'ค่านอกช่วงอ้างอิง 6 ตัว' },
  { name: 'มาลินี รุ่งวัฒนา', meta: 'หญิง 63 ปี / 14/11/2026', note: 'ค่านอกช่วงอ้างอิง 5 ตัว ยังไม่ได้เขียนบันทึก' },
];
const labs: { th: string; en: string; value: string; unit: string; status: Status; range: string; prev: string; history: number[] }[] = [
  { th: 'ค่าตับ ALT', en: 'ALT', value: '48', unit: 'U/L', status: 'high', range: '0-40', prev: '36', history: [31, 36, 48] },
  { th: 'ไตรกลีเซอไรด์', en: 'Triglycerides', value: '168', unit: 'mg/dL', status: 'high', range: '<150', prev: '142', history: [128, 142, 168] },
  { th: 'ไขมันแอลดีแอล', en: 'LDL-C', value: '138', unit: 'mg/dL', status: 'high', range: '<130', prev: '124', history: [119, 124, 138] },
  { th: 'คอเลสเตอรอลรวม', en: 'Total Cholesterol', value: '204', unit: 'mg/dL', status: 'high', range: '<200', prev: '188', history: [180, 188, 204] },
  { th: 'กรดยูริก', en: 'Uric Acid', value: '6.9', unit: 'mg/dL', status: 'near', range: '2.4-7.0', prev: '6.4', history: [6.1, 6.4, 6.9] },
  { th: 'น้ำตาลสะสม', en: 'HbA1c', value: '5.6', unit: '%', status: 'near', range: '4.0-5.6', prev: '5.4', history: [5.3, 5.4, 5.6] },
  { th: 'ฮีโมโกลบิน', en: 'Hemoglobin', value: '15', unit: 'g/dL', status: 'normal', range: '13-17', prev: '14.8', history: [14.6, 14.8, 15] },
  { th: 'ไขมันเอชดีแอล', en: 'HDL-C', value: '44', unit: 'mg/dL', status: 'normal', range: '>40', prev: '46', history: [47, 46, 44] },
];
const statusTag: Record<Status, { label: string; color: 'warning' | 'default' | 'success' }> = {
  high: { label: 'สูงกว่าช่วงอ้างอิง', color: 'warning' },
  near: { label: 'ใกล้ขอบช่วงอ้างอิง', color: 'default' },
  normal: { label: 'อยู่ในช่วงอ้างอิง', color: 'success' },
};
const titles: Record<Screen, string> = { overview: 'รายการตรวจ', patient: 'สรุป', results: 'ผลแล็บ', trends: 'แนวโน้ม' };

export function Physician({ initialScreen = 'overview' }: { initialScreen?: Screen }) {
  const [screen, setScreen] = useState<Screen>(initialScreen);
  const [person, setPerson] = useState(cases[0]);
  const [query, setQuery] = useState('');
  const [reportFilter, setReportFilter] = useState('all');
  const [labQuery, setLabQuery] = useState('');
  const [labFilter, setLabFilter] = useState<'all' | Status>('all');
  const [selected, setSelected] = useState(labs[0]);
  const navigate = (next: Screen) => {
    setScreen(next);
    const url = new URL(location.href); url.searchParams.set('screen', next); history.replaceState(null, '', url);
  };
  const open = (c: typeof cases[number]) => { setPerson(c); navigate('patient'); };
  const dayCases = cases
    .filter(c => (c.name + c.id).includes(query))
    .filter(c => reportFilter === 'all' || (reportFilter === 'waiting' ? c.report !== 'อนุมัติแล้ว' : c.report === 'อนุมัติแล้ว'));
  const shownLabs = labs.filter(l => (labFilter === 'all' || l.status === labFilter) && (l.th + l.en).toLowerCase().includes(labQuery.toLowerCase()));
  const counts = { high: labs.filter(l => l.status === 'high').length, near: labs.filter(l => l.status === 'near').length };

  const topbar = <header className="v2-top">
    <strong className="v2-logo">BWC<span>.</span></strong>
    <nav aria-label="เมนูหลัก" className="v2-topnav">
      <Button variant={screen === 'overview' ? 'default' : 'ghost'} color={screen === 'overview' ? 'primary' : 'secondary'} aria-current={screen === 'overview' ? 'page' : undefined} onClick={() => navigate('overview')}>รายการตรวจ</Button>
      <Button variant="ghost" color="secondary" disabled>เครื่องมือวิเคราะห์</Button>
    </nav>
    <span className="v2-user"><UserRound aria-hidden size={18} />พญ. สมมติ ตัวอย่าง</span>
  </header>;

  const crumbs = (items: string[]) => <Breadcrumb><BreadcrumbList>{items.map((label, i) => <span key={label} className="contents">
    {i > 0 && <BreadcrumbSeparator />}
    <BreadcrumbItem>{i === items.length - 1 ? <BreadcrumbPage>{label}</BreadcrumbPage> : <BreadcrumbLink render={<button type="button" onClick={() => navigate(i === 0 ? 'overview' : 'patient')} />}>{label}</BreadcrumbLink>}</BreadcrumbItem>
  </span>)}</BreadcrumbList></Breadcrumb>;

  if (screen === 'overview') return <div className="v2-app">
    {topbar}
    <main className="v2-page">
      {crumbs(['รายการตรวจ'])}
      <h1>รายการตรวจ</h1>
      <div className="v2-filters">
        <label className="v2-field"><CalendarDays aria-hidden size={18} /><Input aria-label="วันที่ผลตรวจ" defaultValue="10/11/2026" readOnly /></label>
        <label className="v2-field v2-grow"><Search aria-hidden size={18} /><Input aria-label="ค้นหาผู้รับบริการ" placeholder="ค้นหาชื่อ หรือรหัสผู้รับบริการ" value={query} onChange={e => setQuery(e.target.value)} /></label>
      </div>
      <Card>
        <CardHeader><div className="v2-row"><div><CardTitle>ควรทบทวนก่อน (วันอื่น)</CardTitle><p>เคสที่มีประเด็นควรทบทวนจากวันตรวจอื่น</p></div><Button variant="ghost" color="primary">ดูทั้งหมด</Button></div></CardHeader>
        <CardContent className="v2-pending">{pending.map(p => <div key={p.name} className="v2-pending-row"><div><strong>{p.name}</strong><p>{p.meta}</p></div><span>{p.note}</span><Button variant="ghost" color="secondary" aria-label={`เปิด ${p.name}`}><ArrowUpRight /></Button></div>)}</CardContent>
      </Card>
      <Card>
        <CardHeader><div className="v2-row"><CardTitle>รายการวันที่ 10/11/2026</CardTitle><span className="v2-muted">{dayCases.length} เคส</span></div></CardHeader>
        <CardContent>
          <Tabs value={reportFilter} onValueChange={v => setReportFilter(String(v))}><TabsList variant="pills"><TabsTrigger value="all">ทั้งหมด</TabsTrigger><TabsTrigger value="waiting">รอคุณอนุมัติ</TabsTrigger><TabsTrigger value="done">อนุมัติแล้ว</TabsTrigger></TabsList></Tabs>
          {dayCases.length ? <Table className="v2-table"><TableHeader><TableRow>{['นัด', 'ผู้รับบริการ', 'ผลตรวจล่าสุด', 'สิ่งที่ควรทบทวน', 'รายงาน', ''].map(h => <TableHead key={h}>{h}</TableHead>)}</TableRow></TableHeader>
            <TableBody>{dayCases.map(c => <TableRow key={c.id}>
              <TableCell><strong className="v2-num">{c.time}</strong><p>17/11/2026</p></TableCell>
              <TableCell><strong>{c.name}</strong><p>{c.sex} {c.age} ปี / {c.id}</p></TableCell>
              <TableCell>10/11/2026<p>{c.rounds} รอบ</p></TableCell>
              <TableCell><Tag size="sm" color={c.flags ? 'warning' : 'success'}>{c.flags ? `นอกช่วงอ้างอิง ${c.flags}` : 'อยู่ในช่วงอ้างอิง'}</Tag></TableCell>
              <TableCell><Tag size="sm" variant="outlined" color={c.report === 'อนุมัติแล้ว' ? 'success' : 'default'}>{c.report}</Tag></TableCell>
              <TableCell className="text-right"><Button variant="outline" color="primary" aria-label={`เปิดเคส ${c.name}`} onClick={() => open(c)}>เปิด<ArrowUpRight /></Button></TableCell>
            </TableRow>)}</TableBody></Table> : <p role="status" className="v2-empty">ไม่พบผู้รับบริการที่ตรงกับคำค้น</p>}
        </CardContent>
      </Card>
    </main>
  </div>;

  const caseNav: [string, typeof ClipboardList, [Screen, string][]][] = [
    ['สรุปเคส', ClipboardList, [['patient', 'สรุป']]],
    ['ผลตรวจ', FlaskConical, [['results', 'ผลแล็บ'], ['trends', 'แนวโน้ม']]],
  ];

  return <div className="v2-app">
    {topbar}
    <SidebarProvider className="v2-case">
      <Sidebar collapsible="none" className="v2-case-nav" aria-label="เมนูเคส">
        <SidebarHeader>
          <p className="v2-muted">ข้อมูลผู้รับบริการ</p>
          <h2 className="v2-case-name">{person.name}</h2>
          <p className="v2-muted">{person.sex} {person.age} ปี / {person.id}</p>
          <div className="v2-round"><CalendarDays aria-hidden size={16} />รอบ 10/11/2026 / นัด {person.time}</div>
        </SidebarHeader>
        <SidebarContent>{caseNav.map(([group, Icon, items]) => <SidebarGroup key={group}>
          <SidebarGroupLabel><Icon aria-hidden />{group}</SidebarGroupLabel>
          <SidebarMenu>{items.map(([id, label]) => <SidebarMenuItem key={id}><SidebarMenuButton isActive={screen === id} aria-current={screen === id ? 'page' : undefined} onClick={() => navigate(id)}><span>{label}</span></SidebarMenuButton></SidebarMenuItem>)}</SidebarMenu>
        </SidebarGroup>)}</SidebarContent>
      </Sidebar>
      <main className="v2-page v2-case-main">
        {crumbs(['รายการตรวจ', person.name, titles[screen]])}
        <h1>{titles[screen]}</h1>

        {screen === 'patient' && <>
          <dl className="v2-counts"><div><dt>นอกช่วงอ้างอิง</dt><dd>{counts.high}</dd></div><div><dt>ใกล้ขอบช่วงอ้างอิง</dt><dd>{counts.near}</dd></div><div><dt>ไม่มีข้อมูล</dt><dd>1</dd></div></dl>
          <div className="v2-split">
            <Card><CardHeader><CardTitle>ประเด็นที่ควรคุยในการตรวจครั้งนี้</CardTitle></CardHeader><CardContent>
              <Table className="v2-table"><TableHeader><TableRow>{['รายการ', 'ค่า', 'สถานะ', 'ช่วงอ้างอิง', 'รอบก่อน', ''].map(h => <TableHead key={h}>{h}</TableHead>)}</TableRow></TableHeader>
                <TableBody>{labs.filter(l => l.status !== 'normal').map(l => <TableRow key={l.en} data-status={l.status}>
                  <TableCell><strong>{l.th}</strong><p>{l.en}</p></TableCell>
                  <TableCell><span className="v2-value">{l.value}</span> <span className="v2-muted">{l.unit}</span></TableCell>
                  <TableCell><Tag size="sm" color={statusTag[l.status].color}>{statusTag[l.status].label}</Tag></TableCell>
                  <TableCell className="v2-num">{l.range}</TableCell>
                  <TableCell className="v2-num">{l.prev}</TableCell>
                  <TableCell className="text-right"><Button variant="outline" color="secondary" size="sm" onClick={() => { setSelected(l); navigate('results'); }}>เปิดค่า<ArrowUpRight /></Button></TableCell>
                </TableRow>)}</TableBody></Table>
              <div className="v2-actions"><Button variant="default" color="primary" onClick={() => navigate('results')}>ดูผลแล็บทั้งหมด</Button></div>
            </CardContent></Card>
            <Card className="v2-aside"><CardContent>
              <section><h3>คะแนนสุขภาวะรวม</h3><p className="v2-score"><span>64</span> รอบก่อน 72</p><p className="v2-delta"><TrendingDown aria-hidden size={16} />ลดลง 8 จากรอบก่อน</p><Tag size="sm">ข้อมูลจำลอง ไม่ใช่ผลวินิจฉัย</Tag></section>
              <section><h3>ความครบของข้อมูล</h3><p>มีข้อมูล <strong>16</strong> จาก 17 รายการ</p></section>
              <section><h3>ข้อมูลสำคัญ</h3><dl className="v2-kv"><dt>BMI</dt><dd>25.4</dd><dt>ความดันโลหิต</dt><dd>128/82 mmHg</dd><dt>การนอนเฉลี่ย 14 วัน</dt><dd>6.4 ชม.</dd></dl></section>
              <section><h3>บันทึกและรายงาน</h3><p>รายงาน: {person.report}</p><Button variant="default" color="primary" className="w-full" disabled>เขียนบันทึก</Button></section>
            </CardContent></Card>
          </div>
        </>}

        {screen === 'results' && <>
          <div className="v2-filters"><label className="v2-field v2-grow"><Search aria-hidden size={18} /><Input aria-label="ค้นหารายการตรวจ" placeholder="ค้นหารายการตรวจ" value={labQuery} onChange={e => setLabQuery(e.target.value)} /></label></div>
          <Tabs value={labFilter} onValueChange={v => setLabFilter(v as 'all' | Status)}><TabsList variant="pills"><TabsTrigger value="all">ทั้งหมด</TabsTrigger><TabsTrigger value="high">นอกช่วงอ้างอิง</TabsTrigger><TabsTrigger value="near">ใกล้ขอบช่วงอ้างอิง</TabsTrigger><TabsTrigger value="normal">อยู่ในช่วงอ้างอิง</TabsTrigger></TabsList></Tabs>
          <div className="v2-split">
            <Card><CardHeader><div className="v2-row"><CardTitle>รายการผลแล็บ</CardTitle><span className="v2-muted">{shownLabs.length} รายการ</span></div></CardHeader><CardContent>
              {shownLabs.length ? <Table className="v2-table"><TableHeader><TableRow>{['รายการ', 'ค่า', 'สถานะ', 'รอบก่อน'].map(h => <TableHead key={h}>{h}</TableHead>)}</TableRow></TableHeader>
                <TableBody>{shownLabs.map(l => <TableRow key={l.en} data-state={selected.en === l.en ? 'selected' : undefined}>
                  <TableCell><Button variant="link" color="primary" className="v2-link" aria-pressed={selected.en === l.en} onClick={() => setSelected(l)}>{l.th}</Button><p>{l.en} / แล็บ 10/11/2026</p></TableCell>
                  <TableCell><span className="v2-value">{l.value}</span> <span className="v2-muted">{l.unit}</span></TableCell>
                  <TableCell><Tag size="sm" color={statusTag[l.status].color}>{statusTag[l.status].label}</Tag></TableCell>
                  <TableCell className="v2-num">{l.prev}</TableCell>
                </TableRow>)}</TableBody></Table> : <p role="status" className="v2-empty">ไม่พบรายการตรวจ</p>}
            </CardContent></Card>
            <Card className="v2-aside"><CardContent>
              <h2>{selected.th}</h2><p className="v2-muted">{selected.en}</p>
              <p className="v2-score"><span>{selected.value}</span> {selected.unit}</p>
              <Tag size="sm" color={statusTag[selected.status].color}>{statusTag[selected.status].label}</Tag>
              <dl className="v2-kv"><dt>ช่วงอ้างอิงของแล็บ</dt><dd>{selected.range}</dd><dt>วันที่ของผล</dt><dd>10/11/2026</dd><dt>ที่มา</dt><dd>แล็บ</dd></dl>
              <h3>ประวัติผลตรวจ</h3>
              <dl className="v2-kv"><dt>12/05/2026</dt><dd>{selected.prev} {selected.unit}</dd><dt>10/11/2026</dt><dd>{selected.value} {selected.unit}</dd></dl>
              <Button variant="ghost" color="primary" onClick={() => navigate('trends')}>ดูแนวโน้ม<ArrowUpRight /></Button>
            </CardContent></Card>
          </div>
        </>}

        {screen === 'trends' && <div className="v2-split">
          <Card><CardHeader><CardTitle>{selected.th} / ผลตรวจย้อนหลัง</CardTitle><p>3 รอบ / อ่านค่าตัวเลขได้จากตารางด้านข้าง</p></CardHeader><CardContent>
            <div className="v2-trend"><TrendChart data={selected.history.map((value, i) => ({ label: ['11/2025', '05/2026', '11/2026'][i], value }))} label={`${selected.th} ย้อนหลังสามรอบ`} unit={selected.unit} valueLabel={selected.en} /></div>
          </CardContent></Card>
          <Card className="v2-aside"><CardContent>
            <h3>เลือกรายการ</h3>
            <div className="v2-pick">{labs.map(l => <Button key={l.en} variant={selected.en === l.en ? 'default' : 'ghost'} color={selected.en === l.en ? 'primary' : 'secondary'} aria-pressed={selected.en === l.en} onClick={() => setSelected(l)}>{l.th}</Button>)}</div>
            <dl className="v2-kv">{selected.history.map((v, i) => <span key={i} className="contents"><dt>{['11/2025', '05/2026', '11/2026'][i]}</dt><dd>{v} {selected.unit}</dd></span>)}</dl>
          </CardContent></Card>
        </div>}

        <footer className="v2-muted">ข้อมูลนี้ใช้ประกอบการตัดสินใจของแพทย์ ไม่ใช่การวินิจฉัย / ข้อมูลทั้งหมดเป็นข้อมูลจำลอง</footer>
      </main>
    </SidebarProvider>
  </div>;
}
