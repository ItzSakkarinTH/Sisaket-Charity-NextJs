import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { signToken, createAuthResponse, createErrorResponse } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, email, phone, password, confirmPassword } = body;

    // ตรวจสอบข้อมูล
    if (!username || !email || !phone || !password) {
      return NextResponse.json(
        createErrorResponse('กรุณากรอกข้อมูลให้ครบถ้วน'),
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        createErrorResponse('รหัสผ่านไม่ตรงกัน'),
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        createErrorResponse('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร'),
        { status: 400 }
      );
    }

    // เชื่อมต่อ database
    await connectDB();

    // ตรวจสอบว่ามี email หรือ username นี้แล้วหรือไม่
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      if (existingUser.email === email) {
        return NextResponse.json(
          createErrorResponse('อีเมลนี้ถูกใช้งานแล้ว'),
          { status: 409 }
        );
      }
      if (existingUser.username === username) {
        return NextResponse.json(
          createErrorResponse('ชื่อผู้ใช้นี้ถูกใช้งานแล้ว'),
          { status: 409 }
        );
      }
    }

    // สร้าง user ใหม่
    const user = await User.create({
      username,
      email,
      phone,
      password,
      role: 'user',
    });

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
      createdAt: user.createdAt,
    };

    const response = NextResponse.json(
      createAuthResponse(userResponse, token),
      { status: 201 }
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
    console.error('Register error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e: any) => e.message);
      return NextResponse.json(
        createErrorResponse(messages.join(', ')),
        { status: 400 }
      );
    }

    return NextResponse.json(
      createErrorResponse('เกิดข้อผิดพลาดในการลงทะเบียน'),
      { status: 500 }
    );
  }
}