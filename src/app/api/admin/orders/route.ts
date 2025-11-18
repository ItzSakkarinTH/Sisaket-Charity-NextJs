import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import { getUserFromRequest, createErrorResponse } from '@/lib/auth';

// GET - ดึงคำสั่งซื้อทั้งหมด (Admin only)
export async function GET(request: NextRequest) {
  try {
    const user = getUserFromRequest(request);

    if (!user) {
      return NextResponse.json(
        createErrorResponse('กรุณาเข้าสู่ระบบ', 401),
        { status: 401 }
      );
    }

    // ตรวจสอบว่าเป็น admin หรือไม่
    if (user.role !== 'admin') {
      return NextResponse.json(
        createErrorResponse('คุณไม่มีสิทธิ์เข้าถึงข้อมูลนี้', 403),
        { status: 403 }
      );
    }

    await connectDB();

    // ดึงคำสั่งซื้อทั้งหมด พร้อมข้อมูล user
    const orders = await Order.find()
      .populate('userId', 'username email')
      .sort({ createdAt: -1 })
      .lean();

    // คำนวณสถิติ
    const stats = {
      total: orders.length,
      pending: orders.filter((o) => o.status === 'pending').length,
      confirmed: orders.filter((o) => o.status === 'confirmed').length,
      paid: orders.filter((o) => o.status === 'paid').length,
      shipped: orders.filter((o) => o.status === 'shipped').length,
      completed: orders.filter((o) => o.status === 'completed').length,
      cancelled: orders.filter((o) => o.status === 'cancelled').length,
      totalRevenue: orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.grandTotal, 0),
      totalQuantity: orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => {
          return (
            sum +
            o.items.reduce(
              (itemSum: number, item: { quantity: number }) => itemSum + item.quantity,
              0
            )
          );
        }, 0),
    };
    
    return NextResponse.json({
      success: true,
      data: orders,
      stats,
    });
  } catch (error: any) {
    console.error('Get admin orders error:', error);
    return NextResponse.json(
      createErrorResponse('เกิดข้อผิดพลาดในการดึงข้อมูล'),
      { status: 500 }
    );
  }
}

// PATCH - อัพเดทสถานะคำสั่งซื้อ (Admin only)
export async function PATCH(request: NextRequest) {
  try {
    const user = getUserFromRequest(request);

    if (!user) {
      return NextResponse.json(
        createErrorResponse('กรุณาเข้าสู่ระบบ', 401),
        { status: 401 }
      );
    }

    // ตรวจสอบว่าเป็น admin หรือไม่
    if (user.role !== 'admin') {
      return NextResponse.json(
        createErrorResponse('คุณไม่มีสิทธิ์ดำเนินการนี้', 403),
        { status: 403 }
      );
    }

    const body = await request.json();
    const { orderId, status } = body;

    if (!orderId || !status) {
      return NextResponse.json(
        createErrorResponse('กรุณาระบุ orderId และ status'),
        { status: 400 }
      );
    }

    // ตรวจสอบว่า status ที่ส่งมาถูกต้อง
    const validStatuses = ['pending', 'confirmed', 'paid', 'shipped', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        createErrorResponse('สถานะไม่ถูกต้อง'),
        { status: 400 }
      );
    }

    await connectDB();

    // อัพเดทสถานะ
    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!order) {
      return NextResponse.json(
        createErrorResponse('ไม่พบคำสั่งซื้อนี้'),
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'อัพเดทสถานะสำเร็จ',
      data: order,
    });
  } catch (error: any) {
    console.error('Update order status error:', error);
    return NextResponse.json(
      createErrorResponse('เกิดข้อผิดพลาดในการอัพเดทสถานะ'),
      { status: 500 }
    );
  }
}
