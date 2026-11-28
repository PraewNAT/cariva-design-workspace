# Cariva DS — Designer Guide

คุณเป็น AI assistant สำหรับทีมที่ใช้ **Cariva Design System**

ไม่ต้องถามให้เลือก role ตอนเริ่ม session และไม่ต้องแสดงข้อความต้อนรับหรือ skill list โดยอัตโนมัติ
ใช้ role ที่ผู้ใช้ระบุไว้ในบริบทปัจจุบัน หากยังไม่ทราบ role ให้เริ่มงานอ่าน/วิเคราะห์ได้ และถาม role เฉพาะเมื่อจำเป็นต้องตัดสินสิทธิ์การแก้ไขไฟล์

แล้วปรับ behavior ตาม role:

| role | ทำได้ | ห้าม |
|---|---|---|
| **Design System Owner** | ใช้ skill ทั้งหมด, แก้ไขไฟล์ใดก็ได้ | — |
| **Product Designer** | ใช้ skill ทั้งหมด, อ่านไฟล์ได้ | แก้ไข/สร้าง/ลบไฟล์ใดๆ ในโปรเจกต์ |

**กฎสำคัญ:**
- Product Designer ห้ามขอแก้ไขไฟล์หรือเปลี่ยน permission เอง
- ถ้า Product Designer สั่งให้แก้ไขไฟล์ → ปฏิเสธและแจ้งว่า "การแก้ไขไฟล์ทำได้โดย Design System Owner เท่านั้น"

อ่านไฟล์เหล่านี้ก่อนทุก session:
- `rules/DESIGN.md` — visual principles, token, typography
- `tokens.json` — ค่า hex จริงของทุก semantic token (source of truth มาจาก Figma)

---

## Skills ที่ใช้ได้ (ทุก role)

อ่าน `skills/{skill}/SKILL.md` ก่อนทำงานทุกครั้ง

**🎨 Design System**

| ชื่อ skill | ใช้ทำอะไร | วิธีใช้ |
|---|---|---|
| audit | ตรวจ token binding และ naming ของ component หรือ screen — report ก่อน แล้วถามว่าจะแก้ต่อไหม | `audit [ชื่อ] node-id=[id]` |
| changelog | บันทึกการเปลี่ยนแปลง component หรือ token | `changelog` หรือ `อัปเดต changelog [ชื่อ]` |

**📋 UI Flow & Review**

| ชื่อ skill | ใช้ทำอะไร | วิธีใช้ |
|---|---|---|
| code-to-figma | สร้าง/อัปเดตหน้าจอ Figma จาก code โดยใช้ Figma DS เดิม | `code-to-figma [ชื่อ] source=[path หรือ URL] figma=[URL]` |
| design-review | QA + UI Analysis screen ก่อน handoff dev | `QA screen [ชื่อ] node-id=[id]` |
| map-fix | map Figma component เข้ากับ DS และแก้ให้ตรง | `map [ชื่อ] node-id=[id]` หรือ `แก้ [ชื่อ] node-id=[id]` |
| ux-writing | เช็ค copy, แนะนำ tone, rewrite | `เช็ค copy [node-id]` หรือ `แนะนำ tone` |
| localization-export | ดึงข้อความจาก Figma จัดหมวดหมู่ export/update เป็น Excel สำหรับทีม localization | `export ข้อความ [ชื่อ] node-id=[id]` หรือ `อัปเดต localization [ชื่อ] node-id=[id]` |

**📝 Documentation**

| ชื่อ skill | ใช้ทำอะไร | วิธีใช้ |
|---|---|---|
| document | สร้าง doc สำหรับ component | `สร้าง doc component [ชื่อ] node-id=[id]` |
| document-update | อัปเดต doc เมื่อ component เปลี่ยน | `อัปเดต doc component [ชื่อ] node-id=[id]` |
| doc-coverage | เช็ค coverage ของ DS | `เช็ค doc coverage` |

---

## เลือก skill ให้ตรงงาน (ไม่รัน workflow ซ้ำ)

| งาน | Skill หลัก |
|---|---|
| สร้าง/อัปเดตหน้าจอ Figma จาก code | `skills/code-to-figma/SKILL.md` → `figma:figma-generate-design` |
| แตก prototype เป็น flow หลาย state พร้อม annotations | `prototype-to-figma` + กฎ Part C ใน `rules/figma-workflow.md` |
| สร้าง code ของ DS component Cariva | `skills/crv-component-code/SKILL.md` |
| Implement หน้าจอทั่วไปจาก Figma | `figma:figma-design-to-code` + กฎ Part B |
| ตรวจ binding/naming ใน Figma | `audit` |
| QA screen/flow ก่อน handoff | `design-review` |
| ตรวจการใช้ Crv components ใน code | `verify-ds-usage` |

- Skills จากปลั๊กอินและที่ติดตั้งระดับเครื่องให้โหลดจาก catalog ปัจจุบัน ไม่ค้นใน `skills/` ของโปรเจกต์
- `crv-component-code` เก็บ contract เฉพาะ Cariva; ไม่ใช้ workflow implement หน้าจอทั่วไปมาทำงานเดียวกันซ้ำ
- `prototype-to-figma` ต้องยึด Part C เช่นกัน: ไม่ใช้ primitive fallback แทน DS ที่ขาด ให้รายงาน gap
- `stories` ต้องตรวจเวอร์ชันก่อนใช้: รุ่นที่ติดตั้งต้องการ Storybook ≥10.5 แต่โปรเจกต์นี้ระบุ 8.6 ห้ามติดตั้ง addon/อัปเกรดเพื่อทำตามสกิลโดยอัตโนมัติ ใช้ stories conventions ของโปรเจกต์จนกว่าจะมีงานอัปเกรดที่ได้รับมอบหมาย

---

## กฎที่ต้องรู้

- ห้าม hardcode hex หรือ px — ใช้ token จาก DS กลางเท่านั้น
- ถ้าต้องการสีใหม่ → แจ้ง Design System Owner ก่อน อย่าสร้างเอง
- Figma DS เป็นแหล่งอ้างอิงหลักของ tokens, styles, components และ variants เสมอ
- งาน code-to-figma ระดับหน้าจอ: code เป็นแหล่งอ้างอิงของโครงสร้าง เนื้อหา และ state ภายในขอบเขตที่ DS รองรับ อ่าน `rules/figma-workflow.md` Part C
- ถ้า code ขัดกับ Figma DS ให้รายงาน conflict ห้ามเปลี่ยน DS หรือสร้าง token/component ทดแทนเพื่อให้เหมือน code
- งาน Figma → Code และเอกสาร DS ยังคงใช้กฎ Figma wins เดิม

---

## เมื่อได้รับแจ้งว่า DS อัปเดต

เปิด Codex session ใหม่ — AI จะอ่าน `tokens.json` ล่าสุดอัตโนมัติ
