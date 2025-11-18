import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import { getUserFromRequest, createErrorResponse } from '@/lib/auth';

// GET - ดึงประวัติการสั่งซื้อของ user
export async function GET(request: NextRequest) {
  try {
    const user = getUserFromRequest(request);

    if (!user) {
      return NextResponse.json(
        createErrorResponse('กรุณาเข้าสู่ระบบ', 401),
        { status: 401 }
      );
    }

    await connectDB();

    const orders = await Order.find({ userId: user.userId })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: orders,
    });
  } catch (error: any) {
    console.error('Get orders error:', error);
    return NextResponse.json(
      createErrorResponse('เกิดข้อผิดพลาดในการดึงข้อมูล'),
      { status: 500 }
    );
  }
}

// POST - สร้างคำสั่งซื้อใหม่
export async function POST(request: NextRequest) {
  try {
    const user = getUserFromRequest(request);

    if (!user) {
      return NextResponse.json(
        createErrorResponse('กรุณาเข้าสู่ระบบ', 401),
        { status: 401 }
      );
    }

    const body = await request.json();
    const { customerName, customerEmail, customerPhone, address, items, notes } = body;

    // ตรวจสอบข้อมูล
    if (!customerName || !customerEmail || !customerPhone || !address || !items || items.length === 0) {
      return NextResponse.json(
        createErrorResponse('กรุณากรอกข้อมูลให้ครบถ้วน'),
        { status: 400 }
      );
    }

    await connectDB();

    // สร้างคำสั่งซื้อ
    const order = await Order.create({
      userId: user.userId,
      customerName,
      customerEmail,
      customerPhone,
      address,
      items,
      notes,
      status: 'pending',
    });

    return NextResponse.json({
      success: true,
      message: 'สร้างคำสั่งซื้อสำเร็จ',
      data: order,
    }, { status: 201 });
  } catch (error: any) {
    console.error('Create order error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e: any) => e.message);
      return NextResponse.json(
        createErrorResponse(messages.join(', ')),
        { status: 400 }
      );
    }

    return NextResponse.json(
      createErrorResponse('เกิดข้อผิดพลาดในการสร้างคำสั่งซื้อ'),
      { status: 500 }
    );
  }
}