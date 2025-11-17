'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../order/order.module.css';
import ImageLogo from "../../components/ui/ImageLogo";

export default function OrderHistoryPage() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showPaymentPopup, setShowPaymentPopup] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [paymentData, setPaymentData] = useState({
    transferDate: '',
    transferTime: '',
    amount: '',
    slip: null,
    slipPreview: null,
    note: ''
  });
  const [orders, setOrders] = useState([
    {
      id: '#2938',
      date: '18/11/2025',
      time: '02:43 น.',
      items: 'L: 1 ตัว',
      quantity: '1 ตัว',
      price: '฿198',
      shipping: '฿50',
      total: '฿248',
      status: 'รอการชำระเงิน'
    }
  ]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    if (savedOrders.length > 0) {
      setOrders(savedOrders);
    }
  }, []);

  const getStats = () => {
    const totalOrders = orders.length;
    const totalShirts = orders.reduce((sum, order) => {
      const qty = parseInt(order.quantity?.replace(/[^0-9]/g, '') || '0');
      return sum + qty;
    }, 0);
    const totalAmount = orders.reduce((sum, order) => {
      const total = parseInt(order.total?.replace(/[^0-9]/g, '') || '0');
      return sum + total;
    }, 0);
    const pendingOrders = orders.filter(order => order.status === 'รอการชำระเงิน').length;
    
    return [
      { number: totalOrders.toString(), label: 'คำสั่งซื้อทั้งหมด', color: 'purple', icon: '📋' },
      { number: totalShirts.toString(), label: 'เสื้อสั่งทั้งหมด', color: 'green', icon: '👕' },
      { number: `฿${totalAmount.toLocaleString()}`, label: 'ยอดรวมทั้งหมด', color: 'cyan', icon: '💰' },
      { number: pendingOrders.toString(), label: 'สถานะกำลังหาหาย', color: 'orange', icon: '📊' }
    ];
  };
  
  const handlePaymentNotification = (order) => {
    const amount = order.total.replace(/[^0-9]/g, '');
    setPaymentData({
      transferDate: new Date().toISOString().split('T')[0],
      transferTime: new Date().toTimeString().slice(0, 5),
      amount: amount,
      slip: null,
      slipPreview: null,
      note: ''
    });
    setShowPaymentPopup(order);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPaymentData({
          ...paymentData,
          slip: file,
          slipPreview: e.target.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setPaymentData({
      ...paymentData,
      slip: null,
      slipPreview: null
    });
  };

  const submitPaymentNotification = () => {
    // Update order status to 'รอตรวจสอบการชำระเงิน'
    const updatedOrders = orders.map(order => 
      order.id === showPaymentPopup.id 
        ? { ...order, status: 'รอตรวจสอบการชำระเงิน' }
        : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));
    setShowPaymentPopup(null);
    alert('ส่งการแจ้งโอนเรียบร้อยแล้ว!');
  };

  const handleDelete = (orderId) => {
    const updatedOrders = orders.filter(order => order.id !== orderId);
    setOrders(updatedOrders);
    localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));
    setShowDeleteConfirm(null);
  };

  const stats = getStats().length > 0 ? getStats() : [
    { number: '1', label: 'คำสั่งซื้อทั้งหมด', color: 'purple', icon: '📋' },
    { number: '1', label: 'เสื้อสั่งทั้งหมด', color: 'green', icon: '👕' },
    { number: '฿198', label: 'ยอดรวมทั้งหมด', color: 'cyan', icon: '💰' },
    { number: '1', label: 'สถานะกำลังหาหาย', color: 'orange', icon: '📊' }
  ];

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
                  <Link href="/dashboard_user" className={styles.dropdownLabel}>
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

      {/* Main Content */}
      <main className={styles.mainContent}>
        <div className={styles.singleSection}>
          {/* Page Header */}
          <div className={styles.pageHeader}>
            <div className={styles.pageTitle}>
              <span className={styles.pageIcon}>🏠</span>
              <div>
                <h1>ประวัติการสั่งซื้อเสื้อ</h1>
                <p className={styles.pageSubtitle}>รายการคำสั่งซื้อเสื้อเฉลิมฉลองเมือง 243 ปี</p>
              </div>
            </div>
            <Link href="/order">
              <button className={styles.addOrderBtn}>
                <span>+</span>
                สั่งซื้อเสื้อใหม่
              </button>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={`${styles.statCard} ${styles[stat.color]}`}>
                <div className={styles.statContent}>
                  <div className={styles.statNumber}>{stat.number}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
                <div className={styles.statIcon}>{stat.icon}</div>
              </div>
            ))}
          </div>

          {/* Status Filter */}
          <div className={styles.statusFilter}>
            <div className={styles.filterHeader}>
              <span className={styles.filterIcon}>🕒</span>
              <span>แยกตามสถานะ</span>
            </div>
            <div className={styles.statusBadge}>
              <span className={styles.statusDot}></span>
              รอการชำระเงิน
            </div>
          </div>

          {/* Orders Table */}
          <div className={styles.ordersSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionIcon}>📋</span>
              <h3>รายการคำสั่งซื้อ</h3>
            </div>
            
            <div className={styles.tableContainer}>
              <table className={styles.ordersTable}>
                <thead>
                  <tr>
                    <th>หมายเลขคำสั่งซื้อ</th>
                    <th>ประเภทเสื้อ</th>
                    <th>วันที่สั่งซื้อ</th>
                    <th>รายการสินค้า</th>
                    <th>จำนวน</th>
                    <th>ราคาเสื้อ</th>
                    <th>การจัดส่ง</th>
                    <th>ราคารวมทั้งสิ้น</th>
                    <th>สถานะ</th>
                    <th>จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, index) => (
                    <tr key={index} className={styles.orderRow}>
                      <td>
                        <div className={styles.orderNumber}>
                          <span className={styles.orderBadge}>{order.shirtType === 'normal' ? 'สีปกติ' : 'ไว้ทุกข์'}</span>
                          <span className={styles.orderCode}>{order.id}</span>
                        </div>
                      </td>
                      <td>{order.date}<br/><span className={styles.timeText}>{order.time}</span></td>
                      <td>{order.items}</td>
                      <td>{order.quantity}</td>
                      <td className={styles.priceText}>{order.price}</td>
                      <td>
                        <span className={styles.shippingBadge}>{order.needDelivery ? 'ต้องการจัดส่ง' : 'มารับเอง'}</span>
                        <div className={styles.shippingPrice}>{order.shipping}</div>
                      </td>
                      <td className={styles.totalPrice}>{order.total}</td>
                      <td>
                        <span className={styles.statusPending}>{order.status}</span>
                      </td>
                      <td>
                        <div className={styles.actionButtons}>
                          <button 
                            onClick={() => handlePaymentNotification(order)}
                            className={styles.paymentBtn}
                          >
                            แจ้งโอน
                          </button>
                          <button 
                            onClick={() => setShowDeleteConfirm(order.id)}
                            className={styles.deleteBtn}
                          >
                            ลบ
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Payment Notification Popup */}
      {showPaymentPopup && (
        <div className={styles.popupOverlay}>
          <div className={styles.paymentPopupContent}>
            <div className={styles.paymentHeader}>
              <div className={styles.paymentHeaderIcon}>
                <span>💳</span>
                <h3>แจ้งการโอนเงิน</h3>
              </div>
              <button 
                onClick={() => setShowPaymentPopup(null)}
                className={styles.closeBtn}
              >
                ×
              </button>
            </div>
            
            <div className={styles.bankInfo}>
              <div className={styles.bankInfoIcon}>ℹ️</div>
              <div className={styles.bankDetails}>
                <h4>ข้อมูลการโอนเงิน</h4>
                <p>ธนาคารกรุงไทย</p>
                <p>เลขที่บัญชี 333-4-23368-5</p>
                <p>ชื่อบัญชี บอ. ประชารัฐรักสามัคคีศรีสะเกษ (วิสาหกิจเพื่อสังคม)</p>
                <p className={styles.amount}>จำนวนเงิน: {showPaymentPopup.total} บาท</p>
              </div>
            </div>
            
            <div className={styles.paymentForm}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>วันที่โอนเงิน <span className={styles.required}>*</span></label>
                  <input
                    type="date"
                    value={paymentData.transferDate}
                    onChange={(e) => setPaymentData({...paymentData, transferDate: e.target.value})}
                    className={styles.dateInput}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>เวลาที่โอนเงิน <span className={styles.required}>*</span></label>
                  <input
                    type="time"
                    value={paymentData.transferTime}
                    onChange={(e) => setPaymentData({...paymentData, transferTime: e.target.value})}
                    className={styles.timeInput}
                  />
                </div>
              </div>
              
              <div className={styles.formGroup}>
                <label>จำนวนเงินที่โอน (THB) <span className={styles.required}>*</span></label>
                <input
                  type="number"
                  value={paymentData.amount}
                  onChange={(e) => setPaymentData({...paymentData, amount: e.target.value})}
                  className={styles.amountInput}
                  placeholder="248"
                />
              </div>
              
              <div className={styles.formGroup}>
                <label>แนบสลิปหรือการโอนเงิน <span className={styles.required}>*</span></label>
                <div className={styles.fileUpload}>
                  {!paymentData.slipPreview ? (
                    <>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className={styles.fileInput}
                        id="slipUpload"
                      />
                      <label htmlFor="slipUpload" className={styles.fileLabel}>
                        <div className={styles.uploadIcon}>📷</div>
                        <span className={styles.uploadText}>เลือกไฟล์</span>
                        <span className={styles.uploadSubtext}>คลิกเพื่ออัปโหลดสลิปการโอนเงิน</span>
                      </label>
                    </>
                  ) : (
                    <div className={styles.imagePreview}>
                      <img 
                        src={paymentData.slipPreview} 
                        alt="Payment Slip Preview" 
                        className={styles.previewImage}
                      />
                      <div className={styles.imageOverlay}>
                        <button 
                          type="button"
                          onClick={removeImage}
                          className={styles.removeImageBtn}
                        >
                          ×
                        </button>
                        <div className={styles.imageInfo}>
                          <span className={styles.fileName}>{paymentData.slip?.name}</span>
                          <span className={styles.fileSize}>
                            {paymentData.slip ? (paymentData.slip.size / 1024 / 1024).toFixed(2) + ' MB' : ''}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <p className={styles.fileNote}>รองรับไฟล์รูปภาพ (JPG, PNG, GIF) ขนาดไม่เกิน 5MB</p>
              </div>
              
              <div className={styles.formGroup}>
                <label>หมายเหตุ (ถ้ามี)</label>
                <textarea
                  value={paymentData.note}
                  onChange={(e) => setPaymentData({...paymentData, note: e.target.value})}
                  className={styles.noteTextarea}
                  placeholder="หมายเหตุเพิ่มเติม..."
                  rows={4}
                />
              </div>
            </div>
            
            <div className={styles.paymentActions}>
              <button 
                onClick={() => setShowPaymentPopup(null)}
                className={styles.cancelPaymentBtn}
              >
                ยกเลิก
              </button>
              <button 
                onClick={submitPaymentNotification}
                className={styles.submitPaymentBtn}
                disabled={!paymentData.transferDate || !paymentData.transferTime || !paymentData.amount || !paymentData.slip}
              >
                <span>✓</span>
                ส่งการแจ้งโอนเงิน
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Popup */}
      {showDeleteConfirm && (
        <div className={styles.popupOverlay}>
          <div className={styles.deletePopupContent}>
            <div className={styles.deleteHeader}>
              <div className={styles.deleteIcon}>⚠️</div>
              <h3>ยืนยันการลบ</h3>
              <p>คุณต้องการลบคำสั่งซื้อ {showDeleteConfirm} หรือไม่?</p>
            </div>
            <div className={styles.deleteActions}>
              <button 
                onClick={() => handleDelete(showDeleteConfirm)}
                className={styles.confirmDeleteBtn}
              >
                ยืนยันลบ
              </button>
              <button 
                onClick={() => setShowDeleteConfirm(null)}
                className={styles.cancelDeleteBtn}
              >
                ยกเลิก
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}