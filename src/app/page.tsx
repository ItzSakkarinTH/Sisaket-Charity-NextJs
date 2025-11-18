'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function HomePage() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalShirts: 0,
    totalOrders: 0,
  });

  useEffect(() => {
    // ตรวจสอบว่า login แล้วหรือไม่
    const token = localStorage.getItem('token');
    if (token) {
      router.push('/dashboard');
    }

    // ดึงสถิติ (ถ้ามี API)
    // fetchStats();
  }, [router]);

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.title}>
            เสื้อสู่ขวัญบ้าน บายศรีเมือง<br />
            รุ่งเรือง 243 ปี
          </h1>
          <p style={styles.subtitle}>
            หอการค้าจังหวัดศรีสะเกษร่วมกับบริษัทประชารัฐรักสามัคคีศรีสะเกษ (วิสาหกิจเพื่อสังคม) จำกัด<br />
            จัดจำหน่ายเสื้อเฉลิมฉลองเมือง 243 ปี
          </p>
          
          <div style={styles.infoBox}>
            <p style={styles.infoText}>
              💰 รายได้จากการขายเสื้อหลังหักค่าใช้จ่าย<br />
              จะนำมาเป็นเงินจัดงาน สู่ขวัญบ้าน บายศรีเมือง รุ่งเรือง 243 ปี
            </p>
            <p style={styles.infoText}>
              🚚 <strong>ค่าจัดส่ง:</strong> ตัวแรก 50 บาท ตัวถัดไปเพิ่มตัวละ 10 บาท
            </p>
          </div>

          <div style={styles.statsContainer}>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>{stats.totalShirts}</div>
              <div style={styles.statLabel}>เสื้อที่ขายได้ (รวมทั้งสิ้น)</div>
            </div>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>{stats.totalOrders}</div>
              <div style={styles.statLabel}>จำนวนออร์เดอร์ (รวมทั้งสิ้น)</div>
            </div>
          </div>

          <div style={styles.buttonGroup}>
            <Link href="/login">
              <button style={styles.primaryButton}>เข้าสู่ระบบ</button>
            </Link>
            <Link href="/register">
              <button style={styles.secondaryButton}>ลงทะเบียน</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  hero: {
    maxWidth: '900px',
    width: '100%',
  },
  heroContent: {
    background: 'white',
    borderRadius: '20px',
    padding: '60px 40px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    textAlign: 'center',
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: '20px',
    lineHeight: '1.2',
  },
  subtitle: {
    fontSize: '18px',
    color: '#4a5568',
    marginBottom: '40px',
    lineHeight: '1.6',
  },
  infoBox: {
    background: '#f7fafc',
    padding: '30px',
    borderRadius: '15px',
    marginBottom: '40px',
    border: '2px solid #e2e8f0',
  },
  infoText: {
    fontSize: '16px',
    color: '#2d3748',
    lineHeight: '1.8',
    marginBottom: '15px',
  },
  statsContainer: {
    display: 'flex',
    gap: '30px',
    marginBottom: '40px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  statBox: {
    flex: '1',
    minWidth: '200px',
    padding: '30px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '15px',
    color: 'white',
  },
  statNumber: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  statLabel: {
    fontSize: '16px',
    opacity: 0.9,
  },
  buttonGroup: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  primaryButton: {
    padding: '16px 48px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: 'white',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
  },
  secondaryButton: {
    padding: '16px 48px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#667eea',
    background: 'white',
    border: '2px solid #667eea',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
};