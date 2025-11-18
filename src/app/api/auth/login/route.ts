import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { signToken, createAuthResponse, createErrorResponse } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // ตรวจสอบข้อมูล
    if (!email || !password) {
      return NextResponse.json(
        createErrorResponse('กรุณากรอกอีเมลและรหัสผ่าน'),
        { status: 400 }
      );
    }

    // เชื่อมต่อ database
    await connectDB();

    // หา user จาก email
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return NextResponse.json(
        createErrorResponse('อีเมลหรือรหัสผ่านไม่ถูกต้อง'),
        { status: 401 }
      );
    }

    // ตรวจสอบรหัสผ่าน
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return NextResponse.json(
        createErrorResponse('อีเมลหรือรหัสผ่านไม่ถูกต้อง'),
        { status: 401 }
      );
    }

    // สร้าง JWT token
    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    // ส่งข้อมูล user กลับ (ไม่รวม password)
    const userResponse = {
      _id: user._id.toString(),
      username: user.username,
      email: user.email,
      phone: user.phone,
      role: user.role,
      image: user.image,
      createdAt: user.createdAt,
    };

    const response = NextResponse.json(
      createAuthResponse(userResponse, token),
      { status: 200 }
    );

    // ตั้งค่า cookie
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      createErrorResponse('เกิดข้อผิดพลาดในการเข้าสู่ระบบ'),
      { status: 500 }
    );
  }
}

// API สำหรับ logout
export async function DELETE(request: NextRequest) {
  const response = NextResponse.json(
    { success: true, message: 'ออกจากระบบสำเร็จ' },
    { status: 200 }
  );

  // ลบ cookie
  response.cookies.delete('token');

  return response;
}