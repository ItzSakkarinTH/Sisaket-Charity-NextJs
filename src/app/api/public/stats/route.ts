import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();

    // ดึงคำสั่งซื้อทั้งหมดที่ไม่ถูกยกเลิก
    const orders = await Order.find({ status: { $ne: 'cancelled' } }).lean();

    const totalOrders = orders.length;
    const totalShirts = orders.reduce(
      (sum, order) => sum + order.items.reduce((s, item) => s + item.quantity, 0),
      0
    );
    const totalRevenue = orders.reduce((sum, order) => sum + order.grandTotal, 0);

    return NextResponse.json({
      success: true,
      stats: {
        totalOrders,
        totalShirts,
        totalRevenue,
      },
    });
  } catch (error) {
    console.error('Fetch public stats error:', error);
    return NextResponse.json({ success: false, message: 'เกิดข้อผิดพลาด' }, { status: 500 });
  }
}
