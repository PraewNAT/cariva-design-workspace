# Figma ↔ code sync status

สร้างโดย `npm run sync:status` อย่าแก้ไฟล์นี้เอง

- **Figma:** Cariva Core Design System (XgxprkSY5mGbzIIwlmscCt) · snapshot เมื่อ **2026-11-30T09:40:00Z**
- **Component ใน Figma ที่อ่าน:** 169 · ผูก Code Connect แล้ว **164**
- **Code Connect:** 186 รายการ (184 ใน Core · 2 ในไฟล์อื่น ยังไม่ได้ snapshot)
- **ผล:** 🔴 0 ใช้ไม่ได้ · 🟠 12 ควรเช็ก · ⚪ 7 ข้อมูล

## วิธีอ่าน

| ระดับ | ความหมาย | ทำอะไรต่อ |
| --- | --- | --- |
| 🔴 ใช้ไม่ได้ | Code Connect อ้างถึงสิ่งที่ไม่มีใน Figma หรือในโค้ด เช่น ชื่อ property หรือ option ผิด, node หายไป, ไฟล์โค้ดไม่เจอ | แก้ map หรือ Figma ให้ตรงกันก่อน publish Code Connect |
| 🟠 ควรเช็ก | ยังไม่ผูก Code Connect, ชื่อไม่ตรงแบบโค้ด, option ซ้ำหรือตัวพิมพ์ไม่เหมือนกัน, ไม่มี story | ถามทีม DS ว่าตั้งใจหรือไม่ |
| ⚪ ข้อมูล | option ใน Figma ที่ map ไม่ได้ใช้ หรือ component ช่วยที่ไม่ใช่ของใช้จริง | ไม่ต้องทำอะไรถ้าตั้งใจ |

ข้อมูล Figma เป็น snapshot ไม่ได้อ่านสด ถ้า Figma เปลี่ยน ให้ถ่าย snapshot ใหม่ด้วย `scripts/figma/components-snapshot.figma.js` แล้วรันคำสั่งนี้อีกครั้ง
property `state` (hover, pressed, focused) ไม่นับว่าขาด เพราะในโค้ดเป็น CSS ไม่ใช่ prop

## รายการ

| ระดับ | หน้าใน Figma | Component ใน Figma | node | เรื่อง |
| --- | --- | --- | --- | --- |
| 🟠 ควรเช็ก | Card | `card-horizontal` | `4570:20745` | Property "ShowImg" is not camelCase like the code props |
| 🟠 ควรเช็ก | Pagination | `pagination` | `7223:100794` | Property "Case" is not camelCase like the code props |
| 🟠 ควรเช็ก | Progress | `credit-badge-usage` | `7094:365` | "status" has near-duplicate options "depleted2" and "depleted 2" |
| 🟠 ควรเช็ก | Sidebar | `sidebar-rail-item` | `5472:34937` | Property "Icon" is not camelCase like the code props |
| 🟠 ควรเช็ก | Sidebar | `sidebar-rail-item` | `5472:34937` | Property "Label Text" is not camelCase like the code props |
| 🟠 ควรเช็ก | Tabs | `tabs-pills-trigger` | `3875:4448` | "state" mixes upper- and lower-case options ("Default", "hover") |
| 🟠 ควรเช็ก | Tabs | `tabs-standard-trigger` | `4724:141435` | Property "Icon" is not camelCase like the code props |
| 🟠 ควรเช็ก | Tabs | `tabs-standard-trigger` | `4724:141435` | Property "Label text" is not camelCase like the code props |
| 🟠 ควรเช็ก | Tabs | `tabs-standard-trigger` | `4724:141435` | Property "Show badge" is not camelCase like the code props |
| 🟠 ควรเช็ก | Tabs | `tabs-folder` | `4725:21088` | Property "Tabs" is not camelCase like the code props |
| 🟠 ควรเช็ก | Tabs | `tabs-folder-panel` | `7675:850` | Property "Tabs" is not camelCase like the code props |
| 🟠 ควรเช็ก | Tabs | `tabs-folder-panel` | `7675:850` | Property "Content" is not camelCase like the code props |
| ⚪ ข้อมูล | Breadcrumb | `Component Base` | `4457:38314` | No Code Connect map (component "Component Base") |
| ⚪ ข้อมูล | Keyboard | `G-Board Alphabetic / English` | `4497:56192` | No Code Connect map (component "G-Board Alphabetic / English") |
| ⚪ ข้อมูล | Keyboard | `G-Board Alphabetic / English` | `4497:56194` | No Code Connect map (component "G-Board Alphabetic / English") |
| ⚪ ข้อมูล | Keyboard | `G-Board Numeric` | `4497:56196` | No Code Connect map (component "G-Board Numeric") |
| ⚪ ข้อมูล | Keyboard | `G-Board Numeric` | `4497:56198` | No Code Connect map (component "G-Board Numeric") |
| ⚪ ข้อมูล | Sidebar V.2 | `nav-item` | `7436:4361` | "active" options not in the map: "false" |
| ⚪ ข้อมูล | Sidebar V.2 | `sidebar-sub-menu-item` | `7474:166` | "active" options not in the map: "false" |

## Code Connect ในไฟล์อื่น (ยังไม่ได้เทียบ)

- `WorkflowCard` (mira-library.figma.tsx) → 37MSJL69dK206ouPp4F1xW node 0:108
- `MiraRecorder` (mira-library.figma.tsx) → 37MSJL69dK206ouPp4F1xW node 101:1374

---

_เทียบจากชื่อ property และ option เท่านั้น ไม่ได้เทียบหน้าตา สี หรือขนาด ใช้ design-qa สำหรับการเทียบภาพ_
