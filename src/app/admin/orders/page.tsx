'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';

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
  userId: {
    username: string;
    email: string;
  };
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

interface Stats {
  total: number;
  pending: number;
  confirmed: number;
  paid: number;
  shipped: number;
  completed: number;
  cancelled: number;
  totalRevenue: number;
  totalShirts: number;
}

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  
  const [editingStatusId, setEditingStatusId] = useState<string | null>(null);

  useEffect(() => {
    // ตรวจสอบสิทธิ์ admin
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    fetchOrders();
  }, [router]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/admin/orders', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('ไม่สามารถดึงข้อมูลได้');
      }

      const data = await response.json();
      setOrders(data.data);
      setStats(data.stats);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/admin/orders', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderId, status }),
      });

      if (!response.ok) {
        throw new Error('ไม่สามารถอัพเดทสถานะได้');
      }

      // Refresh orders
      fetchOrders();
      setSelectedOrder(null);
      alert('อัพเดทสถานะสำเร็จ');
    } catch (err: any) {
      alert(err.message);
    }
  };

  const filteredOrders =
    filterStatus === 'all'
      ? orders
      : orders.filter((order) => order.status === filterStatus);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  return (
    <div>
    <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>จัดการคำสั่งซื้อ (Admin) 👨‍💼</h1>
          <p style={styles.subtitle}>จัดการและติดตามสถานะคำสั่งซื้อทั้งหมด</p>
        </div>

        {stats && (
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>{stats.total}</div>
              <div style={styles.statLabel}>คำสั่งซื้อทั้งหมด</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>{stats.totalShirts}</div>
              <div style={styles.statLabel}>เสื้อที่ขายได้</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>
                ฿{stats.totalRevenue.toLocaleString()}
              </div>
              <div style={styles.statLabel}>รายได้รวม</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>{stats.pending}</div>
              <div style={styles.statLabel}>รอดำเนินการ</div>
            </div>
          </div>
        )}

        <div style={styles.filterSection}>
          <label style={styles.filterLabel}>กรองตามสถานะ:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={styles.filterSelect}
          >
            <option value="all">ทั้งหมด ({orders.length})</option>
            {Object.keys(ORDER_STATUS).map((key) => (
              <option key={key} value={key}>
                {ORDER_STATUS[key].label} (
                {orders.filter((o) => o.status === key).length})
              </option>
            ))}
          </select>
        </div>

        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>เลขที่</th>
                <th style={styles.th}>ลูกค้า</th>
                <th style={styles.th}>จำนวน</th>
                <th style={styles.th}>ยอดรวม</th>
                <th style={styles.th}>สถานะ</th>
                <th style={styles.th}>วันที่</th>
                <th style={styles.th}>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order._id} style={styles.tr}>
                  <td style={styles.td}>#{order._id.slice(-8)}</td>
                  <td style={styles.td}>
                    <div style={styles.customerInfo}>
                      <div style={styles.customerName}>{order.customerName}</div>
                      <div style={styles.customerEmail}>{order.customerEmail}</div>
                    </div>
                  </td>
                  <td style={styles.td}>
                    {order.items.reduce((sum, item) => sum + item.quantity, 0)} ตัว
                  </td>
                  <td style={styles.td}>
                    <strong>฿{order.grandTotal.toLocaleString()}</strong>
                  </td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        color: ORDER_STATUS[order.status]?.color,
                        background: ORDER_STATUS[order.status]?.bg,
                      }}
                    >
                      {ORDER_STATUS[order.status]?.label}
                    </span>
                  </td>
                  <td style={styles.td}>{formatDate(order.createdAt)}</td>
                  <td style={styles.td}>
                    {/* ปุ่มดูรายละเอียด */}
                    <button
                      onClick={() => setSelectedOrder(order)}
                      style={styles.viewButton}
                    >
                      ดูรายละเอียด
                    </button>

                    {/* ปุ่มเปลี่ยนสถานะ → เปิด dropdown */}
                    {editingStatusId === order._id ? (
                      <select
                        value={order.status}
                        onChange={(e) => {
                          updateOrderStatus(order._id, e.target.value);
                          setEditingStatusId(null);
                        }}
                        style={{
                          ...styles.statusSelect,
                          marginLeft: '8px'
                        }}
                      >
                        {Object.keys(ORDER_STATUS).map((key) => (
                          <option key={key} value={key}>
                            {ORDER_STATUS[key].label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <button
                        onClick={() => setEditingStatusId(order._id)}
                        style={{
                          ...styles.statusButton,
                          marginLeft: '8px'
                        }}
                      >
                        เปลี่ยนสถานะ
                      </button>
                    )}

                    {/* ปุ่ม ✓ เปลี่ยนเป็นเสร็จสิ้น */}
                    <button
                      onClick={() => updateOrderStatus(order._id, 'completed')}
                      style={{
                        ...styles.completeButton,
                        marginLeft: '8px'
                      }}
                      title="ทำรายการเสร็จสิ้น"
                    >
                      ✓
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div style={styles.emptyState}>
              <p>ไม่พบคำสั่งซื้อ</p>
            </div>
          )}
        </div>

        {selectedOrder && (
          <div style={styles.modal} onClick={() => setSelectedOrder(null)}>
            <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <div style={styles.modalHeader}>
                <h2 style={styles.modalTitle}>รายละเอียดคำสั่งซื้อ</h2>
                <button
                  onClick={() => setSelectedOrder(null)}
                  style={styles.closeButton}
                >
                  ×
                </button>
              </div>

              <div style={styles.modalBody}>
                <div style={styles.modalSection}>
                  <h3 style={styles.sectionTitle}>ข้อมูลคำสั่งซื้อ</h3>
                  <p>
                    <strong>เลขที่:</strong> #{selectedOrder._id}
                  </p>
                  <p>
                    <strong>วันที่:</strong> {formatDate(selectedOrder.createdAt)}
                  </p>
                  <div style={styles.statusControl}>
                    <label>
                      <strong>สถานะ:</strong>
                    </label>
                    <select
                      value={selectedOrder.status}
                      onChange={(e) =>
                        updateOrderStatus(selectedOrder._id, e.target.value)
                      }
                      style={styles.statusSelect}
                    >
                      {Object.keys(ORDER_STATUS).map((key) => (
                        <option key={key} value={key}>
                          {ORDER_STATUS[key].label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={styles.modalSection}>
                  <h3 style={styles.sectionTitle}>ข้อมูลลูกค้า</h3>
                  <p>
                    <strong>ชื่อ:</strong> {selectedOrder.customerName}
                  </p>
                  <p>
                    <strong>อีเมล:</strong> {selectedOrder.customerEmail}
                  </p>
                  <p>
                    <strong>เบอร์โทร:</strong> {selectedOrder.customerPhone}
                  </p>
                  <p>
                    <strong>ที่อยู่:</strong>
                    <br />
                    {selectedOrder.address.street}
                    <br />
                    อำเภอ{selectedOrder.address.district} จังหวัด
                    {selectedOrder.address.province} {selectedOrder.address.postalCode}
                  </p>
                </div>

                <div style={styles.modalSection}>
                  <h3 style={styles.sectionTitle}>รายการสินค้า</h3>
                  <table style={styles.itemTable}>
                    <thead>
                      <tr>
                        <th style={styles.itemTh}>ขนาด</th>
                        <th style={styles.itemTh}>จำนวน</th>
                        <th style={styles.itemTh}>ราคา</th>
                        <th style={styles.itemTh}>รวม</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedOrder.items.map((item, index) => (
                        <tr key={index}>
                          <td style={styles.itemTd}>{item.size}</td>
                          <td style={styles.itemTd}>{item.quantity}</td>
                          <td style={styles.itemTd}>฿{item.price}</td>
                          <td style={styles.itemTd}>
                            ฿{(item.price * item.quantity).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {selectedOrder.notes && (
                  <div style={styles.modalSection}>
                    <h3 style={styles.sectionTitle}>หมายเหตุ</h3>
                    <p style={styles.notes}>{selectedOrder.notes}</p>
                  </div>
                )}

                <div style={styles.modalSection}>
                  <h3 style={styles.sectionTitle}>สรุปยอด</h3>
                  <div style={styles.summaryRow}>
                    <span>ราคาเสื้อ:</span>
                    <span>฿{selectedOrder.totalPrice.toLocaleString()}</span>
                  </div>
                  <div style={styles.summaryRow}>
                    <span>ค่าจัดส่ง:</span>
                    <span>฿{selectedOrder.shippingCost}</span>
                  </div>
                  <div style={styles.divider}></div>
                  <div style={{ ...styles.summaryRow, fontWeight: 'bold', fontSize: '20px' }}>
                    <span>รวมทั้งสิ้น:</span>
                    <span style={{ color: '#667eea' }}>
                      ฿{selectedOrder.grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '1200px',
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
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  statCard: {
    background: 'white',
    padding: '24px',
    borderRadius: '16px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: '8px',
  },
  statLabel: {
    fontSize: '14px',
    color: '#718096',
  },
  filterSection: {
    background: 'white',
    padding: '20px',
    borderRadius: '12px',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  filterLabel: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2d3748',
  },
  filterSelect: {
    padding: '10px 16px',
    fontSize: '16px',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    outline: 'none',
    cursor: 'pointer',
  },
  tableContainer: {
    background: 'white',
    borderRadius: '16px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    overflow: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    padding: '16px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#2d3748',
    borderBottom: '2px solid #e2e8f0',
    background: '#f7fafc',
  },
  tr: {
    borderBottom: '1px solid #e2e8f0',
    transition: 'background 0.2s',
  },
  td: {
    padding: '16px',
    color: '#4a5568',
  },
  customerInfo: {},
  customerName: {
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '4px',
  },
  customerEmail: {
    fontSize: '14px',
    color: '#718096',
  },
  statusBadge: {
    display: 'inline-block',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
  },
  viewButton: {
    padding: '8px 16px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
  },
  emptyState: {
    padding: '40px',
    textAlign: 'center',
    color: '#a0aec0',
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
    maxWidth: '700px',
    width: '100%',
    maxHeight: '90vh',
    overflow: 'auto',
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
    padding: 0,
    width: '40px',
    height: '40px',
  },
  modalBody: {
    padding: '24px',
  },
  modalSection: {
    marginBottom: '24px',
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '12px',
  },
  statusControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginTop: '12px',
  },
  statusSelect: {
    padding: '8px 12px',
    fontSize: '16px',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    outline: 'none',
    cursor: 'pointer',
  },
  itemTable: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  itemTh: {
    padding: '12px',
    textAlign: 'left',
    fontWeight: '600',
    borderBottom: '2px solid #e2e8f0',
    background: '#f7fafc',
  },
  itemTd: {
    padding: '12px',
    borderBottom: '1px solid #e2e8f0',
  },
  notes: {
    padding: '12px',
    background: '#f7fafc',
    borderRadius: '8px',
    color: '#4a5568',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    fontSize: '16px',
    color: '#2d3748',
  },
  divider: {
    height: '1px',
    background: '#e2e8f0',
    margin: '12px 0',
  },
  statusButton: {
  padding: '6px 12px',
  borderRadius: '6px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '14px',
},

completeButton: {
  padding: '6px 10px',
  background: '#38a169',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  fontWeight: 'bold',
  cursor: 'pointer',
  fontSize: '16px',
},
};