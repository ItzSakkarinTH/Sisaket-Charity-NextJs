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
            <div className={styles.logoContainer}>
              <ImageLogo
                src="/images/site-logo.png"
                alt="หอการค้าจังหวัดศรีสะเกษ"
                width={128}
                height={40.5}
                className={styles.logoImage}
              />
              <div className={styles.logoText}>
                <h2>หอการค้าจังหวัดศรีสะเกษ</h2>
                <p>ร่วมกับบริษัทประชารัฐรักสามัคคีศรีสะเกษ</p>
              </div>
            </div>
          </div>
          
          <div className={styles.headerRight}>
            <div className={styles.statsDropdown}>
              <div className={styles.mainStat}>
                <span className={styles.statLabel}>เสื้อที่ขายได้</span>
                <span className={styles.statValue}>29,033 ตัว</span>
                <span className={styles.dropdownArrow}>▼</span>
              </div>
              <div className={styles.dropdownContent}>
                <div className={styles.dropdownItem}>
                  <span className={styles.dropdownLabel}>รายได้รวม</span>
                  <span className={styles.dropdownValue}>5,748,554 บาท</span>
                </div>
                <div className={styles.dropdownItem}>
                  <span className={styles.dropdownLabel}>คำสั่งซื้อทั้งหมด</span>
                  <span className={styles.dropdownValue}>1,777 รายการ</span>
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
              <div className={styles.officialBadge}>
                <span>โครงการทางการ</span>
              </div>
              <h1 className={styles.mainTitle}>เสื้อเฉลิมฉลองเมืองศรีสะเกษ 243 ปี</h1>
              <div className={styles.subtitle}>
                <p>โครงการ "สู่ขวัญบ้าน บายศรีเมือง รุ่งเรือง 243 ปี"</p>
              </div>

              <div className={styles.actionButtons}>
                <button className={styles.primaryBtn}>
                  เข้าสู่ระบบเพื่อสั่งซื้อ
                </button>
                <button className={styles.secondaryBtn}>
                  ดูรายละเอียดเพิ่มเติม
                </button>
              </div>

              <div className={styles.officialInfo}>
                <div className={styles.infoCard}>
                  <h3>วัตถุประสงค์โครงการ</h3>
                  <p>
                    หอการค้าจังหวัดศรีสะเกษร่วมกับบริษัทประชารัฐรักสามัคคีศรีสะเกษ (วิสาหกิจเพื่อสังคม) จำกัด 
                    จัดจำหน่ายเสื้อเฉลิมฉลองเมืองศรีสะเกษครบรอบ 243 ปี
                  </p>
                </div>
                <div className={styles.infoCard}>
                  <h3>การใช้ประโยชน์</h3>
                  <p>
                    รายได้จากการจำหน่ายเสื้อหลังหักค่าใช้จ่าย จะนำมาใช้ในการจัดงานเฉลิมฉลอง 
                    "สู่ขวัญบ้าน บายศรีเมือง รุ่งเรือง 243 ปี"
                  </p>
                </div>
                <div className={styles.shippingInfo}>
                  <h4>ค่าจัดส่ง</h4>
                  <p>ตัวแรก 50 บาท | ตัวถัดไปเพิ่มตัวละ 10 บาท</p>
                </div>
              </div>

              <h2 className={styles.statsTitle}>สถิติการจำหน่าย</h2>

              <div className={styles.statsCards}>
                <div className={styles.statsCard}>
                  <div className={styles.statsIcon}>👕</div>
                  <h3>29,033 ตัว</h3>
                  <p>เสื้อที่ขายได้ (รวมทั้งสิ้น)</p>
                </div>
                <div className={styles.statsCard}>
                  <div className={styles.statsIcon}>📋</div>
                  <h3>1,777 รายการ</h3>
                  <p>จำนวนออร์เดอร์  (รวมทั้งสิ้น)</p>
                </div>
              </div>

              <div className={styles.categorySection}>
                <h3>แยกตามประเภท</h3>
                <div className={styles.categoryGrid}>
                  <div className={styles.categoryCard}>
                    <div className={styles.categoryHeader}>
                      <span className={styles.categoryIcon}>🎨</span>
                      <h4>เสื้อสีปกติ</h4>
                    </div>
                    <div className={styles.categoryStats}>
                      <div className={styles.statRow}>
                        <span>เสื้อที่ขายได้:</span>
                        <strong>23,733 ตัว</strong>
                      </div>
                      <div className={styles.statRow}>
                        <span>จำนวนออร์เดอร์:</span>
                        <strong>1,459 รายการ</strong>
                      </div>
                    </div>
                  </div>
                  
                  <div className={styles.categoryCard}>
                    <div className={styles.categoryHeader}>
                      <span className={styles.categoryIcon}>⚫</span>
                      <h4>เสื้อไว้ทุกข์</h4>
                    </div>
                    <div className={styles.categoryStats}>
                      <div className={styles.statRow}>
                        <span>เสื้อที่ขายได้:</span>
                        <strong>3,298 ตัว</strong>
                      </div>
                      <div className={styles.statRow}>
                        <span>จำนวนออร์เดอร์:</span>
                        <strong>318 รายการ</strong>
                      </div>
                    </div>
                  </div>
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