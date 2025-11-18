import mongoose, { Schema, Model } from 'mongoose';

export interface IOrderItem {
  size: 'S' | 'M' | 'L' | 'XL' | 'XXL' | '3XL';
  quantity: number;
  price: number;
}

export interface IOrder {
  _id: string;
  userId: mongoose.Types.ObjectId;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: {
    street: string;
    district: string;
    province: string;
    postalCode: string;
  };
  items: IOrderItem[];
  totalPrice: number;
  shippingCost: number;
  grandTotal: number;
  status: 'pending' | 'confirmed' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  paymentSlip?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

type OrderModel = Model<IOrder>;

const OrderItemSchema = new Schema<IOrderItem>(
  {
    size: {
      type: String,
      enum: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder, OrderModel>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    customerName: {
      type: String,
      required: [true, 'กรุณากรอกชื่อผู้สั่ง'],
      trim: true,
    },
    customerEmail: {
      type: String,
      required: [true, 'กรุณากรอกอีเมล'],
      lowercase: true,
      trim: true,
    },
    customerPhone: {
      type: String,
      required: [true, 'กรุณากรอกเบอร์โทรศัพท์'],
    },
    address: {
      street: {
        type: String,
        required: [true, 'กรุณากรอกที่อยู่'],
      },
      district: {
        type: String,
        required: [true, 'กรุณากรอกอำเภอ'],
      },
      province: {
        type: String,
        required: [true, 'กรุณากรอกจังหวัด'],
      },
      postalCode: {
        type: String,
        required: [true, 'กรุณากรอกรหัสไปรษณีย์'],
      },
    },
    items: {
      type: [OrderItemSchema],
      required: true,
      validate: {
        validator: function (items: IOrderItem[]) {
          return items && items.length > 0;
        },
        message: 'กรุณาเลือกสินค้าอย่างน้อย 1 รายการ',
      },
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    shippingCost: {
      type: Number,
      required: true,
      min: 0,
    },
    grandTotal: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'paid', 'shipped', 'completed', 'cancelled'],
      default: 'pending',
    },
    paymentSlip: String,
    notes: String,
  },
  {
    timestamps: true,
  }
);

// คำนวณค่าจัดส่ง: ตัวแรก 50 บาท, ตัวถัดไป +10 บาท/ตัว
OrderSchema.pre('save', function (next) {
  const totalQuantity = this.items.reduce((sum, item) => sum + item.quantity, 0);
  
  if (totalQuantity > 0) {
    this.shippingCost = 50 + (totalQuantity - 1) * 10;
  } else {
    this.shippingCost = 0;
  }
  
  this.totalPrice = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  this.grandTotal = this.totalPrice + this.shippingCost;
  
  next();
});

const Order = mongoose.models.Order || mongoose.model<IOrder, OrderModel>('Order', OrderSchema);

export default Order;