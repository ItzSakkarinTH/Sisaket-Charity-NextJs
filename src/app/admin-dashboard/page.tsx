'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Shield, CheckCircle, X, Eye, Download } from 'lucide-react';
import styles from './admin-dashboard.module.css';
import ImageLogo from "../../components/ui/ImageLogo";

export default function AdminDashboardPage() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showSlipModal, setShowSlipModal] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(null);
  const [adminInfo, setAdminInfo] = useState(null);
  const [orders, setOrders] = useState([
    {
      id: '#2938',
      customerName: 'นายสมชาย ใจดี',
      customerPhone: '081-234-5678',
      date: '18/11/2025',
      time: '02:43 น.',
      items: 'L: 1 ตัว',
      quantity: '1 ตัว',
      price: '฿198',
      shipping: '฿50',
      total: '฿248',
      status: 'รอตรวจสอบการชำระเงิน',
      paymentSlip: '/images/sample-slip.jpg',
      transferDate: '18/11/2025',
      transferTime: '14:30',
      note: 'โอนเงินผ่าน Mobile Banking'
    },
    {
      id: '#2939',
      customerName: 'นางสาวมาลี สวยงาม',
      customerPhone: '082-345-6789',
      date: '19/11/2025',
      time: '10:15 น.',
      items: 'M: 2 ตัว',
      quantity: '2 ตัว',
      price: '฿396',
      shipping: '฿50',
      total: '฿446',
      status: 'รอการชำระเงิน',
      paymentSlip: null
    }
  ]);

  useEffect(() => {
    const admin = JSON.parse(localStorage.getItem('admin') || 'null');
    setAdminInfo(admin);
  }, []);

  const getStats = () => {
    const totalOrders = orders.length;
    const pendingPayment = orders.filter(order => order.status === 'รอการชำระเงิน').length;
    const pendingVerification = orders.filter(order => order.status === 'รอตรวจสอบการชำระเงิน').length;
    const confirmed = orders.filter(order => order.status === 'ยืนยันแล้ว').length;
    
    return [
      { number: totalOrders.toString(), label: 'คำสั่งซื้อทั้งหมด', color: 'blue', icon: '📋' },
      { number: pendingPayment.toString(), label: 'รอการชำระเงิน', color: 'orange', icon: '⏳' },
      { number: pendingVerification.toString(), label: 'รอตรวจสอบ', color: 'yellow', icon: '🔍' },
      { number: confirmed.toString(), label: 'ยืนยันแล้ว', color: 'green', icon: '✅' }
    ];
  };

  const handleConfirmOrder = (orderId) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { ...order, status: 'ยืนยันแล้ว' }
        : order
    );
    setOrders(updatedOrders);
    setShowConfirmModal(null);
    alert('ยืนยันคำสั่งซื้อเรียบร้อยแล้ว!');
  };

  const handleDeleteOrder = (orderId) => {
    const updatedOrders = orders.filter(order => order.id !== orderId);
    setOrders(updatedOrders);
    alert('ลบคำสั่งซื้อเรียบร้อยแล้ว!');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'รอการชำระเงิน':
        return <span className={styles.statusPending}>{status}</span>;
      case 'รอตรวจสอบการชำระเงิน':
        return <span className={styles.statusVerifying}>{status}</span>;
      case 'ยืนยันแล้ว':
        return <span className={styles.statusConfirmed}>{status}</span>;
      default:
        return <span className={styles.statusDefault}>{status}</span>;
    }
  };

  const stats = getStats();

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
                <h2>ระบบจัดการแอดมิน</h2>
                <p>หอการค้าจังหวัดศรีสะเกษ</p>
              </div>
            </div>
          </div>
          
          <div className={styles.headerRight}>
            <div className={styles.adminBadge}>
              <Shield size={16} />
              <span>Admin</span>
            </div>
            <div className={styles.statsDropdown}>
              <div 
                className={styles.mainStat}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <span className={styles.statValue}>{adminInfo?.name || 'Admin'}</span>
                <span className={styles.dropdownArrow}>▼</span>
              </div>
              <div className={`${styles.dropdownContent} ${dropdownOpen ? styles.dropdownActive : ''}`}>
                <div className={styles.dropdownItem}>
                  <span className={styles.dropdownLabel}>จัดการคำสั่งซื้อ</span>
                </div>
                <div className={styles.dropdownItem}>
                  <Link href="/admin-login" className={styles.dropdownLabel}>ออกจากระบบ</Link>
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
              <span className={styles.pageIcon}>🛡️</span>
              <div>
                <h1>แดชบอร์ดแอดมิน</h1>
                <p className={styles.pageSubtitle}>จัดการคำสั่งซื้อและตรวจสอบการชำระเงิน</p>
              </div>
            </div>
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
                    <th>คำสั่งซื้อ</th>
                    <th>ลูกค้า</th>
                    <th>วันที่สั่ง</th>
                    <th>รายการ</th>
                    <th>ยอดรวม</th>
                    <th>สถานะ</th>
                    <th>สลิป</th>
                    <th>จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, index) => (
                    <tr key={index} className={styles.orderRow}>
                      <td>
                        <div className={styles.orderNumber}>
                          <span className={styles.orderCode}>{order.id}</span>
                        </div>
                      </td>
                      <td>
                        <div className={styles.customerInfo}>
                          <div className={styles.customerName}>{order.customerName}</div>
                          <div className={styles.customerPhone}>{order.customerPhone}</div>
                        </div>
                      </td>
                      <td>
                        <div className={styles.dateInfo}>
                          <div>{order.date}</div>
                          <div className={styles.timeText}>{order.time}</div>
                        </div>
                      </td>
                      <td>
                        <div className={styles.itemInfo}>
                          <div>{order.items}</div>
                          <div className={styles.quantity}>{order.quantity}</div>
                        </div>
                      </td>
                      <td className={styles.totalPrice}>{order.total}</td>
                      <td>{getStatusBadge(order.status)}</td>
                      <td>
                        {order.paymentSlip ? (
                          <button 
                            onClick={() => setShowSlipModal(order)}
                            className={styles.viewSlipBtn}
                          >
                            <Eye size={16} />
                            ดูสลิป
                          </button>
                        ) : (
                          <span className={styles.noSlip}>ไม่มีสลิป</span>
                        )}
                      </td>
                      <td>
                        <div className={styles.actionButtons}>
                          {order.status === 'รอตรวจสอบการชำระเงิน' && (
                            <button 
                              onClick={() => setShowConfirmModal(order)}
                              className={styles.confirmBtn}
                            >
                              <CheckCircle size={16} />
                              ยืนยัน
                            </button>
                          )}
                          <button 
                            onClick={() => handleDeleteOrder(order.id)}
                            className={styles.deleteBtn}
                          >
                            <X size={16} />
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

      {/* Slip Modal */}
      {showSlipModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.slipModal}>
            <div className={styles.modalHeader}>
              <h3>สลิปการโอนเงิน - {showSlipModal.id}</h3>
              <button 
                onClick={() => setShowSlipModal(null)}
                className={styles.closeBtn}
              >
                <X size={20} />
              </button>
            </div>
            <div className={styles.modalContent}>
              <div className={styles.slipInfo}>
                <p><strong>ลูกค้า:</strong> {showSlipModal.customerName}</p>
                <p><strong>จำนวนเงิน:</strong> {showSlipModal.total}</p>
                <p><strong>วันที่โอน:</strong> {showSlipModal.transferDate} {showSlipModal.transferTime}</p>
                {showSlipModal.note && <p><strong>หมายเหตุ:</strong> {showSlipModal.note}</p>}
              </div>
              <div className={styles.slipImage}>
                <img 
                  src={showSlipModal.paymentSlip} 
                  alt="Payment Slip" 
                  className={styles.slipImg}
                />
              </div>
            </div>
            <div className={styles.modalActions}>
              <button 
                onClick={() => setShowConfirmModal(showSlipModal)}
                className={styles.confirmSlipBtn}
              >
                <CheckCircle size={16} />
                ยืนยันการชำระเงิน
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Modal */}
      {showConfirmModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.confirmModal}>
            <div className={styles.confirmHeader}>
              <div className={styles.confirmIcon}>✅</div>
              <h3>ยืนยันการชำระเงิน</h3>
              <p>คุณต้องการยืนยันคำสั่งซื้อ {showConfirmModal.id} หรือไม่?</p>
            </div>
            <div className={styles.confirmDetails}>
              <p><strong>ลูกค้า:</strong> {showConfirmModal.customerName}</p>
              <p><strong>ยอดรวม:</strong> {showConfirmModal.total}</p>
            </div>
            <div className={styles.confirmActions}>
              <button 
                onClick={() => handleConfirmOrder(showConfirmModal.id)}
                className={styles.confirmOrderBtn}
              >
                ยืนยัน
              </button>
              <button 
                onClick={() => setShowConfirmModal(null)}
                className={styles.cancelBtn}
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