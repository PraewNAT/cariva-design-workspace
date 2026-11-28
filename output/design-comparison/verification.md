# Cariva layout comparison — Draft

Preview: http://localhost:6010/?path=/story/experiments-cariva-layout-comparison--compare
Source: code/core/components/CrvSidebar/CrvDesignDirection.stories.tsx
Baseline: existing Templates/OrganizationOverview story, unmodified.

This is a layout experiment, not feature parity or Core adoption. Both display the same five device fixtures and summary values. The proposed version groups repeated organization text above the table, simplifies the summary presentation, and includes local search/filter/detail interactions. Existing baseline edit/navigation/pagination controls are not implemented as matching features in the proposal. Source data remains mock. Color, font and radius recipes come from the current Cariva tokens and components; no BWC palette/font/radius values were imported. Existing baseline uses the default carivaApp Product Style; the experiment preserves that same mode rather than switching to backOffice.

**Component Reuse & Duplicate Check — Organization Overview**
ผลรวม: ใช้ Crv components เดิมสำหรับ interactive UI; ไม่สร้าง shared primitive ใหม่
ขอบเขต: new story และ relevant imports/JSX; ไม่ใช่ repo-wide duplicate audit

| ระดับ | ผล | รายการ | หลักฐาน | ถัดไป |
|---|---|---|---|---|
| — | ผ่าน | ใช้ Button, Input, Tag, Avatar, Sidebar, Table และ Modal เดิม | imports และ JSX ใน new story | ใช้ต่อใน draft |
| — | ผ่าน | baseline story ไม่เปลี่ยน | comparison iframe ชี้ story เดิม | ไม่ต้องดำเนินการเพิ่ม |

สรุป: 2 ผ่าน ภายในขอบเขตที่ตรวจ
ต่อไป: เลือกแนวจัดวางก่อนพัฒนาต่อ

**Component Audit — Organization Overview draft**
ผลรวม: preview และ interactions ที่ทดสอบผ่าน; typecheck รวมยังติด errors ในไฟล์เดิม
ขอบเขต: headless Chromium 1600px/390px, matching 1440px iframe comparison; ไม่ใช่ full accessibility audit

| ระดับ | ผล | รายการ | หลักฐาน | ถัดไป |
|---|---|---|---|---|
| — | ผ่าน | Search, status filter, empty result และ reset | browser exercise | ใช้ตรวจ draft |
| — | ผ่าน | เปิด dialog, Escape และ focus กลับปุ่มเดิม | browser exercise | ใช้ตรวจ draft |
| — | ผ่าน | Mobile ไม่มี document overflow และไม่พบ visible text ต่ำกว่า 12px | computed-style inspection | ตารางเลื่อนแนวนอนใน container |
| — | ผ่าน | สองฝั่งใช้ font stack เดียวกัน ปุ่มใช้ radius 9999px และ primary rgb(23,137,250) | computed values ของ actual story elements | คง tokens เดิม |
| — | ผ่าน | ไม่มี uncaught page errors | browser pageerror capture | ไม่ต้องดำเนินการเพิ่ม |
| กลาง | ตรวจไม่ได้ | Whole-project typecheck ไม่ผ่าน | npm run typecheck:ds; existing BottomSheet/Checkbox/Modal/other errors, no errors in new story | แก้ type errors เดิมแยกงาน |

สรุป: 5 ผ่าน 1 ตรวจไม่ได้; ตรวจภาพ desktop/mobile และ dialog แล้ว
ต่อไป: รีวิว draft กับผู้ใช้ ไม่ adopt เข้า Core อัตโนมัติ

Storybook docs description in the new story records scope and mock interactions. Core APIs and existing component documentation do not change. No Figma output was requested or written.
