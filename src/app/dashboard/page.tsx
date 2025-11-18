'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./dashboard.module.css";

import ImageWithFallback from "../../components/ui/ImageWithFallback";
import ImageLogo from "../../components/ui/ImageLogo";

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
    const userData = localStorage.getItem("user");
    if (userData) setUser(JSON.parse(userData));

    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const orders = data.data;

        setStats({
          totalOrders: orders.length,
          pendingOrders: orders.filter((o: any) => o.status === "pending").length,
          completedOrders: orders.filter((o: any) => o.status === "completed").length,
        });
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>

      {/* Main Content */}
      <main className={styles.mainContent}>
        <div className={styles.singleSection}>
          <div className={styles.contentLayout}>

            {/* Shirt Image */}
            <div className={styles.imageSection}>
              <ImageWithFallback
                src="/images/shirt_243_black.jpg"
                alt="เสื้อสู่ขวัญ"
                width={450}
                height={600}
                className={styles.shirtImage}
              />
            </div>

            {/* Text Section */}
            <div className={styles.textSection}>
              <h1 className={styles.mainTitle}>เสื้อฉลองศรีสะเกษ 243 ปี</h1>

              <div className={styles.subtitle}>
                <p>โครงการ สู่ขวัญบ้าน บายศรีเมือง</p>
              </div>

              <div className={styles.actionButtons}>
                <Link href="/dashboard/order">
                  <button className={styles.primaryBtn}>สั่งซื้อเสื้อ</button>
                </Link>
              </div>

              {/* Objective Card */}
              <div className={styles.projectInfo}>
                <div className={styles.simpleCard}>
                  <h3>วัตถุประสงค์</h3>
                  <p>
                    รายได้หลังหักค่าใช้จ่ายจะนำมาจัดงานสู่ขวัญบ้าน บายศรีเมือง รุ่งเรือง 243 ปี
                  </p>
                </div>

                <div className={styles.simpleCard}>
                  <h3>ค่าจัดส่ง</h3>
                  <p>
                    ตัวแรก 50 บาท – ตัวถัดไปเพิ่มตัวละ 10 บาท
                  </p>
                </div>
              </div>

              {/* Stats */}
              <h2 className={styles.statsTitle}>สถิติของคุณ</h2>

              <div className={styles.statsRow}>
                <div className={styles.statsCard}>
                  <h3>{loading ? "..." : stats.totalOrders}</h3>
                  <p>คำสั่งซื้อทั้งหมด</p>
                </div>

                <div className={styles.statsCard}>
                  <h3>{loading ? "..." : stats.pendingOrders}</h3>
                  <p>รอดำเนินการ</p>
                </div>

                <div className={styles.statsCard}>
                  <h3>{loading ? "..." : stats.completedOrders}</h3>
                  <p>เสร็จสิ้น</p>
                </div>
              </div>

              {/* Sizes */}
              <h3 className={styles.sizeTitle}>ขนาดเสื้อที่มีให้เลือก</h3>
              <div className={styles.sizeGrid}>
                {["S", "M", "L", "XL", "XXL", "3XL"].map((size) => (
                  <button key={size} className={styles.sizeBtn}>{size}</button>
                ))}
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

