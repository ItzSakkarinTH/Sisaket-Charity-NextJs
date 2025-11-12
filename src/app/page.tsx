import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import ImageWithFallback from "../components/ui/ImageWithFallback";
import ImageLogo from "../components/ui/ImageLogo";

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logoSection}>
            {/* ใส่โลโก้ของคุณที่นี่ */}
            <div className={styles}>
              <ImageLogo
                src="/images/site-logo.png"
                alt="Site Logo"
                width={128}
                height={40.5}
                className={styles.logoImage}
              />
            </div>
          </div>
          
          <div className={styles.headerRight}>
            <div className={styles.stats}>
              <div className={styles.statItem} title="เสื้อที่ขายได้: 29,033 ตัว&#10;รายได้: 5,748,554 บาท&#10;จำนวนคำสั่งซื้อ: 1,777 รายการ">
                <span className={styles.statLabel}>ขายได้: 29,033 ตัว</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.mainContent}>
        <div className={styles.singleSection}>
          <div className={styles.contentLayout}>
            <div className={styles.imageSection}>
              <ImageWithFallback
                src="/images/shirt_243_black.jpg"
                alt="เสื้อสีดำลายมุชอกุ 243 1"
                width={300}
                height={200}
                className={styles.shirtImage}
              />
            </div>
            
            <div className={styles.textSection}>
              <h1 className={styles.mainTitle}>เสื้อเฉลิมฉลองเมือง 243 ปี</h1>

              <button className={styles.loginPrompt}>
                เข้าสู่ระบบเพื่อสั่งซื้อเสื้อ
              </button>

              <div className={styles.description}>
                <p>
                  หอการค้าจังหวัดศรีสะเกษร่วมกับบริษัทประชารัฐรักสามัคคีศรีสะเกษ (วิสาหกิจเพื่อสังคม) จำกัด จัดจำหน่ายเสื้อสู่ขวัญบ้าน บายศรีเมือง รุ่งเรือง 243 ปี
                </p>
                <p>
                  โดยรายได้จากการขายเสื้อหลังหักค่าใช้จ่าย จะนำมาเป็นเงินจัดงาน สู่ขวัญบ้าน บายศรีเมือง รุ่งเรือง 243 ปี
                </p>
                <p>
                  ค่าจัดส่ง ตัวแรก 50 บาท ตัวถัดไปเพิ่มตัวละ 10 บาท
                </p>
              </div>

              <h2 className={styles.statsTitle}>สถิติรายกาเสื้อ</h2>

              <div className={styles.statsCards}>
                <div className={styles.statsCard}>
                  <h3>29033 ตัว</h3>
                  <p>เสื้อที่ขายได้ (รวมทั้งสิ้น)</p>
                </div>
                <div className={styles.statsCard}>
                  <h3>1777 ออร์เดอร์</h3>
                  <p>จำนวนออร์เดอร์ (รวมทั้งสิ้น)</p>
                </div>
              </div>

              <div className={styles.colorSection}>
                <button className={styles.colorBtn}>เสื้อปกติ</button>
                <div className={styles.colorInfo}>
                  <p>เสื้อที่ขายได้: 23733 ตัว</p>
                  <p>จำนวนออร์เดอร์: 1459 รายการ</p>
                </div>
              </div>

              <div className={styles.colorSection}>
                <button className={styles.colorBtn}>เสื้อไว้ทุกข์</button>
                <div className={styles.colorInfo}>
                  <p>จำนวนเสื้อ: 3298 ตัว</p>
                  <p>จำนวนออร์เดอร์: 318 รายการ</p>
                </div>
              </div>

              <h3 className={styles.sizeTitle}>จำนวนเสื้อแต่ละไซส์ (รวมทั้งสิ้น)</h3>

              <div className={styles.sizeGrid}>
                <button className={styles.sizeBtn}>L: 9608 ตัว</button>
                <button className={styles.sizeBtn}>M: 6399 ตัว</button>
                <button className={styles.sizeBtn}>XL: 5145 ตัว</button>
                <button className={styles.sizeBtn}>3XL: 725 ตัว</button>
                <button className={styles.sizeBtn}>S: 900 ตัว</button>
                <button className={styles.sizeBtn}>2XL: 873 ตัว</button>
                <button className={styles.sizeBtn}>4XL: 239 ตัว</button>
                <button className={styles.sizeBtn}>5XL: 630 ตัว</button>
                <button className={styles.sizeBtn}>6XL: 173 ตัว</button>
                <button className={styles.sizeBtn}>8XL: 4 ตัว</button>
                <button className={styles.sizeBtn}>7XL: 3 ตัว</button>
                <button className={styles.sizeBtn}>6XL: 4 ตัว</button>
              </div>

              <h3 className={styles.sizeTitle}>จำนวนเสื้อแต่ละไซส์ - เสื้อสีปกติ</h3>

              <div className={styles.sizeGrid}>
                <button className={styles.sizeBtn}>L: 7763 ตัว</button>
                <button className={styles.sizeBtn}>M: 5695 ตัว</button>
                <button className={styles.sizeBtn}>S: 2918 ตัว</button>
                <button className={styles.sizeBtn}>SS: 149 ตัว</button>
                <button className={styles.sizeBtn}>XL: 4591 ตัว</button>
                <button className={styles.sizeBtn}>2XL: 639 ตัว</button>
                <button className={styles.sizeBtn}>4XL: 206 ตัว</button>
                <button className={styles.sizeBtn}>3XL: 542 ตัว</button>
                <button className={styles.sizeBtn}>3XL: 618 ตัว</button>
                <button className={styles.sizeBtn}>5XL: 148 ตัว</button>
                <button className={styles.sizeBtn}>8XL: 1 ตัว</button>
              </div>

              <h3 className={styles.sizeTitle}>จำนวนเสื้อแต่ละไซส์ - เสื้อไว้ทุกข์</h3>

              <div className={styles.sizeGrid}>
                <button className={styles.sizeBtn}>L: 845 ตัว</button>
                <button className={styles.sizeBtn}>M: 704 ตัว</button>
                <button className={styles.sizeBtn}>XL: 523 ตัว</button>
                <button className={styles.sizeBtn}>3XL: 107 ตัว</button>
                <button className={styles.sizeBtn}>S: 443 ตัว</button>
                <button className={styles.sizeBtn}>2XL: 234 ตัว</button>
                <button className={styles.sizeBtn}>SS: 286 ตัว</button>
                <button className={styles.sizeBtn}>4XL: 33 ตัว</button>
                <button className={styles.sizeBtn}>5SS: 88 ตัว</button>
                <button className={styles.sizeBtn}>5XL: 25 ตัว</button>
                <button className={styles.sizeBtn}>8XL: 3 ตัว</button>
                <button className={styles.sizeBtn}>7XL: 3 ตัว</button>
                <button className={styles.sizeBtn}>6XL: 4 ตัว</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}