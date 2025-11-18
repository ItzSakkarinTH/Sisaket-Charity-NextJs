'use client';

import { useState, useEffect } from 'react';
import { Eye, EyeOff, Shield, Mail, Lock, ArrowRight, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import styles from './admin-login.module.css';
import ImageLogo from "../../components/ui/ImageLogo";
import { validateAdminLogin } from '../../lib/admin-config';

export default function AdminLoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isValid, setIsValid] = useState({ email: false, password: false });

  useEffect(() => {
    setIsValid({
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email),
      password: formData.password.length >= 6
    });
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid.email || !isValid.password) {
      setError('กรุณากรอกข้อมูลให้ถูกต้อง');
      return;
    }
    
    setError('');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      
      const loginResult = validateAdminLogin(formData.email, formData.password);
      
      if (loginResult.success) {
        localStorage.setItem('admin', JSON.stringify(loginResult.admin));
        alert(`ยินดีต้อนรับ ${loginResult.admin.name}!`);
        // window.location.href = '/admin-dashboard';
      } else {
        setError('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
      }
    }, 1500);
  };

  return (
    <div className={styles.loginBackground}>
      <div className={styles.particles}></div>
      <div className={styles.cardWrapper}>
        <div className={styles.card}>
          <div className={styles.logoSection}>
            <div className={styles.logoContainer}>
              <Link href="/">
                <ImageLogo
                  src="/images/site-logo.png"
                  alt="หอการค้าจังหวัดศรีสะเกษ"
                  width={120}
                  height={38}
                  className={styles.logoImage}
                />
              </Link>
            </div>
            <div className={styles.adminBadge}>
              <Shield className={styles.shieldIcon} />
              <span>Admin Portal</span>
            </div>
            <h1 className={styles.title}>ระบบจัดการแอดมิน</h1>
            <p className={styles.subtitle}>เข้าสู่ระบบเพื่อจัดการข้อมูล</p>
          </div>

          {error && (
            <div className={styles.error}>
              <div className={styles.errorIcon}>⚠️</div>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <Mail className={styles.inputIcon} />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`${styles.input} ${isValid.email ? styles.inputValid : ''}`}
                  placeholder="admin@example.com"
                  required
                />
                {isValid.email && <CheckCircle className={styles.validIcon} />}
              </div>
            </div>

            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <Lock className={styles.inputIcon} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={`${styles.input} ${isValid.password ? styles.inputValid : ''}`}
                  placeholder="รหัสผ่าน (อย่างน้อย 6 ตัวอักษร)"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={styles.togglePassword}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                {isValid.password && <CheckCircle className={styles.validIcon} />}
              </div>
            </div>

            <div className={styles.options}>
              <label className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className={styles.checkmark}></span>
                จดจำการเข้าสู่ระบบ
              </label>
              <Link href="/forgot-password" className={styles.forgotLink}>
                ลืมรหัสผ่าน?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading || !isValid.email || !isValid.password}
              className={`${styles.submitButton} ${loading ? styles.loading : ''}`}
            >
              {loading ? (
                <div className={styles.spinner}></div>
              ) : (
                <>
                  <span>เข้าสู่ระบบ</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className={styles.footer}>
            <Link href="/" className={styles.backLink}>
              ← กลับไปหน้าแรก
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}