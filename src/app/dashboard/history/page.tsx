'use client';

import { useState, useEffect } from 'react';

const ORDER_STATUS: { [key: string]: { label: string; color: string; bg: string } } = {
  pending: { label: 'รอดำเนินการ', color: '#d69e2e', bg: '#fef5e7' },
  confirmed: { label: 'ยืนยันคำสั่งซื้อ', color: '#3182ce', bg: '#ebf8ff' },
  paid: { label: 'ชำระเงินแล้ว', color: '#38a169', bg: '#f0fff4' },
  shipped: { label: 'จัดส่งแล้ว', color: '#805ad5', bg: '#faf5ff' },
  completed: { label: 'เสร็จสิ้น', color: '#38a169', bg: '#f0fff4' },
  cancelled: { label: 'ยกเลิก', color: '#e53e3e', bg: '#fff5f5' },
};

interface Order {
  _id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: {
    street: string;
    district: string;
    province: string;
    postalCode: string;
  };
  items: Array<{
    size: string;
    quantity: number;
    price: number;
  }>;
  totalPrice: number;
  shippingCost: number;
  grandTotal: number;
  status: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/orders', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('ไม่สามารถดึงข้อมูลได้');
      }

      const data = await response.json();
      setOrders(data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <div style={styles.errorIcon}>❌</div>
        <h2 style={styles.errorTitle}>เกิดข้อผิดพลาด</h2>
        <p style={styles.errorText}>{error}</p>
        <button onClick={fetchOrders} style={styles.retryButton}>
          ลองอีกครั้ง
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>ประวัติการสั่งซื้อ 📋</h1>
        <p style={styles.subtitle}>คำสั่งซื้อทั้งหมด {orders.length} รายการ</p>
      </div>

      {orders.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📦</div>
          <h2 style={styles.emptyTitle}>ยังไม่มีประวัติการสั่งซื้อ</h2>
          <p style={styles.emptyText}>เริ่มสั่งซื้อเสื้อเฉลิมฉลองเมือง 243 ปี ได้เลย!</p>
          <button
            onClick={() => (window.location.href = '/dashboard/order')}
            style={styles.orderButton}
          >
            สั่งซื้อเสื้อ
          </button>
        </div>
      ) : (
        <div style={styles.ordersGrid}>
          {orders.map((order) => (
            <div key={order._id} style={styles.orderCard}>
              <div style={styles.orderHeader}>
                <div>
                  <div style={styles.orderNumber}>#{order._id.slice(-8)}</div>
                  <div style={styles.orderDate}>{formatDate(order.createdAt)}</div>
                </div>
                <div
                  style={{
                    ...styles.statusBadge,
                    color: ORDER_STATUS[order.status]?.color || '#718096',
                    background: ORDER_STATUS[order.status]?.bg || '#f7fafc',
                  }}
                >
                  {ORDER_STATUS[order.status]?.label || order.status}
                </div>
              </div>

              <div style={styles.orderBody}>
                <div style={styles.itemsSection}>
                  <h3 style={styles.itemsTitle}>รายการเสื้อ:</h3>
                  {order.items.map((item, index) => (
                    <div key={index} style={styles.itemRow}>
                      <span>
                        ขนาด {item.size} × {item.quantity}
                      </span>
                      <span>{(item.price * item.quantity).toLocaleString()} บาท</span>
                    </div>
                  ))}
                </div>

                <div style={styles.divider}></div>

                <div style={styles.totalsSection}>
                  <div style={styles.totalRow}>
                    <span>ราคาเสื้อ:</span>
                    <span>{order.totalPrice.toLocaleString()} บาท</span>
                  </div>
                  <div style={styles.totalRow}>
                    <span>ค่าจัดส่ง:</span>
                    <span>{order.shippingCost} บาท</span>
                  </div>
                  <div style={{ ...styles.totalRow, fontWeight: 'bold', fontSize: '18px' }}>
                    <span>รวมทั้งสิ้น:</span>
                    <span style={{ color: '#667eea' }}>
                      {order.grandTotal.toLocaleString()} บาท
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedOrder(order)}
                style={styles.detailButton}
              >
                ดูรายละเอียด
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedOrder && (
        <div style={styles.modal} onClick={() => setSelectedOrder(null)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>รายละเอียดคำสั่งซื้อ</h2>
              <button onClick={() => setSelectedOrder(null)} style={styles.closeButton}>
                ×
              </button>
            </div>

            <div style={styles.modalBody}>
              <div style={styles.modalSection}>
                <h3 style={styles.modalSectionTitle}>ข้อมูลคำสั่งซื้อ</h3>
                <p>
                  <strong>เลขที่:</strong> #{selectedOrder._id}
                </p>
                <p>
                  <strong>วันที่:</strong> {formatDate(selectedOrder.createdAt)}
                </p>
                <p>
                  <strong>สถานะ:</strong>{' '}
                  <span
                    style={{
                      ...styles.statusBadge,
                      color: ORDER_STATUS[selectedOrder.status]?.color,
                      background: ORDER_STATUS[selectedOrder.status]?.bg,
                    }}
                  >
                    {ORDER_STATUS[selectedOrder.status]?.label}
                  </span>
                </p>
              </div>

              <div style={styles.modalSection}>
                <h3 style={styles.modalSectionTitle}>ข้อมูลผู้สั่ง</h3>
                <p>
                  <strong>ชื่อ:</strong> {selectedOrder.customerName}
                </p>
                <p>
                  <strong>อีเมล:</strong> {selectedOrder.customerEmail}
                </p>
                <p>
                  <strong>เบอร์โทร:</strong> {selectedOrder.customerPhone}
                </p>
              </div>

              <div style={styles.modalSection}>
                <h3 style={styles.modalSectionTitle}>ที่อยู่จัดส่ง</h3>
                <p>
                  {selectedOrder.address.street}
                  <br />
                  อำเภอ{selectedOrder.address.district} จังหวัด
                  {selectedOrder.address.province}
                  <br />
                  {selectedOrder.address.postalCode}
                </p>
              </div>

              <div style={styles.modalSection}>
                <h3 style={styles.modalSectionTitle}>รายการสินค้า</h3>
                {selectedOrder.items.map((item, index) => (
                  <div key={index} style={styles.modalItemRow}>
                    <span>
                      ขนาด {item.size} × {item.quantity}
                    </span>
                    <span>{(item.price * item.quantity).toLocaleString()} บาท</span>
                  </div>
                ))}
              </div>

              {selectedOrder.notes && (
                <div style={styles.modalSection}>
                  <h3 style={styles.modalSectionTitle}>หมายเหตุ</h3>
                  <p>{selectedOrder.notes}</p>
                </div>
              )}

              <div style={styles.modalSection}>
                <h3 style={styles.modalSectionTitle}>สรุปยอด</h3>
                <div style={styles.modalTotalRow}>
                  <span>ราคาเสื้อ:</span>
                  <span>{selectedOrder.totalPrice.toLocaleString()} บาท</span>
                </div>
                <div style={styles.modalTotalRow}>
                  <span>ค่าจัดส่ง:</span>
                  <span>{selectedOrder.shippingCost} บาท</span>
                </div>
                <div style={styles.divider}></div>
                <div style={{ ...styles.modalTotalRow, fontWeight: 'bold', fontSize: '20px' }}>
                  <span>รวมทั้งสิ้น:</span>
                  <span style={{ color: '#667eea' }}>
                    {selectedOrder.grandTotal.toLocaleString()} บาท
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '30px',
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
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '50vh',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid #e2e8f0',
    borderTop: '5px solid #667eea',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    marginTop: '20px',
    fontSize: '16px',
    color: '#718096',
  },
  errorContainer: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  errorIcon: {
    fontSize: '64px',
    marginBottom: '20px',
  },
  errorTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '10px',
  },
  errorText: {
    fontSize: '16px',
    color: '#718096',
    marginBottom: '30px',
  },
  retryButton: {
    padding: '12px 30px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  emptyState: {
    textAlign: 'center',
    padding: '80px 20px',
    background: 'white',
    borderRadius: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  emptyIcon: {
    fontSize: '64px',
    marginBottom: '20px',
  },
  emptyTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '10px',
  },
  emptyText: {
    fontSize: '16px',
    color: '#718096',
    marginBottom: '30px',
  },
  orderButton: {
    padding: '14px 40px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  ordersGrid: {
    display: 'grid',
    gap: '20px',
  },
  orderCard: {
    background: 'white',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
  },
  orderNumber: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '4px',
  },
  orderDate: {
    fontSize: '14px',
    color: '#718096',
  },
  statusBadge: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
  },
  orderBody: {
    marginBottom: '20px',
  },
  itemsSection: {
    marginBottom: '16px',
  },
  itemsTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '12px',
  },
  itemRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    fontSize: '15px',
    color: '#4a5568',
  },
  divider: {
    height: '1px',
    background: '#e2e8f0',
    margin: '16px 0',
  },
  totalsSection: {},
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '6px 0',
    fontSize: '16px',
    color: '#2d3748',
  },
  detailButton: {
    width: '100%',
    padding: '12px',
    background: '#f7fafc',
    color: '#667eea',
    border: '2px solid #667eea',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
  },
  modalContent: {
    background: 'white',
    borderRadius: '20px',
    maxWidth: '600px',
    width: '100%',
    maxHeight: '90vh',
    overflow: 'auto',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px',
    borderBottom: '1px solid #e2e8f0',
  },
  modalTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2d3748',
  },
  closeButton: {
    background: 'transparent',
    border: 'none',
    fontSize: '36px',
    color: '#a0aec0',
    cursor: 'pointer',
    lineHeight: '1',
    padding: '0',
    width: '40px',
    height: '40px',
  },
  modalBody: {
    padding: '24px',
  },
  modalSection: {
    marginBottom: '24px',
  },
  modalSectionTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '12px',
  },
  modalItemRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    color: '#4a5568',
  },
  modalTotalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    fontSize: '16px',
    color: '#2d3748',
  },
};