// Mock data only: invented patients, wards and numbers for the prototype. Thresholds are placeholders, not hospital rules.
export const periods = ["today", "week", "month"] as const;
export type Period = typeof periods[number];

export const departments = ["all", "er", "med", "ped", "dent"] as const;
export type Department = typeof departments[number];
export const departmentNames: Record<Department, string> = { all: "ทั้งหมด", er: "ฉุกเฉิน", med: "อายุรกรรม", ped: "กุมารเวช", dent: "ทันตกรรม" };

/** "Now" of the demo day. */
export const asOf = { date: "01/12/2026", time: "18:10" };

type Metric = { id: string; label: string; value: string; unit: string; note: string; tone: "good" | "bad" | "neutral"; trend?: "up" | "down" };
type PeriodData = {
  label: string;
  metrics: Metric[];
  flow: { title: string; current: string; previous: string; points: { label: string; value: number; comparison: number }[] };
  visits: number[];
};

const series = (labels: string[], current: number[], previous: number[]) => labels.map((label, i) => ({ label, value: current[i], comparison: previous[i] }));
const beds: Metric = { id: "beds", label: "เตียงว่างขณะนี้", value: "18", unit: "เตียง", note: "ใช้อยู่ 202 จาก 220 เตียง", tone: "neutral" };

export const periodData: Record<Period, PeriodData> = {
  today: {
    label: "วันนี้",
    metrics: [
      { id: "visits", label: "ผู้รับบริการวันนี้", value: "342", unit: "ราย", note: "เพิ่มขึ้น 8% จากเมื่อวาน", tone: "neutral", trend: "up" },
      { id: "wait", label: "เวลารอเฉลี่ย", value: "27", unit: "นาที", note: "นานขึ้น 4 นาที เป้าหมายไม่เกิน 30", tone: "bad", trend: "up" },
      beds,
      { id: "noshow", label: "นัดที่ยังไม่มา", value: "41", unit: "ราย", note: "จากนัดทั้งหมด 156 ราย", tone: "neutral" },
    ],
    flow: { title: "ผู้รับบริการรายชั่วโมง", current: "วันนี้", previous: "เมื่อวาน", points: series(
      ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
      [8, 22, 41, 48, 39, 24, 19, 31, 37, 36, 25, 12], [10, 19, 36, 42, 35, 22, 21, 28, 33, 34, 23, 14]) },
    visits: [214, 48, 56, 24],
  },
  week: {
    label: "7 วัน",
    metrics: [
      { id: "visits", label: "ผู้รับบริการ 7 วัน", value: "1,922", unit: "ราย", note: "เพิ่มขึ้น 5% จาก 7 วันก่อน", tone: "neutral", trend: "up" },
      { id: "wait", label: "เวลารอเฉลี่ย", value: "25", unit: "นาที", note: "เร็วขึ้น 2 นาที เป้าหมายไม่เกิน 30", tone: "good", trend: "down" },
      beds,
      { id: "noshow", label: "นัดที่ไม่มา", value: "233", unit: "ราย", note: "จากนัดทั้งหมด 1,024 ราย", tone: "neutral" },
    ],
    flow: { title: "ผู้รับบริการรายวัน", current: "7 วันล่าสุด", previous: "7 วันก่อนหน้า", points: series(
      ["25/11", "26/11", "27/11", "28/11", "29/11", "30/11", "01/12"],
      [301, 288, 176, 142, 356, 317, 342], [290, 276, 181, 150, 330, 305, 298]) },
    visits: [1204, 262, 318, 138],
  },
  month: {
    label: "30 วัน",
    metrics: [
      { id: "visits", label: "ผู้รับบริการ 30 วัน", value: "8,900", unit: "ราย", note: "เพิ่มขึ้น 6% จาก 30 วันก่อน", tone: "neutral", trend: "up" },
      { id: "wait", label: "เวลารอเฉลี่ย", value: "26", unit: "นาที", note: "เร็วขึ้น 1 นาที เป้าหมายไม่เกิน 30", tone: "good", trend: "down" },
      beds,
      { id: "noshow", label: "นัดที่ไม่มา", value: "986", unit: "ราย", note: "จากนัดทั้งหมด 4,410 ราย", tone: "neutral" },
    ],
    flow: { title: "ผู้รับบริการทุก 5 วัน", current: "30 วันล่าสุด", previous: "30 วันก่อนหน้า", points: series(
      ["06/11", "11/11", "16/11", "21/11", "26/11", "01/12"],
      [1410, 1388, 1502, 1475, 1530, 1595], [1350, 1360, 1400, 1420, 1430, 1460]) },
    visits: [5560, 1210, 1480, 650],
  },
};

export const visitTypes = ["ตรวจทั่วไป", "ฉุกเฉิน", "นัดติดตาม", "ออนไลน์"];

export type QueueStatus = "late" | "slow" | "waiting" | "seeing";
export type QueueRow = { hn: string; name: string; age: number; department: Exclude<Department, "all">; reason: string; wait: number; status: QueueStatus };
export const statusLabels: Record<QueueStatus, string> = { late: "รอเกิน 45 นาที", slow: "รอเกิน 30 นาที", waiting: "กำลังรอ", seeing: "กำลังตรวจ" };

export const queue: QueueRow[] = [
  { hn: "6204-1182", name: "นายประเสริฐ วงศ์สุวรรณ", age: 67, department: "er", reason: "แน่นหน้าอก", wait: 62, status: "late" },
  { hn: "6511-0443", name: "นางสาวพิมพ์ชนก ศรีสุข", age: 29, department: "er", reason: "ปวดท้องเฉียบพลัน", wait: 51, status: "late" },
  { hn: "6702-3319", name: "ด.ช.ธนกฤต ใจเย็น", age: 6, department: "er", reason: "ไข้สูง", wait: 48, status: "late" },
  { hn: "5809-2207", name: "นางบุญเรือน ทองดี", age: 74, department: "med", reason: "ติดตามเบาหวาน", wait: 34, status: "slow" },
  { hn: "6003-7715", name: "นายสมศักดิ์ เรืองรองรุ่งโรจน์กิจเจริญ", age: 58, department: "med", reason: "ความดันโลหิตสูง", wait: 22, status: "waiting" },
  { hn: "6610-0951", name: "ด.ญ.ณัฐธิดา พรหมมา", age: 4, department: "ped", reason: "รับวัคซีน", wait: 18, status: "seeing" },
  { hn: "6108-4402", name: "นายอนันต์ แก้วมณี", age: 45, department: "er", reason: "แผลฉีกขาด", wait: 12, status: "seeing" },
  { hn: "5904-8836", name: "นางมาลี สายบุญ", age: 63, department: "med", reason: "ปวดข้อ", wait: 9, status: "waiting" },
  { hn: "6705-1187", name: "ด.ช.ภูมิพัฒน์ สุขสวัสดิ์", age: 3, department: "ped", reason: "ไอและมีน้ำมูก", wait: 6, status: "waiting" },
];

export const wards = [
  { name: "อายุรกรรมชาย", used: 46, total: 48 },
  { name: "อายุรกรรมหญิง", used: 45, total: 48 },
  { name: "ศัลยกรรม", used: 40, total: 44 },
  { name: "สูติ-นรีเวช", used: 29, total: 32 },
  { name: "กุมารเวช", used: 28, total: 32 },
  { name: "ICU", used: 14, total: 16 },
];
