'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../order/order.module.css';
import ImageLogo from "../../components/ui/ImageLogo";

export default function OrderStep2Page() {
  const searchParams = useSearchParams();
  const [needDelivery, setNeedDelivery] = useState(false);
  const [selectedType, setSelectedType] = useState('');
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [orderNumber, setOrderNumber] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [quantities, setQuantities] = useState({
    SSS: 0, SS: 0, S: 0, M: 0, L: 0, XL: 0,
    '2XL': 0, '3XL': 0, '4XL': 0, '5XL': 0, '6XL': 0, '7XL': 0,
    '8XL': 0, '9XL': 0, '10XL': 0
  });

  useEffect(() => {
    const delivery = searchParams.get('delivery');
    setNeedDelivery(delivery === 'true');
  }, [searchParams]);

  const updateQuantity = (size: string, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [size]: Math.max(0, prev[size] + change)
    }));
  };

  const getTotalQuantity = () => {
    return Object.values(quantities).reduce((sum, qty) => sum + qty, 0);
  };

  const calculatePrice = () => {
    const total = getTotalQuantity();
    if (total === 0) return 0;
    return total * 198;
  };

  const getShippingCost = () => {
    if (!needDelivery) return 0;
    const total = getTotalQuantity();
    if (total === 0) return 0;
    return total === 1 ? 50 : 50 + (total - 1) * 10;
  };

  const getTotalPrice = () => {
    return calculatePrice() + getShippingCost();
  };

  const handleOrderSubmit = () => {
    const savedFormData = localStorage.getItem('orderFormData');
    const formData = savedFormData ? JSON.parse(savedFormData) : {};
    
    const orderInfo = {
      ...formData,
      shirtType: selectedType,
      quantities: quantities,
      totalQuantity: getTotalQuantity(),
      shirtPrice: calculatePrice(),
      shippingCost: getShippingCost(),
      totalPrice: getTotalPrice()
    };
    
    setOrderData(orderInfo);
    setShowConfirmPopup(true);
  };

  const confirmOrder = () => {
    const orderNum = '#' + Math.floor(Math.random() * 9000 + 1000);
    setOrderNumber(orderNum);
    
    // Save order to localStorage
    const newOrder = {
      id: orderNum,
      date: new Date().toLocaleDateString('th-TH'),
      time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + ' น.',
      shirtType: orderData?.shirtType || '',
      items: orderData?.quantities ? Object.entries(orderData.quantities)
        .filter(([_, qty]) => qty > 0)
        .map(([size, qty]) => `${size}: ${qty} ตัว`)
        .join(', ') : '',
      quantity: `${orderData?.totalQuantity || 0} ตัว`,
      price: `฿${orderData?.shirtPrice?.toLocaleString() || '0'}`,
      shipping: `฿${orderData?.shippingCost?.toLocaleString() || '0'}`,
      total: `฿${orderData?.totalPrice?.toLocaleString() || '0'}`,
      status: 'รอการชำระเงิน',
      needDelivery: needDelivery
    };
    
    const existingOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    existingOrders.unshift(newOrder);
    localStorage.setItem('orderHistory', JSON.stringify(existingOrders));
    
    setShowConfirmPopup(false);
    setShowSuccessPopup(true);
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
                  <Link href="/order-history" className={styles.dropdownLabel}>
                    <Image src="/icons/delivery-truck.png" alt="" width={16} height={16} style={{marginRight: '8px'}} />
                    ประวัติสั่งซื้อเสื้อ
                  </Link>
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
            <div className={`${styles.stepNumber} ${styles.stepCompleted}`}>1</div>
            <span className={`${styles.stepText} ${styles.stepTextCompleted}`}>ข้อมูลผู้สั่งซื้อ</span>
          </div>
          <div className={styles.stepLine}></div>
          <div className={styles.step}>
            <div className={`${styles.stepNumber} ${styles.stepActive}`}>2</div>
            <span className={`${styles.stepText} ${styles.stepTextActive}`}>เลือกแบบและขนาดเสื้อ</span>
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
                <h3 className={styles.priceTitle}>เสื้อเฉลิมฉลอง 243 ปี<br />แบบโปโลเชิร์ต</h3>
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
              <h2 className={styles.formTitle}>เลือกแบบและขนาดเสื้อ</h2>
              
              {/* Shirt Type Selection */}
              <div className={styles.typeSelection}>
                <h3>เลือกรูปแบบเสื้อ</h3>
                <div className={styles.typeOptions}>
                  <label className={`${styles.typeOption} ${selectedType === 'normal' ? styles.selected : ''}`}>
                    <input
                      type="radio"
                      name="shirtType"
                      value="normal"
                      checked={selectedType === 'normal'}
                      onChange={(e) => setSelectedType(e.target.value)}
                    />
                    <div className={styles.typeContent}>
                      <h4>เสื้อสีปกติ</h4>
                      <p>เสื้อเฉลิมฉลองเมือง 243 ปี<br />แบบโปโลเชิร์ต (สีปกติ)</p>
                    </div>
                  </label>
                  
                  <label className={`${styles.typeOption} ${selectedType === 'mourning' ? styles.selected : ''}`}>
                    <input
                      type="radio"
                      name="shirtType"
                      value="mourning"
                      checked={selectedType === 'mourning'}
                      onChange={(e) => setSelectedType(e.target.value)}
                    />
                    <div className={styles.typeContent}>
                      <h4>เสื้อไว้ทุกข์</h4>
                      <p>เสื้อเฉลิมฉลองเมือง 243 ปี<br />แบบโปโลเชิร์ต (สีไว้ทุกข์)</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Size Selection */}
              <div className={styles.sizeSelection}>
                <h3>เลือกขนาดและจำนวน</h3>
                <div className={styles.sizeGrid}>
                  {Object.entries(quantities).map(([size, qty]) => (
                    <div key={size} className={styles.sizeItem}>
                      <div className={styles.sizeLabel}>{size}</div>
                      <div className={styles.quantityControls}>
                        <button 
                          type="button"
                          onClick={() => updateQuantity(size, -1)}
                          disabled={qty === 0}
                          className={styles.quantityBtn}
                          title="ลดจำนวน"
                        >
                          −
                        </button>
                        <span className={styles.quantity}>{qty}</span>
                        <button 
                          type="button"
                          onClick={() => updateQuantity(size, 1)}
                          className={styles.quantityBtn}
                          title="เพิ่มจำนวน"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className={styles.orderSummary}>
                <h3>เลือกขนาดและจำนวนเสื้อ</h3>
                <div className={styles.summaryItem}>
                  <span>รูปแบบเสื้อ:</span>
                  <span>{selectedType === 'normal' ? 'เสื้อสีปกติ' : selectedType === 'mourning' ? 'เสื้อไว้ทุกข์' : '-'}</span>
                </div>
                <div className={styles.summaryItem}>
                  <span>ราคา:</span>
                  <span>198 บาท/ตัว</span>
                </div>
                <div className={styles.summaryItem}>
                  <span>จำนวนรวม:</span>
                  <span className={styles.highlight}>{getTotalQuantity()} ตัว</span>
                </div>
                <div className={styles.summaryItem}>
                  <span>ราคาเสื้อรวม:</span>
                  <span className={styles.highlight}>{calculatePrice().toLocaleString()} บาท</span>
                </div>
                <div className={styles.summaryItem}>
                  <span>ค่าจัดส่ง:</span>
                  <span>{getShippingCost().toLocaleString()} บาท</span>
                </div>
                <div className={`${styles.summaryItem} ${styles.totalPrice}`}>
                  <span>ราคารวมทั้งสิ้น:</span>
                  <span className={styles.totalAmount}>{getTotalPrice().toLocaleString()} บาท</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className={styles.buttonGroup}>
                <button
                  type="button"
                  onClick={handleOrderSubmit}
                  className={`${styles.primaryButton} ${!selectedType || getTotalQuantity() === 0 ? styles.buttonDisabled : styles.buttonReady} ${styles.shakeAnimation}`}
                  disabled={!selectedType || getTotalQuantity() === 0}
                >
                  <span className={styles.buttonIcon}>🛒</span>
                  สั่งซื้อเสื้อ ({getTotalQuantity()} ตัว)
                  <span className={styles.buttonArrow}>✨</span>
                </button>
                <Link href="/order">
                  <button type="button" className={`${styles.secondaryButton} ${styles.hoverEffect}`}>
                    <span className={styles.buttonIcon}>←</span>
                    กลับไปแก้ข้อมูล
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Confirmation Popup */}
      {showConfirmPopup && orderData && (
        <div className={styles.popupOverlay}>
          <div className={styles.popupContent}>
            <div className={styles.popupHeader}>
              <div className={styles.successIcon}>
                <div className={styles.checkmark}>✓</div>
              </div>
              <h3>ยืนยันการสั่งซื้อ</h3>
              <p className={styles.subtitle}>กรุณาตรวจสอบข้อมูลก่อนยืนยัน</p>
            </div>
            
            <div className={styles.popupBody} onClick={(e) => e.stopPropagation()}>
              <div 
                className={`${styles.infoCard} ${styles.tooltipContainer}`}
                onClick={() => setActiveTooltip(activeTooltip === 'customer' ? null : 'customer')}
              >
                <div className={styles.cardHeader}>
                  <span className={styles.cardIcon}>👤</span>
                  <h4>ข้อมูลลูกค้า</h4>
                  <span className={styles.hoverHint}>คลิกเพื่อดูรายละเอียด</span>
                </div>
                <div className={styles.infoSummary}>
                  <span className={styles.summaryText}>{orderData?.firstName || ''} {orderData?.lastName || ''}</span>
                  <span className={styles.summarySubtext}>{orderData?.phone || ''}</span>
                </div>
                
                <div className={`${styles.tooltip} ${activeTooltip === 'customer' ? styles.tooltipActive : ''}`}>
                  <div className={styles.tooltipContent}>
                    <div className={styles.tooltipHeader}>
                      <span className={styles.tooltipIcon}>👤</span>
                      <h5>ข้อมูลลูกค้า</h5>
                    </div>
                    <div className={styles.tooltipBody}>
                      <div className={styles.tooltipItem}>
                        <span className={styles.tooltipLabel}>ชื่อ-นามสกุล:</span>
                        <span className={styles.tooltipValue}>{orderData.firstName} {orderData.lastName}</span>
                      </div>
                      <div className={styles.tooltipItem}>
                        <span className={styles.tooltipLabel}>โทรศัพท์:</span>
                        <span className={styles.tooltipValue}>{orderData.phone}</span>
                      </div>
                      <div className={styles.tooltipItem}>
                        <span className={styles.tooltipLabel}>อีเมล:</span>
                        <span className={styles.tooltipValue}>{orderData.email || '---------------'}</span>
                      </div>
                      <div className={styles.tooltipItem}>
                        <span className={styles.tooltipLabel}>ที่อยู่:</span>
                        <span className={styles.tooltipValue}>{orderData.address || '---------------'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div 
                className={`${styles.infoCard} ${styles.tooltipContainer}`}
                onClick={() => setActiveTooltip(activeTooltip === 'product' ? null : 'product')}
              >
                <div className={styles.cardHeader}>
                  <span className={styles.cardIcon}>👕</span>
                  <h4>รายละเอียดสินค้า</h4>
                  <span className={styles.hoverHint}>คลิกเพื่อดูรายละเอียด</span>
                </div>
                <div className={styles.infoSummary}>
                  <span className={styles.typeTag}>{orderData?.shirtType === 'normal' ? 'เสื้อสีปกติ' : 'เสื้อไว้ทุกข์'}</span>
                  <div className={styles.sizeSummary}>
                    {orderData?.quantities && Object.entries(orderData.quantities).map(([size, qty]) => 
                      qty > 0 && <span key={size} className={styles.sizeTagSmall}>{size}: {qty}</span>
                    )}
                  </div>
                </div>
                
                <div className={`${styles.tooltip} ${activeTooltip === 'product' ? styles.tooltipActive : ''}`}>
                  <div className={styles.tooltipContent}>
                    <div className={styles.tooltipHeader}>
                      <span className={styles.tooltipIcon}>👕</span>
                      <h5>รายละเอียดสินค้า</h5>
                    </div>
                    <div className={styles.tooltipBody}>
                      <div className={styles.tooltipItem}>
                        <span className={styles.tooltipLabel}>รูปแบบเสื้อ:</span>
                        <span className={styles.tooltipValue}>{orderData.shirtType === 'normal' ? 'เสื้อสีปกติ' : 'เสื้อไว้ทุกข์'}</span>
                      </div>
                      <div className={styles.tooltipItem}>
                        <span className={styles.tooltipLabel}>ขนาดและจำนวน:</span>
                        <div className={styles.tooltipSizes}>
                          {Object.entries(orderData.quantities).map(([size, qty]) => 
                            qty > 0 && (
                              <div key={size} className={styles.tooltipSizeItem}>
                                <span className={styles.tooltipSizeName}>{size}</span>
                                <span className={styles.tooltipSizeQty}>{qty} ตัว</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className={styles.priceCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardIcon}>💰</span>
                  <h4>สรุปราคา</h4>
                </div>
                <div className={styles.priceBreakdown}>
                  <div className={styles.priceRow}>
                    <span>จำนวนรวม</span>
                    <span>{orderData.totalQuantity} ตัว</span>
                  </div>
                  <div className={styles.priceRow}>
                    <span>ราคาเสื้อ</span>
                    <span>฿{orderData.shirtPrice.toLocaleString()}</span>
                  </div>
                  <div className={styles.priceRow}>
                    <span>ค่าจัดส่ง</span>
                    <span>฿{orderData.shippingCost.toLocaleString()}</span>
                  </div>
                  <div className={styles.totalRow}>
                    <span>ราคารวมทั้งสิ้น</span>
                    <span className={styles.totalAmount}>฿{orderData.totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={styles.popupActions}>
              <button onClick={confirmOrder} className={styles.confirmBtn}>
                <span className={styles.btnIcon}>✨</span>
                ยืนยันสั่งซื้อ
                <span className={styles.btnArrow}>→</span>
              </button>
              <button onClick={() => setShowConfirmPopup(false)} className={styles.cancelBtn}>
                <span className={styles.btnIcon}>×</span>
                ยกเลิก
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showSuccessPopup && orderData && (
        <div className={styles.popupOverlay}>
          <div className={styles.successPopupContent}>
            <div className={styles.successHeader}>
              <div className={styles.successCheckIcon}>
                <div className={styles.checkmarkSuccess}>✓</div>
              </div>
              <h3>สั่งซื้อสำเร็จ!</h3>
            </div>
            
            <div className={styles.successBody}>
              <div className={styles.orderInfo}>
                <p><strong>หมายเลขคำสั่งซื้อ:</strong> {orderNumber}</p>
                <p><strong>จำนวนรวม:</strong> {orderData.totalQuantity} ตัว</p>
                <p><strong>ราคาเสื้อ:</strong> ฿{orderData.shirtPrice.toLocaleString()} บาท</p>
                <p><strong>ค่าจัดส่ง:</strong> ฿{orderData.shippingCost.toLocaleString()} บาท</p>
                <div className={styles.totalLine}>
                  <p><strong>ราคารวมทั้งสิ้น:</strong> <span className={styles.totalPriceSuccess}>฿{orderData.totalPrice.toLocaleString()} บาท</span></p>
                </div>
              </div>
              
              <div className={styles.successMessage}>
                <p>เจ้าหน้าที่จะติดต่อกลับเพื่อยืนยันการสั่งซื้อและแจ้งวิธีการชำระเงินใน 24 ชั่วโมง</p>
              </div>
            </div>
            
            <div className={styles.successActions}>
              <Link href="/order-history">
                <button 
                  onClick={() => {
                    setShowSuccessPopup(false);
                    setActiveTooltip(null);
                  }}
                  className={styles.successBtn}
                >
                  <span className={styles.btnIcon}>🎉</span>
                  ดูประวัติการสั่งซื้อ
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}