'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const SHIRT_PRICE = 250;
const SIZES = ['S', 'M', 'L', 'XL', 'XXL', '3XL'];

interface OrderItem {
  size: string;
  quantity: number;
  price: number;
}

export default function OrderPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    address: {
      street: '',
      district: '',
      province: 'ศรีสะเกษ',
      postalCode: '',
    },
    notes: '',
  });
  const [items, setItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const u = JSON.parse(userData);
      setUser(u);
      setFormData((prev) => ({
        ...prev,
        customerName: u.username,
        customerEmail: u.email,
        customerPhone: u.phone,
      }));
    }
  }, []);

  const handleAddItem = () => {
    setItems([...items, { size: 'M', quantity: 1, price: SHIRT_PRICE }]);
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index: number, field: string, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const calculateTotals = () => {
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingCost = totalQuantity > 0 ? 50 + (totalQuantity - 1) * 10 : 0;
    const grandTotal = totalPrice + shippingCost;

    return { totalQuantity, totalPrice, shippingCost, grandTotal };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (items.length === 0) {
      setError('กรุณาเพิ่มรายการเสื้ออย่างน้อย 1 รายการ');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...formData, items }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'เกิดข้อผิดพลาด');
      }

      setSuccess(true);
      setTimeout(() => {
        router.push('/dashboard/history');
      }, 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const totals = calculateTotals();

  if (success) {
    return (
      <div style={styles.successContainer}>
        <div style={styles.successCard}>
          <div style={styles.successIcon}>✅</div>
          <h2 style={styles.successTitle}>สั่งซื้อสำเร็จ!</h2>
          <p style={styles.successText}>
            กำลังนำคุณไปยังหน้าประวัติการสั่งซื้อ...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>สั่งซื้อเสื้อ 🛒</h1>
      <p style={styles.subtitle}>เสื้อเฉลิมฉลองเมือง 243 ปี - ราคา {SHIRT_PRICE} บาท/ตัว</p>

      {error && <div style={styles.errorBox}>{error}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>ข้อมูลผู้สั่ง</h2>
          <div style={styles.grid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>ชื่อผู้สั่ง *</label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) =>
                  setFormData({ ...formData, customerName: e.target.value })
                }
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>อีเมล *</label>
              <input
                type="email"
                value={formData.customerEmail}
                onChange={(e) =>
                  setFormData({ ...formData, customerEmail: e.target.value })
                }
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>เบอร์โทรศัพท์ *</label>
              <input
                type="tel"
                value={formData.customerPhone}
                onChange={(e) =>
                  setFormData({ ...formData, customerPhone: e.target.value })
                }
                required
                style={styles.input}
              />
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>ที่อยู่จัดส่ง</h2>
          <div style={styles.inputGroup}>
            <label style={styles.label}>ที่อยู่ *</label>
            <textarea
              value={formData.address.street}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  address: { ...formData.address, street: e.target.value },
                })
              }
              required
              style={{ ...styles.input, minHeight: '80px' }}
            />
          </div>

          <div style={styles.grid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>อำเภอ *</label>
              <input
                type="text"
                value={formData.address.district}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: { ...formData.address, district: e.target.value },
                  })
                }
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>จังหวัด *</label>
              <input
                type="text"
                value={formData.address.province}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: { ...formData.address, province: e.target.value },
                  })
                }
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>รหัสไปรษณีย์ *</label>
              <input
                type="text"
                value={formData.address.postalCode}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: { ...formData.address, postalCode: e.target.value },
                  })
                }
                required
                pattern="[0-9]{5}"
                style={styles.input}
              />
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <div style={styles.itemsHeader}>
            <h2 style={styles.sectionTitle}>รายการเสื้อ</h2>
            <button type="button" onClick={handleAddItem} style={styles.addButton}>
              + เพิ่มรายการ
            </button>
          </div>

          {items.map((item, index) => (
            <div key={index} style={styles.itemCard}>
              <div style={styles.itemGrid}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>ขนาด</label>
                  <select
                    value={item.size}
                    onChange={(e) => handleItemChange(index, 'size', e.target.value)}
                    style={styles.input}
                  >
                    {SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>จำนวน</label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      handleItemChange(index, 'quantity', parseInt(e.target.value))
                    }
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>ราคา</label>
                  <input
                    type="text"
                    value={`${item.price * item.quantity} บาท`}
                    disabled
                    style={{ ...styles.input, background: '#f7fafc' }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleRemoveItem(index)}
                style={styles.removeButton}
              >
                ลบ
              </button>
            </div>
          ))}

          {items.length === 0 && (
            <div style={styles.emptyState}>
              <p>ยังไม่มีรายการเสื้อ กรุณาเพิ่มรายการ</p>
            </div>
          )}
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>หมายเหตุ</h2>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="หมายเหตุเพิ่มเติม (ถ้ามี)"
            style={{ ...styles.input, minHeight: '80px' }}
          />
        </div>

        <div style={styles.summaryCard}>
          <h3 style={styles.summaryTitle}>สรุปการสั่งซื้อ</h3>
          <div style={styles.summaryRow}>
            <span>จำนวนเสื้อ:</span>
            <span>{totals.totalQuantity} ตัว</span>
          </div>
          <div style={styles.summaryRow}>
            <span>ราคาเสื้อ:</span>
            <span>{totals.totalPrice.toLocaleString()} บาท</span>
          </div>
          <div style={styles.summaryRow}>
            <span>ค่าจัดส่ง:</span>
            <span>{totals.shippingCost} บาท</span>
          </div>
          <div style={styles.summaryDivider} />
          <div style={{ ...styles.summaryRow, fontSize: '20px', fontWeight: 'bold' }}>
            <span>รวมทั้งสิ้น:</span>
            <span style={{ color: '#667eea' }}>
              {totals.grandTotal.toLocaleString()} บาท
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || items.length === 0}
          style={{
            ...styles.submitButton,
            opacity: loading || items.length === 0 ? 0.5 : 1,
          }}
        >
          {loading ? 'กำลังดำเนินการ...' : 'ยืนยันการสั่งซื้อ'}
        </button>
      </form>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
  },
  title: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '18px',
    color: '#718096',
    marginBottom: '30px',
  },
  errorBox: {
    padding: '16px',
    background: '#fed7d7',
    color: '#c53030',
    borderRadius: '12px',
    marginBottom: '20px',
  },
  form: {},
  section: {
    background: 'white',
    borderRadius: '16px',
    padding: '30px',
    marginBottom: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
  },
  inputGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '16px',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  itemsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  addButton: {
    padding: '10px 20px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  itemCard: {
    background: '#f7fafc',
    padding: '20px',
    borderRadius: '12px',
    marginBottom: '16px',
    position: 'relative',
  },
  itemGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '16px',
    marginBottom: '12px',
  },
  removeButton: {
    padding: '8px 16px',
    background: '#fc8181',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  emptyState: {
    padding: '40px',
    textAlign: 'center',
    color: '#a0aec0',
  },
  summaryCard: {
    background: '#f7fafc',
    padding: '24px',
    borderRadius: '12px',
    marginBottom: '20px',
  },
  summaryTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '16px',
    color: '#2d3748',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px',
    fontSize: '16px',
    color: '#4a5568',
  },
  summaryDivider: {
    height: '1px',
    background: '#cbd5e0',
    margin: '16px 0',
  },
  submitButton: {
    width: '100%',
    padding: '16px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: 'white',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
  },
  successContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
  },
  successCard: {
    textAlign: 'center',
    padding: '40px',
    background: 'white',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  successIcon: {
    fontSize: '64px',
    marginBottom: '20px',
  },
  successTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '10px',
  },
  successText: {
    fontSize: '18px',
    color: '#718096',
  },
};