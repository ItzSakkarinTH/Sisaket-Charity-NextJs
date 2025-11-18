'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import ImageWithFallback from "../components/ui/ImageWithFallback";
import ImageLogo from "../components/ui/ImageLogo";
import styles from './page.module.css';

interface Stats {
  totalShirts: number;
  totalOrders: number;
  totalRevenue: number;
}

export default function HomePage() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats>({
    totalShirts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) router.push('/dashboard');

    // ดึงสถิติ
    fetchStats();
  }, [router]);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/public/stats'); 
      if (!response.ok) throw new Error('ไม่สามารถดึงข้อมูลได้');

      const data = await response.json();

      if (data.success) {
        setStats({
          totalShirts: data.stats.totalShirts,
          totalOrders: data.stats.totalOrders,
          totalRevenue: data.stats.totalRevenue,
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          {/* โลโก้ */}
          <div className={styles.logoSection}>
            <div className={styles.logoContainer}>
              <Link href="/">
                <ImageLogo
                  src="/images/site-logo.png"
                  alt="หอการค้าจังหวัดศรีสะเกษ"
                  width={128}
                  height={40.5}
                  className={styles.logoImage}
                />
              </Link>
              <div className={styles.logoText}>
                <h2>หอการค้าจังหวัดศรีสะเกษ</h2>
                <p>ร่วมกับบริษัทประชารัฐรักสามัคคีศรีสะเกษ</p>
              </div>
            </div>
          </div>

          {/* Stats dropdown */}
          <div className={styles.headerRight}>
            <div className={styles.statsDropdown}>
              <div className={styles.mainStat}>
                <span className={styles.statLabel}>เสื้อที่ขายได้</span>
                <span className={styles.statValue}>{stats.totalShirts} ตัว</span>
                <span className={styles.dropdownArrow}>▼</span>
              </div>
              <div className={styles.dropdownContent}>
                <div className={styles.dropdownItem}>
                  <span className={styles.dropdownLabel}>คำสั่งซื้อทั้งหมด</span>
                  <span className={styles.dropdownValue}>{stats.totalOrders} ออร์เดอร์</span>
                </div>
                <div className={styles.dropdownItem}>
                  <span className={styles.dropdownLabel}>รายได้รวม</span>
                  <span className={styles.dropdownValue}>฿{stats.totalRevenue.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.mainContent}>
        <div className={styles.singleSection}>
          <div className={styles.contentLayout}>

            {/* Image Section */}
            <div className={styles.imageSection}>
              <ImageWithFallback
                src="/images/shirt_243_black.jpg"
                alt="เสื้อ 243 ปี"
                width={450}
                height={600}
                className={styles.shirtImage}
              />
            </div>

            {/* Text Section */}
            <div className={styles.textSection}>
              <h1 className={styles.mainTitle}>เสื้อเฉลิมฉลองเมืองศรีสะเกษ 243 ปี</h1>
              <div className={styles.subtitle}>
                <p>โครงการ "สู่ขวัญบ้าน บายศรีเมือง รุ่งเรือง 243 ปี"</p>
              </div>

              <div className={styles.actionButtons}>
                <Link href="/login">
                  <button className={styles.primaryBtn}>
                    <span>เข้าสู่ระบบเพื่อสั่งซื้อ</span>
                  </button>
                </Link>
              </div>

              {/* Info Cards */}
              <div className={styles.projectInfo}>
                <div className={styles.simpleCard}>
                  <div className={styles.cardIcon}>
                    <Image src="/icons/goal.png" alt="" width={32} height={32} />
                  </div>
                  <div>
                    <h3>วัตถุประสงค์</h3>
                    <p>หอการค้าจังหวัดศรีสะเกษร่วมกับบริษัทประชารัฐรักสามัคคีศรีสะเกษจัดจำหน่ายเสื้อเพื่อจัดงาน 243 ปี</p>
                  </div>
                </div>

                <div className={styles.simpleCard}>
                  <div className={styles.cardIcon}>
                    <Image src="/icons/utilization.png" alt="" width={32} height={32} />
                  </div>
                  <div>
                    <h3>การใช้ประโยชน์</h3>
                    <p>รายได้หลังหักค่าใช้จ่าย ใช้สำหรับงานสู่ขวัญบ้าน บายศรีเมือง</p>
                  </div>
                </div>

                <div className={styles.simpleCard}>
                  <div className={styles.cardIcon}>
                    <Image src="/icons/delivery-truck.png" alt="" width={32} height={32} />
                  </div>
                  <div>
                    <h3>ค่าจัดส่ง</h3>
                    <p>ตัวแรก 50 บาท ตัวต่อไป +10 บาท</p>
                  </div>
                </div>
              </div>

              {/* Stats Section */}
              <h2 className={styles.statsTitle}>สถิติการจำหน่าย</h2>

              <div className={styles.statsCards}>
                <div className={styles.statsCard}>
                  <h3>{stats.totalShirts} ตัว</h3>
                  <p>เสื้อที่ขายได้</p>
                </div>
                <div className={styles.statsCard}>
                  <h3>{stats.totalOrders} รายการ</h3>
                  <p>จำนวนออร์เดอร์</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>

    </div>
  );
}
