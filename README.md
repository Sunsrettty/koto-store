# เว็บตัวอย่าง Node.js + Next.js + Git

โปรเจกต์นี้สร้างขึ้นเพื่อสาธิตการทำงานร่วมกันระหว่าง **Node.js**, **Next.js** และ **Git / GitHub**

---

## โครงสร้างไฟล์สำคัญ

- `package.json` — กำหนดชื่อโปรเจกต์ สคริปต์คำสั่ง (`dev`, `build`, `start`) และรายการแพ็กเกจ (`next`, `react`, `react-dom`)
- `.gitignore` — บอก Git ว่าไม่ต้องติดตามโฟลเดอร์ `node_modules/` และ `.next/`
- `app/layout.js` — โครงสร้างหลักของหน้าเว็บ (HTML/Body และ Metadata)
- `app/globals.css` — ไฟล์ตกแต่งหน้าตาเว็บ (CSS)
- `app/page.js` — หน้าแรกของเว็บ (แสดงการ์ดความรู้, ปุ่มทดสอบ API, และแท็บคำสั่งพื้นฐาน)
- `app/api/info/route.js` — Backend API Route ที่รันบน Node.js เพื่อส่งข้อมูลเวอร์ชัน Node.js และเวลาเซิร์ฟเวอร์กลับเป็น JSON

---

## ขั้นตอนการใช้งานแต่ละส่วน

### 1. Node.js (ตัวรัน JavaScript และจัดการแพ็กเกจ)
- ตรวจสอบเวอร์ชัน: `node -v`
- ติดตั้งแพ็กเกจของโปรเจกต์: `npm.cmd install` (ใช้ `npm.cmd` ใน PowerShell หากติด Execution Policy)

### 2. Next.js (เปิดดูและพัฒนาหน้าเว็บ)
- เปิดโหมดพัฒนา (Development):
  ```powershell
  npm.cmd run dev
  ```
  จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:3000`
- ทดสอบปุ่ม **ทดสอบเรียก `/api/info`** บนหน้าเว็บเพื่อดูการตอบกลับจาก Node.js Backend
- Build สำหรับใช้งานจริง (Production):
  ```powershell
  npm.cmd run build
  npm.cmd run start
  ```

### 3. Git & GitHub (จัดเก็บเวอร์ชันและอัปโหลดโค้ด)
- หากใช้ **GitHub Desktop** (ที่ติดตั้งไว้บน Desktop):
  1. เปิด **GitHub Desktop**
  2. เลือก `File` -> `Add local repository...` แล้วเลือกโฟลเดอร์ `C:\Users\Supravee\Desktop\Test`
  3. พิมพ์ข้อความ Commit (เช่น `Initial commit`) แล้วกด `Commit to main`
  4. กด `Publish repository` เพื่ออัปโหลดขึ้น GitHub
- หากใช้คำสั่งผ่าน Terminal (ต้องติดตั้ง Git for Windows หรือเพิ่ม `git.exe` ใน PATH):
  ```powershell
  git init
  git add .
  git commit -m "Initial commit: Next.js + Node.js demo"
  git branch -M main
  git remote add origin https://github.com/<username>/<repo-name>.git
  git push -u origin main
  ```
