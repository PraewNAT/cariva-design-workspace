# Clone ทั้ง workspace แล้วรับอัปเดตเฉพาะ DS

ใช้กับงานลูกค้าหรืองานใหม่ที่เริ่มจาก repository นี้ทั้งชุด แล้วค่อยลบ Product ที่ไม่ใช้ ไม่ใช่การ merge workspace ต้นทางทั้งหมด

## หลักการ

- `origin` = repository ของงานใหม่; `upstream` = repository ต้นทาง
- เครื่องมือ `scripts/ds-upstream.mjs` เปรียบเทียบ commit ที่รับครั้งล่าสุดกับ commit ใหม่ แล้วนำเข้าเฉพาะไฟล์ในขอบเขต DS
- Product, Canvas, registry, Storybook config, credentials และ Git remotes ไม่ถูกเขียนทับ
- ไม่ fetch, install, commit, push หรือ merge อัตโนมัติ
- เป็นการส่ง patch แบบตรวจ context ก่อนใช้ ไม่ใช่ระบบแก้ conflict ให้เอง และไม่ใช่การรับประกันว่า Product จะยังทำงานโดยไม่ต้องตรวจ regression

## 1. เริ่มจาก clone เต็มชุด

รอให้เครื่องมือชุดนี้ใน workspace ต้นทาง commit/push แล้วก่อนเริ่ม ขั้นตอนนี้ใช้ repository ใหม่ที่ว่างและคุณมีสิทธิ์ใช้งานเท่านั้น

```sh
git clone <SOURCE_REPOSITORY_URL> client-a
cd client-a
git remote rename origin upstream
git remote add origin <NEW_PROJECT_REPOSITORY_URL>
git switch -c work/client-a
git branch --unset-upstream
```

บรรทัดสุดท้ายใช้เมื่อ branch มี tracking เดิม; ถ้าแจ้งว่าไม่มี upstream ก็ข้ามได้ ตรวจ `git remote -v` และ `git branch -vv` ให้แน่ใจก่อน push ครั้งแรกว่าเป็นงานใหม่ อย่าใช้ `git pull upstream main` เพื่ออัปเดต DS

Clone เก็บ **ประวัติ Git เดิมทั้งหมด**: การลบไฟล์ใน commit ใหม่ไม่ลบข้อมูลจากประวัติ อย่าเผยแพร่ repository งานใหม่หรือส่งต่อภายนอกหากประวัติ/asset/font/ข้อมูลเดิมไม่อยู่ในขอบเขตที่แชร์ได้ และอย่าคัดลอก `.env.local` หรือ credentials ไปใช้กับงานใหม่

## 2. ตั้งจุดเริ่มก่อนลบหรือแก้ไฟล์

ตรวจชื่อ branch ต้นทางจริงด้วย `git branch -r` ตัวอย่างต่อไปใช้ `upstream/main` ถ้าต้นทางใช้ชื่ออื่นให้เปลี่ยนตามนั้น

```sh
node scripts/ds-upstream.mjs init upstream/main core,mira
git add workspace/ds-upstream.json
git commit -m "Configure upstream DS updates"
```

- ใช้ `core` หากไม่ต้องการ Mira; ใช้ `core,mira` หาก Product ใช้ Mira ที่ต่อยอดจาก Core
- ต้อง initialize ตอน checkout สะอาดและ HEAD เป็น commit ต้นทางหรือบรรพบุรุษของต้นทาง ก่อนปรับแต่งงานใหม่
- `workspace/ds-upstream.json` เก็บ ref, baseline commit, paths และ excludedPaths เป็นข้อมูลเฉพาะงานใหม่ ต้อง commit ไว้
- หาก commit ต้นทางยังเก็บ Mira ใน `products/mock-mira` เครื่องมือจะเลือก profile `mira-legacy` ให้ตอน init; เมื่อมีการย้าย Mira ไป `design-systems/mira` ต้องวางแผนย้าย source/imports และขอบเขต sync ร่วมกันก่อนรับ commit นั้น ไม่ใช้ patch ลบโฟลเดอร์เก่าโดยไม่รับโฟลเดอร์ใหม่
- profile อยู่ใน `workspace/ds-upstream.profiles.json`; init คัดลอกรายการ paths มาเก็บ จึงไม่เปลี่ยนขอบเขตตามต้นทางโดยเงียบ ๆ
- อย่าลบไฟล์ baseline แล้ว init ใหม่เพื่อแก้ error เพราะจะข้ามการเปลี่ยนแปลงที่ยังไม่ได้รับ

## 3. ลบของที่ไม่ใช้ แล้วตั้ง Product ของงานใหม่

ทำบน branch งานใหม่และ commit เป็นจุดย้อนกลับก่อนลบ ไม่ต้องลบข้อมูลใด ๆ จาก repository Cariva ต้นทาง

| ส่วน | สิ่งที่ต้องทำใน clone |
|---|---|
| Product ไม่ใช้ เช่น Mock HosXP | ลบโฟลเดอร์ Product นั้น พร้อม entries ใน `workspace/catalog.json`, `workspace/prototypes.json` และ `products/README.md` |
| Canvas ของ Product ที่ลบ | ลบ board JSON และ snapshots ของ board นั้นที่ `workspace/canvas/`; ลบ story/ลิงก์ที่อ้างถึง ไม่ลบ Canvas runtime ที่ยังใช้ |
| Mira ไม่ใช้ | เลือก core ตั้งแต่ init ก่อนลบ source/docs ของ Mira; ค้น consumer รวมถึง Core Progress/Tooltip และ Code Connect ก่อนลบ มิฉะนั้น import อาจพัง |
| Product ใหม่ | ตั้ง Product ID, DS ID, ชื่อ, Figma DS/Design destinations ของงานนั้นใน catalog และ prototype registry; อ่าน create-project ก่อนสร้าง UI |
| Storybook | ปรับ overview, sort และ references ให้เหลือ DS/Product ที่ใช้; เก็บ tooling และ component stories ที่ต้องการ |
| การ deploy/เชื่อมต่อ | ตรวจ Vercel/GitHub workflows, Code Connect, Figma mappings, README และกฎ agent ว่ายังชี้ Cariva หรือไม่; เปลี่ยนเป็นปลายทางงานใหม่หรือปิดสิ่งที่ไม่ใช้ |
| Legacy/รายงาน/output | ลบส่วนที่ไม่ใช้ได้หลังค้น references; ไม่จำเป็นต่อ DS sync |
| Theme เฉพาะลูกค้า | แยกไฟล์ไว้ใน Product ของงานใหม่ หลีกเลี่ยงแก้ Core ซ้ำกับต้นทางเมื่อทำได้ |

ค้น references ก่อนลบและหลังลบ เช่น `rg -n 'mock-hosxp|mock-mira' design-system products workspace sync` ไม่ใช่ลบตามชื่อโฟลเดอร์อย่างเดียว

ไฟล์ DS ที่เลือก sync แล้วแต่ตั้งใจลบ/หยุดติดตาม: เพิ่ม **path แบบ literal** ใน `excludedPaths` ก่อนรับอัปเดต เช่น `design-system/src/lib/design-systems/mira` (อย่าทำถ้ายังมี consumer ใช้) สิ่งที่ exclude จะไม่ได้รับการแก้ในอนาคต ต้องดูแลเอง

หากต้องการเพิ่ม DS หรือเปลี่ยนขอบเขตภายหลัง ต้องตรวจไฟล์ทั้งชุดที่ baseline และ target ก่อน ไม่ใช่เพียงเพิ่ม path แล้วคาดว่าจะติดตั้งไฟล์เก่าที่ไม่ได้เปลี่ยนในช่วงนั้นให้ครบ เครื่องมือนี้ส่งเฉพาะ delta

## 4. รับอัปเดต DS รอบถัดไป

```sh
git fetch upstream
node scripts/ds-upstream.mjs check
```

`check` แสดง baseline, target SHA และรายการ DS ที่เปลี่ยน โดยไม่แก้ไฟล์ ใช้คำสั่ง `git diff` ที่แสดงเพื่อตรวจรายละเอียด การแสดง diff เต็มตาม paths อาจรวม excludedPaths จึงต้องอ่าน config ประกอบ

เครื่องมือแจ้งไฟล์ dependency/build/Storybook integration ที่เปลี่ยนแยกต่างหาก แต่ไม่คัดลอก manifest/lock/config ของต้นทางมาทับงานใหม่ ให้ตรวจ diff ส่วนนั้นและบันทึกข้อกำหนดที่เกี่ยวข้องก่อนนำเข้า DS; dependency ที่เปลี่ยนไม่ได้หมายความว่าทุกตัวจำเป็นกับ DS ที่เลือก และเครื่องมือยังไม่วิเคราะห์ import dependency แบบครบวงจร

เมื่อยอมรับการเปลี่ยนแปลงแล้ว ให้ใช้ **full SHA จาก check** เพื่อไม่ให้เป้าหมายเลื่อนไปเป็น commit อื่น:

```sh
node scripts/ds-upstream.mjs apply <FULL_TARGET_SHA>
```

ต้องไม่มีไฟล์แก้ค้างหรือ untracked เครื่องมือจะตรวจ patch ทั้งชุดก่อนใช้ ถ้าผ่านจะ stage DS patch และอัปเดต baseline (baseline ยังไม่ stage) โดยไม่ commit ให้ ถ้าไม่มี DS diff ก็ยังบันทึกว่าได้ตรวจถึง commit ไหนแล้ว

## 5. ตรวจแล้วค่อย commit

```sh
git diff --cached
git diff -- workspace/ds-upstream.json
cd design-system
npm run build
npm run build-storybook
```

ใช้ dependency install ตาม lockfile/runtime ของงานใหม่เมื่อจำเป็น ตรวจหน้า Product ที่ได้รับผลกระทบ รวมทั้ง modal/mobile/keyboard และ focused Storybook regression ตาม component ที่เปลี่ยน ถ้ามี Canvas ให้ refresh snapshots และรัน canvas:check ตาม workflow เดิมหลังตรวจ UI

กลับ root แล้ว stage baseline พร้อมการแก้ integration ที่ตรวจแล้ว และ commit DS update เป็นชุดเดียวกัน ห้ามส่ง baseline ล่วงหน้าโดยไม่มี DS patch

## เมื่อชนกับการแก้ของงานใหม่

`apply` จะหยุดก่อนนำเข้าและไม่เลื่อน baseline หาก patch ไม่ผ่าน เช่น แก้บรรทัดเดียวกัน หรือไฟล์ DS ถูกลบใน clone จะไม่คืนไฟล์นั้นโดยเงียบ ๆ

อ่าน `git diff <BASELINE> <TARGET> -- <DS_PATH>` แล้วตัดสินใจเป็นรายจุด หากต้องการรวมด้วยมือ ต้องตรวจ delta ทั้งขอบเขตให้ครบและทดสอบก่อนแก้ baseline เป็น target และ commit พร้อมกัน ห้ามเลื่อน baseline เพียงเพื่อทำให้คำสั่งผ่าน

ถ้านำเข้าแล้วแต่ทดสอบไม่ผ่าน: แก้บนชุด update ที่ยังไม่ commit หรือย้อนเฉพาะชุด patch และคืน baseline ไป `previousBaseline` ด้วย เครื่องมือไม่ทำ reset/stash/revert อัตโนมัติ เก็บจุด commit ก่อน update เพื่อย้อนกลับได้โดยไม่เสียงานลูกค้า

## ขอบเขตที่รับอัปเดต

Core: components + colocated stories/assets, hooks/utils, generated foundations, globals.css, tokens.json, rules/core-rules.md, rules/screen-design.md, token generators และ component docs. Mira: source/theme และ DS docs ของ Mira

ไม่รวม Product, catalog/overview เฉพาะ workspace, Canvas, workflows/skills, package/lockfiles, build config, Code Connect หรือ Figma publication ต้องตรวจและปรับ integration เหล่านี้แยกตามงานจริง เอกสาร DS ที่รับมาอาจมีลิงก์ Figma ต้นทาง นั่นคือ provenance ไม่ใช่การอนุญาตให้เขียนกลับไฟล์ Cariva

ไฟล์ต้นทางที่อยู่นอก path ที่กำหนดหรือ DS ที่ย้าย path ในอนาคตต้องปรับ mapping โดยผู้ดูแล ไม่มีระบบค้นและย้ายขอบเขตให้เอง

ตั้งแต่ 1 ธ.ค. 2026 ต้นทางไม่มี `design-system/DESIGN.md` แล้ว โปรเจกต์ที่ `init` ไว้ก่อนหน้านั้นจะเห็นการลบไฟล์นี้ใน `check` และยังไม่ได้รับ `rules/core-rules.md` กับ `rules/screen-design.md` จนกว่าจะเพิ่มสอง path นี้ใน `paths` ของ `workspace/ds-upstream.json` และนำไฟล์เข้ามาครั้งแรกเอง

## ตรวจเครื่องมือ

```sh
node scripts/ds-upstream.test.mjs
```

ใช้ Git repositories ชั่วคราว ทดสอบ preview, DS-only update, Product ที่ถูกลบ, dirty tree, รับซ้ำ, ย้อน target, local conflict, DS ที่ถูกลบ และ excludedPaths ไม่ติดต่อ remote จริง ไม่แก้ branch/ข้อมูลของ workspace ที่เปิดอยู่
