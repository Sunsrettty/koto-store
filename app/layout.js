import "./globals.css";

export const metadata = {
  title: "KOTO Studio — ร้านค้าอุปกรณ์จัดโต๊ะและไลฟ์สไตล์",
  description:
    "ร้านค้าออนไลน์จำหน่ายอุปกรณ์จัดโต๊ะทำงาน โคมไฟ คีย์บอร์ด และของใช้ไลฟ์สไตล์มินิมอล สร้างด้วย Node.js และ Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
