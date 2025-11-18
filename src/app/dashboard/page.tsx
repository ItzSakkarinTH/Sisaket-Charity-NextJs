'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Stats {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<Stats>({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ดึงข้อมูล user
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // ดึงสถิติการสั่งซื้อ
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/orders', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const orders = data.data;

        setStats({
          totalOrders: orders.length,
          pendingOrders: orders.filter((o: any) => o.status === 'pending').length,
          completedOrders: orders.filter((o: any) => o.status === 'completed').length,
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>ยินดีต้อนรับ, {user?.username || 'User'}! 👋</h1>
        <p style={styles.subtitle}>
          เสื้อสู่ขวัญบ้าน บายศรีเมือง รุ่งเรือง 243 ปี
        </p>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>📦</div>
          <div style={styles.statContent}>
            <div style={styles.statNumber}>
              {loading ? '...' : stats.totalOrders}
            </div>
            <div style={styles.statLabel}>คำสั่งซื้อทั้งหมด</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, background: '#fef5e7' }}>⏳</div>
          <div style={styles.statContent}>
            <div style={styles.statNumber}>
              {loading ? '...' : stats.pendingOrders}
            </div>
            <div style={styles.statLabel}>รอดำเนินการ</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, background: '#eafaf1' }}>✅</div>
          <div style={styles.statContent}>
            <div style={styles.statNumber}>
              {loading ? '...' : stats.completedOrders}
            </div>
            <div style={styles.statLabel}>เสร็จสิ้น</div>
          </div>
        </div>
      </div>

      <div style={styles.infoSection}>
        <div style={styles.infoCard}>
          <h2 style={styles.infoTitle}>ข้อมูลการจัดส่ง 🚚</h2>
          <div style={styles.infoContent}>
            <p style={styles.infoParagraph}>
              <strong>ค่าจัดส่ง:</strong>
            </p>
            <ul style={styles.infoList}>
              <li>ตัวแรก: 50 บาท</li>
              <li>ตัวถัดไป: เพิ่มตัวละ 10 บาท</li>
            </ul>
            <p style={styles.infoExample}>
              ตัวอย่าง: สั่ง 3 ตัว = 50 + 10 + 10 = 70 บาท
            </p>
          </div>
        </div>

        <div style={styles.infoCard}>
          <h2 style={styles.infoTitle}>ขนาดเสื้อที่มีให้เลือก 👕</h2>
          <div style={styles.sizeGrid}>
            {['S', 'M', 'L', 'XL', 'XXL', '3XL'].map((size) => (
              <div key={size} style={styles.sizeTag}>
                {size}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.actionSection}>
        <Link href="/dashboard/order">
          <button style={styles.primaryButton}>
            🛒 สั่งซื้อเสื้อตอนนี้
          </button>
        </Link>
        <Link href="/dashboard/history">
          <button style={styles.secondaryButton}>
            📋 ดูประวัติการสั่งซื้อ
          </button>
        </Link>
      </div>

      <div style={styles.purposeSection}>
        <div style={styles.purposeCard}>
          <h3 style={styles.purposeTitle}>🎯 วัตถุประสงค์</h3>
          <p style={styles.purposeText}>
            รายได้จากการขายเสื้อหลังหักค่าใช้จ่าย จะนำมาเป็นเงินจัดงาน
            สู่ขวัญบ้าน บายศรีเมือง รุ่งเรือง 243 ปี เพื่อส่งเสริมและอนุรักษ์
            วัฒนธรรมท้องถิ่นของจังหวัดศรีสะเกษ
          </p>
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '40px',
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
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  statCard: {
    background: 'white',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  statIcon: {
    width: '60px',
    height: '60px',
    borderRadius: '12px',
    background: '#ebf4ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
  },
  statContent: {
    flex: 1,
  },
  statNumber: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '4px',
  },
  statLabel: {
    fontSize: '14px',
    color: '#718096',
  },
  infoSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  infoCard: {
    background: 'white',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  infoTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '16px',
  },
  infoContent: {
    color: '#4a5568',
  },
  infoParagraph: {
    marginBottom: '12px',
    fontSize: '16px',
  },
  infoList: {
    marginLeft: '20px',
    marginBottom: '16px',
    lineHeight: '1.8',
  },
  infoExample: {
    padding: '12px',
    background: '#f7fafc',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#2d3748',
  },
  sizeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
  },
  sizeTag: {
    padding: '12px',
    background: '#f7fafc',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#2d3748',
    border: '2px solid #e2e8f0',
  },
  actionSection: {
    display: 'flex',
    gap: '20px',
    marginBottom: '40px',
    flexWrap: 'wrap',
  },
  primaryButton: {
    flex: 1,
    padding: '16px 32px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: 'white',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'transform 0.2s',
    minWidth: '200px',
  },
  secondaryButton: {
    flex: 1,
    padding: '16px 32px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#667eea',
    background: 'white',
    border: '2px solid #667eea',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'transform 0.2s',
    minWidth: '200px',
  },
  purposeSection: {
    marginBottom: '20px',
  },
  purposeCard: {
    background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
    borderRadius: '16px',
    padding: '32px',
    border: '2px solid #667eea30',
  },
  purposeTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '16px',
  },
  purposeText: {
    fontSize: '16px',
    color: '#4a5568',
    lineHeight: '1.8',
  },
};