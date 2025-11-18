Sakkarin Shirt Charity
เว็บไซต์ระบบจัดการการสั่งซื้อเสื้อการกุศลพัฒนาด้วย Next.js, TypeScript และ MongoDB Atlas
🚀 เทคโนโลยีที่ใช้

Frontend Framework: Next.js
ภาษา: TypeScript
ฐานข้อมูล: MongoDB Atlas
Authentication: JWT Token, Google OAuth
Styling: [ระบุ CSS Framework ที่คุณใช้ เช่น Tailwind CSS]

✨ ฟีเจอร์หลัก
🔐 ระบบ Authentication

ผู้ใช้ทั่วไป

ลงทะเบียนด้วย: ชื่อผู้ใช้, อีเมล, เบอร์มือถือ, รหัสผ่าน
เข้าสู่ระบบผ่านบัญชี Google
JWT Token สำหรับการยืนยันตัวตน


แอดมิน

เข้าสู่ระบบแยกเพื่อจัดการข้อมูล
สิทธิ์พิเศษในการจัดการระบบ



📄 หน้าเว็บไซต์
หน้าสำหรับผู้ใช้ที่ยังไม่ได้เข้าสู่ระบบ

หน้าแรก (Landing Page): แสดงข้อมูลเบื้องต้นเกี่ยวกับโครงการ

หน้าสำหรับผู้ใช้ที่เข้าสู่ระบบแล้ว

Dashboard: หน้าหลักหลังเข้าสู่ระบบ

Navbar ประกอบด้วย:

Logo โครงการ
ชื่อผู้ใช้พร้อม Dropdown Menu

🛒 หน้าสั่งซื้อเสื้อ
📋 หน้าประวัติการสั่งซื้อ
🚪 Logout







📁 โครงสร้างโปรเจค
sakkarin-shirt-charity/

├── src/

│   ├── app/

│   │   ├── (auth)/

│   │   │   ├── login/

│   │   │   └── register/

│   │   ├── (dashboard)/

│   │   │   ├── dashboard/

│   │   │   ├── orders/

│   │   │   └── history/

│   │   └── page.tsx

│   ├── components/

│   │   ├── Navbar.tsx

│   │   └── ...

│   ├── lib/

│   │   ├── mongodb.ts

│   │   └── jwt.ts

│   └── models/

│       ├── User.ts

│       └── Order.ts

├── public/

├── .env.local

├── package.json

└── tsconfig.json

🛠️ การติดตั้ง
ข้อกำหนดเบื้องต้น

Node.js (v18 หรือสูงกว่า)
npm หรือ yarn
MongoDB Atlas Account

ขั้นตอนการติดตั้ง

Clone โปรเจค

bashgit clone <repository-url>
cd sakkarin-shirt-charity

ติดตั้ง Dependencies

bashnpm install
# หรือ
yarn install

ตั้งค่า Environment Variables

สร้างไฟล์ .env.local และเพิ่มค่าต่อไปนี้:
env# MongoDB
MONGODB_URI=your_mongodb_atlas_connection_string

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Next Auth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

รันโปรเจค

bash# Development mode
npm run dev

# Production build

npm run build

npm start

เปิดเบราว์เซอร์ที่ http://localhost:3000

📊 ฐานข้อมูล Schema

Users Collection

typescript{

  username: string;
  
  email: string;
  
  phoneNumber: string;
  
  password: string; // hashed
  
  role: "user" | "admin";
  
  googleId?: string;
  
  createdAt: Date;
  
  updatedAt: Date;
  
}

Orders Collection

typescript{

  userId: ObjectId;
  
  items: [{
  
    shirtId: ObjectId;
    
    quantity: number;
    
    price: number;
    
  }];
  
  totalAmount: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  createdAt: Date;
  updatedAt: Date;
}
🔒 การทำงานของระบบ Authentication

การลงทะเบียน: ข้อมูลผู้ใช้จะถูกเข้ารหัสด้วย bcrypt ก่อนบันทึกลง MongoDB
การเข้าสู่ระบบ: ระบบจะสร้าง JWT Token เมื่อยืนยันตัวตนสำเร็จ
Google OAuth: ใช้ NextAuth.js ในการจัดการการเข้าสู่ระบบผ่าน Google
Protected Routes: ใช้ Middleware ตรวจสอบ JWT Token ก่อนเข้าถึงหน้าที่ต้องการ Authentication

🚀 Scripts
bashnpm run dev          # รัน development server
npm run build        # build สำหรับ production
npm run start        # รัน production server
npm run lint         # ตรวจสอบ code ด้วย ESLint
npm run type-check   # ตรวจสอบ TypeScript types
