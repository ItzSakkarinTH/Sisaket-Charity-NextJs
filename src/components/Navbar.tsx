'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import ImageLogo from "../components/ui/ImageLogo";
import Link from 'next/link';
import styles from './nav.module.css';

interface User {
  username: string;
  email: string;
  role: string;
  image?: string;
}

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/login', { method: 'DELETE' });
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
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

        <div className={styles.navItems}>
          <Link href="/dashboard" className={styles.navLink}>หน้าแรก</Link>
          <Link href="/dashboard/order" className={styles.navLink}>สั่งซื้อเสื้อ</Link>
          <Link href="/dashboard/history" className={styles.navLink}>ประวัติการสั่งซื้อ</Link>
          {user?.role === 'admin' && (
            <Link href="/admin/orders" className={styles.adminLink}>จัดการคำสั่งซื้อ (Admin)</Link>
          )}
        </div>

        <div className={styles.userSection} ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className={styles.userButton}
          >
            <div className={styles.avatar}>
              {user?.image ? (
                <img src={user.image} alt={user.username} className={styles.avatarImage} />
              ) : (
                <span className={styles.avatarText}>
                  {user?.username?.charAt(0).toUpperCase() || 'U'}
                </span>
              )}
            </div>
            <span className={styles.username}>{user?.username || 'User'}</span>
            <span className={styles.arrow}>▼</span>
          </button>

          {showDropdown && (
            <div className={styles.dropdown}>
              <div className={styles.dropdownHeader}>
                <div className={styles.dropdownEmail}>{user?.email}</div>
                <div className={styles.dropdownRole}>
                  {user?.role === 'admin' ? 'ผู้ดูแลระบบ' : 'ผู้ใช้ทั่วไป'}
                </div>
              </div>
              
              <div className={styles.dropdownDivider}></div>
              
              <Link href="/dashboard" className={styles.dropdownItem}>🏠 หน้าแรก</Link>
              <Link href="/dashboard/order" className={styles.dropdownItem}>🛒 สั่งซื้อเสื้อ</Link>
              <Link href="/dashboard/history" className={styles.dropdownItem}>📋 ประวัติการสั่งซื้อ</Link>
              
              <div className={styles.dropdownDivider}></div>
              
              <button onClick={handleLogout} className={styles.logoutButton}>🚪 ออกจากระบบ</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
