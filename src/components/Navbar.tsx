'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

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
    // ดึงข้อมูล user จาก localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // ปิด dropdown เมื่อคลิกข้างนอก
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
      await fetch('/api/auth/login', {
        method: 'DELETE',
      });

      localStorage.removeItem('token');
      localStorage.removeItem('user');
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link href="/dashboard" style={styles.logo}>
          <div style={styles.logoIcon}>🎽</div>
          <span style={styles.logoText}>ศรีสะเกษ 243 ปี</span>
        </Link>

        <div style={styles.navItems}>
          <Link href="/dashboard" style={styles.navLink}>
            หน้าแรก
          </Link>
          
          <Link href="/dashboard/order" style={styles.navLink}>
            สั่งซื้อเสื้อ
          </Link>
          
          <Link href="/dashboard/history" style={styles.navLink}>
            ประวัติการสั่งซื้อ
          </Link>

          {user?.role === 'admin' && (
            <Link href="/admin/orders" style={styles.adminLink}>
              จัดการคำสั่งซื้อ (Admin)
            </Link>
          )}
        </div>

        <div style={styles.userSection} ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            style={styles.userButton}
          >
            <div style={styles.avatar}>
              {user?.image ? (
                <img src={user.image} alt={user.username} style={styles.avatarImage} />
              ) : (
                <span style={styles.avatarText}>
                  {user?.username?.charAt(0).toUpperCase() || 'U'}
                </span>
              )}
            </div>
            <span style={styles.username}>{user?.username || 'User'}</span>
            <span style={styles.arrow}>▼</span>
          </button>

          {showDropdown && (
            <div style={styles.dropdown}>
              <div style={styles.dropdownHeader}>
                <div style={styles.dropdownEmail}>{user?.email}</div>
                <div style={styles.dropdownRole}>
                  {user?.role === 'admin' ? 'ผู้ดูแลระบบ' : 'ผู้ใช้ทั่วไป'}
                </div>
              </div>
              
              <div style={styles.dropdownDivider}></div>
              
              <Link href="/dashboard" style={styles.dropdownItem}>
                🏠 หน้าแรก
              </Link>
              
              <Link href="/dashboard/order" style={styles.dropdownItem}>
                🛒 สั่งซื้อเสื้อ
              </Link>
              
              <Link href="/dashboard/history" style={styles.dropdownItem}>
                📋 ประวัติการสั่งซื้อ
              </Link>
              
              <div style={styles.dropdownDivider}></div>
              
              <button onClick={handleLogout} style={styles.logoutButton}>
                🚪 ออกจากระบบ
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  navbar: {
    background: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '16px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '20px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    color: '#2d3748',
  },
  logoIcon: {
    fontSize: '32px',
  },
  logoText: {
    fontSize: '20px',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
  },
  navItems: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  navLink: {
    color: '#4a5568',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '500',
    padding: '8px 16px',
    borderRadius: '8px',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
  },
  adminLink: {
    color: '#805ad5',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '600',
    padding: '8px 16px',
    borderRadius: '8px',
    background: '#f3e8ff',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
  },
  userSection: {
    position: 'relative',
  },
  userButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '8px 12px',
    background: 'transparent',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    overflow: 'hidden',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  avatarText: {
    color: 'white',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  username: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2d3748',
  },
  arrow: {
    fontSize: '12px',
    color: '#a0aec0',
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: '8px',
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
    minWidth: '250px',
    overflow: 'hidden',
  },
  dropdownHeader: {
    padding: '16px',
    background: '#f7fafc',
  },
  dropdownEmail: {
    fontSize: '14px',
    color: '#2d3748',
    fontWeight: '600',
    marginBottom: '4px',
  },
  dropdownRole: {
    fontSize: '12px',
    color: '#718096',
  },
  dropdownDivider: {
    height: '1px',
    background: '#e2e8f0',
  },
  dropdownItem: {
    display: 'block',
    padding: '12px 16px',
    color: '#2d3748',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'background 0.2s',
  },
  logoutButton: {
    width: '100%',
    padding: '12px 16px',
    background: 'transparent',
    border: 'none',
    color: '#e53e3e',
    fontSize: '14px',
    textAlign: 'left',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
};