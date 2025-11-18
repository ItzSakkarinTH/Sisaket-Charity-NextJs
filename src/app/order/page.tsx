'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './order.module.css';
import ImageLogo from "../../components/ui/ImageLogo";

export default function OrderPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: '',
    note: '',
    needDelivery: false
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('orderFormData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const updateFormData = (newData) => {
    const updatedData = { ...formData, ...newData };
    setFormData(updatedData);
    localStorage.setItem('orderFormData', JSON.stringify(updatedData));
  };

  const isFormValid = () => {
    return formData.firstName.trim() !== '' && 
           formData.lastName.trim() !== '' && 
           formData.phone.trim() !== '' && 
           formData.address.trim() !== '';
  };

  const handleSubmit = () => {
    if (!isFormValid()) {
      alert('กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน');
      return;
    }
    console.log('Order submitted:', formData);
  };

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
              <div 
                className={styles.mainStat}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <span className={styles.statLabel}></span>
                <span className={styles.statValue}>นายสมชาย ใจดี</span>
                <span className={styles.dropdownArrow}>▼</span>
              </div>
              <div className={`${styles.dropdownContent} ${dropdownOpen ? styles.dropdownActive : ''}`}>
                <div className={styles.dropdownItem}>
                  <Link href="/" className={styles.dropdownLabel}>
                    หน้าแรก
                  </Link>
                  <span className={styles.dropdownValue}></span>
                </div>
                <div className={styles.dropdownItem}>
                  <Link href="/order" className={styles.dropdownLabel}>
                    <Image src="/icons/tshirt.png" alt="" width={16} height={16} style={{marginRight: '8px'}} />
                    สั่งซื้อเสื้อ
                  </Link>
                  <span className={styles.dropdownValue}></span>
                </div>
                <div className={styles.dropdownItem}>
                  <span className={styles.dropdownLabel}>
                    <Image src="/icons/delivery-truck.png" alt="" width={16} height={16} style={{marginRight: '8px'}} />
                    ประวัติสั่งซื้อเสื้อ
                  </span>
                  <span className={styles.dropdownValue}></span>
                </div>
                <div className={styles.dropdownItem}>
                  <Link href="/" className={styles.dropdownLabel}>ออกจากระบบ</Link>
                  <span className={styles.dropdownValue}></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      <div className={styles.progressSection}>
        <div className={styles.progressSteps}>
          <div className={styles.step}>
            <div className={`${styles.stepNumber} ${styles.stepActive}`}>1</div>
            <span className={`${styles.stepText} ${styles.stepTextActive}`}>ข้อมูลผู้สั่งซื้อ</span>
          </div>
          <div className={styles.stepLine}></div>
          <div className={styles.step}>
            <div className={`${styles.stepNumber} ${styles.stepInactive}`}>2</div>
            <span className={`${styles.stepText} ${styles.stepTextInactive}`}>เลือกแบบและขนาดเสื้อ</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className={styles.mainContent}>
        <div className={styles.singleSection}>
          <div className={styles.contentLayout}>
            <div className={styles.imageSection}>
              <Image 
                src="/images/shirt_243_black.jpg" 
                alt="เสื้อเฉลิมฉลองเมือง 243 ปี" 
                width={450} 
                height={600}
                className={styles.shirtImage}
              />
              
              {/* Price Info */}
              <div className={styles.priceInfo}>
                <h3 className={styles.priceTitle}>เสื้อเฉลิมฉลอง 243 ปี<br />แบบโปโลเชิรต</h3>
                <div className={styles.priceDetails}>
                  <p><strong>ราคาเสื้อ:</strong></p>
                  <p>ตัวละ: 198 บาท</p>
                  <p><strong>ค่าจัดส่ง:</strong></p>
                  <p>ตัวแรก: 50 บาท (ตัวถัดไป +10 บาท)</p>
                </div>
                <p className={styles.priceDate}>อัพเดทล่าสุด: 28 ตุลาคม 2568</p>
              </div>
            </div>
            
            <div className={styles.textSection}>
          <h2 className={styles.formTitle}>
            <span>👤</span>
            ข้อมูลผู้สั่งซื้อ
          </h2>

          <form>
            {/* Name Fields */}
            <div className={styles.formGrid}>
              <div className={`${styles.formGroup} ${styles.animatedInput}`}>
                <label className={styles.label}>👤 ชื่อ <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => updateFormData({firstName: e.target.value})}
                  placeholder="ชื่อจริง"
                  className={`${styles.input} ${formData.firstName ? styles.inputFilled : ''}`}
                />
              </div>
              <div className={`${styles.formGroup} ${styles.animatedInput}`}>
                <label className={styles.label}>👤 นามสกุล <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => updateFormData({lastName: e.target.value})}
                  placeholder="นามสกุล"
                  className={`${styles.input} ${formData.lastName ? styles.inputFilled : ''}`}
                />
              </div>
            </div>

            {/* Phone */}
            <div className={`${styles.formGroup} ${styles.animatedInput}`}>
              <label className={styles.label}>📱 เบอร์โทรศัพท์ <span className={styles.required}>*</span></label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => updateFormData({phone: e.target.value})}
                placeholder="08x-xxx-xxxx"
                className={`${styles.input} ${formData.phone ? styles.inputFilled : ''}`}
              />
            </div>

            {/* Email */}
            <div className={`${styles.formGroup} ${styles.animatedInput}`}>
              <label className={styles.label}>📧 อีเมล</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData({email: e.target.value})}
                placeholder="example@email.com"
                className={`${styles.input} ${formData.email ? styles.inputFilled : ''}`}
              />
            </div>

            {/* Address */}
            <div className={`${styles.formGroup} ${styles.animatedInput}`}>
              <label className={styles.label}>🏠 ที่อยู่สำหรับจัดส่ง <span className={styles.required}>*</span></label>
              <textarea
                value={formData.address}
                onChange={(e) => updateFormData({address: e.target.value})}
                placeholder="ที่อยู่ หมู่บ้านบ้านดี"
                className={`${styles.input} ${styles.textarea} ${formData.address ? styles.inputFilled : ''}`}
              />
            </div>

            {/* Note */}
            <div className={`${styles.formGroup} ${styles.animatedInput}`}>
              <label className={styles.label}>📝 หมายเหตุ</label>
              <input
                type="text"
                value={formData.note}
                onChange={(e) => updateFormData({note: e.target.value})}
                placeholder="หมายเหตุพิเศษเติม (ถ้ามี)"
                className={`${styles.input} ${formData.note ? styles.inputFilled : ''}`}
              />
            </div>

            {/* Warning Box */}
            <div className={`${styles.warningBox} ${styles.pulseAnimation}`}>
              <div className={styles.warningTitle}>
                <span className={styles.warningIcon}>🚚</span>
                การจัดส่งสินค้า
              </div>
            </div>

            {/* Delivery Option */}
            <div className={styles.deliverySection}>
              <div className={styles.checkboxGroup}>
                <input
                  type="checkbox"
                  id="needDelivery"
                  checked={formData.needDelivery}
                  onChange={(e) => updateFormData({needDelivery: e.target.checked})}
                  className={styles.checkbox}
                />
                <label htmlFor="needDelivery" className={styles.checkboxLabel}>
                  ต้องการให้จัดส่งเสื้อทางไปรษณีย์
                </label>
              </div>
              <p className={styles.deliveryNote}>
                หากไม่เลือก ท่านจะต้องมารับเสื้อด้วยตนเอง
              </p>
              
              {formData.needDelivery && (
                <div className={styles.deliveryInfo}>
                  <h4 className={styles.deliveryTitle}>ค่าจัดส่ง:</h4>
                  <ul className={styles.deliveryList}>
                    <li>ตัวแรก: 50 บาท</li>
                    <li>ตัวถัดไป: เพิ่มตัวละ 10 บาท</li>
                  </ul>
                  <p className={styles.deliveryCost}>ค่าจัดส่งสำหรับคำสั่งซื้อนี้: 0 บาท</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className={styles.buttonGroup}>
              {isFormValid() ? (
                <Link href={`/order-step2?delivery=${formData.needDelivery}`}>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className={`${styles.primaryButton} ${styles.buttonReady}`}
                  >
                    <span className={styles.buttonIcon}>✨</span>
                    ถัดไป: เลือกแบบ และขนาดเสื้อ
                    <span className={styles.buttonArrow}>→</span>
                  </button>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className={`${styles.primaryButton} ${styles.buttonDisabled}`}
                >
                  <span className={styles.buttonIcon}>📝</span>
                  กรุณากรอกข้อมูลให้ครบถ้วน
                </button>
              )}
              <Link href="/dashboard_user">
                <button type="button" className={`${styles.secondaryButton} ${styles.hoverEffect}`}>
                  <span className={styles.buttonIcon}>🏠</span>
                  กลับสู่หน้าหลัก
                </button>
              </Link>
            </div>
          </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}