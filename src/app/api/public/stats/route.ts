import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import { NextResponse } from 'next/server';

interface OrderItem {
  quantity: number;
  price: number;
  size: string;
  color: string;
}

interface OrderType {
  items: OrderItem[];
  grandTotal: number;
  status: string;
  _id: string;
  createdAt: Date;
}

export async function GET() {
  try {
    await connectDB();
    
    // ดึงคำสั่งซื้อทั้งหมดที่ไม่ถูกยกเลิก
    const orders = await Order.find({ status: { $ne: 'cancelled' } }).lean() as unknown as OrderType[];
    
    const totalOrders = orders.length;
    
    const totalShirts = orders.reduce(
      (sum: number, order) => sum + order.items.reduce((s: number, item) => s + item.quantity, 0),
      0
    );
    
    const totalRevenue = orders.reduce((sum: number, order) => sum + order.grandTotal, 0);
    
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