import { useState } from 'react';
import { Button } from '@/lib/app/components/ui/button';
import { Input } from '@/lib/app/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/lib/app/components/ui/card';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/lib/app/components/ui/table';
import { ArrowLeft, ArrowRight, Activity, Users, CalendarDays, Search } from 'lucide-react';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/lib/app/components/ui/sidebar';
import { Chip } from '@/lib/app/components/ui/chip';
import { Avatar, AvatarFallback } from '@/lib/app/components/ui/avatar';
import { TrendChart } from '@/lib/app/components/app/TrendChart';
import './physician.css';
export type Screen = 'overview' | 'patient' | 'results' | 'trends';
const people = [
 {id:'DEMO-001',name:'ผู้รับบริการสาธิต 01',age:52,flags:3},
 {id:'DEMO-002',name:'ผู้รับบริการสาธิต 02',age:46,flags:1},
 {id:'DEMO-003',name:'ผู้รับบริการสาธิต 03',age:39,flags:0},
];
const labs = [ ['HbA1c','6.1','%','รอแพทย์ทบทวน'], ['LDL cholesterol','142','mg/dL','รอแพทย์ทบทวน'], ['HDL cholesterol','58','mg/dL','มีข้อมูล'], ['Triglycerides','156','mg/dL','รอแพทย์ทบทวน'] ];
export function Physician({initialScreen='overview'}:{initialScreen?:Screen}) {
 const [screen,setScreen]=useState<Screen>(initialScreen);
 const [query,setQuery]=useState(''); const [day,setDay]=useState(0); const [person,setPerson]=useState(people[0]);
 const dates=['10/11/2026','11/11/2026'];
 const navigate=(next:Screen)=>{setScreen(next);const url=new URL(location.href);url.searchParams.set('screen',next);history.replaceState(null,'',url);};
 const open=(p:typeof people[number])=>{setPerson(p);navigate('patient');};
 return <SidebarProvider className="bwc-app">
 <Sidebar collapsible="none" className="bwc-nav" aria-label="เมนูแพทย์"><SidebarHeader><div className="bwc-brand"><Activity aria-hidden/><strong>Mock BWC <span>AI Agent</span></strong></div><p>พื้นที่ทำงานแพทย์</p></SidebarHeader><SidebarContent><SidebarMenu><SidebarMenuItem><SidebarMenuButton isActive={screen==='overview'} onClick={()=>navigate('overview')} aria-current={screen==='overview'?'page':undefined}><Users/><span>ภาพรวมรายวัน</span></SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarContent><SidebarFooter className="bwc-nav-note">ต้นแบบสาธิต / Core DS<br/>ไม่มีข้อมูลผู้ป่วยจริง</SidebarFooter></Sidebar>
 <div className="bwc-main"><header className="bwc-top"><span>BDMS Wellness Clinic</span><span>พื้นที่ทำงานแพทย์</span></header><main>
 <div className="bwc-heading"><div><p className="bwc-eyebrow">พื้นที่ทำงานแพทย์ / {screen==='overview'?'ภาพรวม':'ข้อมูลผู้รับบริการ'}</p><h1>{({overview:'ภาพรวมรายวัน',patient:'ข้อมูลผู้รับบริการ',results:'ผลตรวจทางห้องปฏิบัติการ',trends:'แนวโน้มผลตรวจ'})[screen]}</h1><p>{screen==='overview'?'เริ่มทบทวนข้อมูลของผู้รับบริการตามวันที่ตรวจ':'ข้อมูลสาธิตสำหรับทดลองเส้นทางการใช้งาน'}</p></div><Chip size="sm">ข้อมูลจำลอง</Chip></div>
 {screen==='overview'?<>
 <section className="bwc-date" aria-label="เลือกวันที่ตรวจ"><CalendarDays aria-hidden/><div><strong>{dates[day]}</strong><p>วันที่ตรวจแล็บ / ไม่ใช่ตารางนัดหมาย</p></div><Button variant="outline" color="secondary" aria-label="วันที่ตรวจก่อนหน้า" disabled={day===0} onClick={()=>setDay(0)}><ArrowLeft/></Button><Button variant="outline" color="secondary" aria-label="วันที่ตรวจถัดไป" disabled={day===1} onClick={()=>setDay(1)}><ArrowRight/></Button></section>
 <dl className="bwc-metrics" aria-label="สรุปวันที่ตรวจ">{[['ผู้รับบริการทั้งหมด',day===0?'3':'0','รายในวันที่เลือก'],['รายการรอทบทวน',day===0?'4':'0','รายการในข้อมูลสาธิต'],['ไม่มีประเด็นที่ระบุ',day===0?'1':'0','ยังไม่ใช่ผลรับรองทางคลินิก']].map(([label,value,note])=><div key={label}><dt>{label}</dt><dd><strong className="bwc-number">{value}</strong><span>{note}</span></dd></div>)}</dl>
 <Card><CardHeader><div className="bwc-row"><div><CardTitle>ผู้รับบริการตามวันที่ตรวจ</CardTitle><p>เรียงรายการที่รอทบทวนก่อน / ลำดับสาธิต</p></div><div className="bwc-search"><Search size={18} aria-hidden/><Input aria-label="ค้นหาผู้รับบริการ" placeholder="ค้นหาชื่อหรือรหัสสาธิต" value={query} onChange={e=>setQuery(e.target.value)}/></div></div></CardHeader><CardContent>
 {day===1?<div className="bwc-empty"><CalendarDays/><h2>ไม่มีข้อมูลในวันที่เลือก</h2><p>ลองกลับไปวันที่ 10/11/2026 เพื่อดูข้อมูลสาธิต</p><Button variant="outline" color="secondary" onClick={()=>setDay(0)}>กลับวันที่มีข้อมูล</Button></div>:<div className="bwc-list">{people.filter(p=>(p.name+p.id).includes(query)).map(p=><article className="bwc-person" key={p.id}><Avatar size="lg" aria-hidden><AvatarFallback>{p.id.slice(-2)}</AvatarFallback></Avatar><div><h2>{p.name}</h2><p>{p.id} / อายุ {p.age} ปี</p></div><Chip size="sm">{p.flags?`รอทบทวน ${p.flags} รายการ`:'ไม่มีประเด็นที่ระบุ'}</Chip><Button variant="outline" color="primary" aria-label={`ดูข้อมูล ${p.name}`} onClick={()=>open(p)}>ดูข้อมูล<ArrowRight/></Button></article>)}{!people.filter(p=>(p.name+p.id).includes(query)).length&&<p role="status">ไม่พบผู้รับบริการที่ตรงกับคำค้น</p>}</div>}
 </CardContent></Card></>:<>
 <Button variant="ghost" color="secondary" onClick={()=>navigate('overview')}><ArrowLeft/>กลับภาพรวมรายวัน</Button>
 <section className="bwc-profile"><Avatar size="lg" aria-hidden><AvatarFallback>{person.id.slice(-2)}</AvatarFallback></Avatar><div><h2>{person.name}</h2><p>{person.id} / อายุ {person.age} ปี / ตรวจ 10/11/2026</p></div></section>
 <nav className="bwc-tabs" aria-label="ข้อมูลผู้รับบริการ">{([['patient','สรุปข้อมูล'],['results','ผลตรวจ'],['trends','แนวโน้ม']] as const).map(([id,label])=><Button key={id} variant={screen===id?'default':'ghost'} color={screen===id?'primary':'secondary'} aria-current={screen===id?'page':undefined} onClick={()=>navigate(id)}>{label}</Button>)}</nav>
 {screen==='patient'?<div className="bwc-detail"><Card><CardHeader><CardTitle>รายการที่ควรทบทวน</CardTitle></CardHeader><CardContent><p>แสดงตามสถานะที่กำหนดในข้อมูลสาธิต ไม่มีการคำนวณหรือจัดระดับความเสี่ยงจริง</p><ul>{labs.filter(l=>l[3]==='รอแพทย์ทบทวน').slice(0,person.flags).map(l=><li key={l[0]}><strong>{l[0]}</strong><span>{l[1]} {l[2]}</span></li>)}</ul>{!person.flags&&<p>ไม่มีรายการรอทบทวนในข้อมูลสาธิตนี้</p>}<Button variant="default" color="primary" onClick={()=>navigate('results')}>ดูผลตรวจทั้งหมด<ArrowRight/></Button></CardContent></Card><Card><CardHeader><CardTitle>ประวัติผลตรวจ</CardTitle></CardHeader><CardContent><p>ดูผลตรวจหลายช่วงเวลาเพื่อประกอบการทบทวน</p><strong className="bwc-number">3 <span>ครั้ง</span></strong><p>พฤษภาคม – พฤศจิกายน 2026</p><Button variant="outline" color="secondary" onClick={()=>navigate('trends')}>ดูแนวโน้ม<ArrowRight/></Button></CardContent></Card></div>:screen==='results'?<Card><CardHeader><CardTitle>ผลตรวจ / 10/11/2026</CardTitle><p>ค่าและสถานะสาธิต ไม่ใช้เพื่อการตัดสินใจทางการแพทย์</p></CardHeader><CardContent><Table><TableHeader><TableRow>{['รายการตรวจ','ผล','หน่วย','สถานะสาธิต'].map(x=><TableHead key={x}>{x}</TableHead>)}</TableRow></TableHeader><TableBody>{labs.map(l=><TableRow key={l[0]}>{l.map((v,i)=><TableCell key={i}>{v}</TableCell>)}</TableRow>)}</TableBody></Table></CardContent></Card>:<Card><CardHeader><CardTitle>HbA1c / ผลตรวจย้อนหลัง</CardTitle><p>ข้อมูลสาธิต 3 ครั้ง / อ่านค่าตัวเลขได้จากรายการด้านล่าง</p></CardHeader><CardContent><div className="bwc-trend"><TrendChart data={[{label:'พ.ค. 2026',value:6.4},{label:'ส.ค. 2026',value:6.2},{label:'พ.ย. 2026',value:6.1}]} label="HbA1c ย้อนหลังสามครั้ง" unit="%" valueLabel="HbA1c" /></div><p>พ.ค. 6.4% → ส.ค. 6.2% → พ.ย. 6.1% / ไม่มีการตีความทางคลินิกในต้นแบบนี้</p></CardContent></Card>}
 </>}
 <footer>Prototype / BWC Physician / Core Design System / ข้อมูลทั้งหมดเป็นข้อมูลจำลอง</footer>
 </main></div></SidebarProvider>;
}
