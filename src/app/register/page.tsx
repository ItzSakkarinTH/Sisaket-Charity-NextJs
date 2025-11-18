'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './register.module.css';
import ImageLogo from "../../components/ui/ImageLogo";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');

    // ตรวจสอบข้อมูลที่จำเป็น
    if (!formData.username.trim()) {
      setError('กรุณากรอกชื่อ-นามสกุล');
      return;
    }

    if (!formData.email.trim()) {
      setError('กรุณากรอกอีเมล');
      return;
    }

    // ตรวจสอบรูปแบบอีเมล
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('รูปแบบอีเมลไม่ถูกต้อง');
      return;
    }

    if (!formData.phone.trim()) {
      setError('กรุณากรอกเบอร์โทรศัพท์');
      return;
    }

    if (!formData.password) {
      setError('กรุณากรอกรหัสผ่าน');
      return;
    }

    if (formData.password.length < 6) {
      setError('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('รหัสผ่านไม่ตรงกัน');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || 'เกิดข้อผิดพลาดในการลงทะเบียน');
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.data));

      alert('ลงทะเบียนสำเร็จ!');
      
      // เปลี่ยนเส้นทางไปหน้าแรก
      router.push('/');
    } catch (err: any) {
      setError(err.message);
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = () => {
    alert('ลงทะเบียนด้วย Google');
  };

  return (
    <div className={styles.registerBackground}>
      <div className={styles.card}>
        {/* Logo Section */}
        <div className={styles.logoSection}>
          <div className={styles.logoContainer}>
            <div className={styles.logoIcon}>
              <Link href="/">
                <ImageLogo
                  src="/images/site-logo.png"
                  alt="หอการค้าจังหวัดศรีสะเกษ"
                  width={128}
                  height={40.5}
                  className={styles.logoImage}
                />
              </Link>
            </div>
          </div>
          <h2 className={styles.title}>สร้างบัญชีใหม่</h2>
          <p className={styles.subtitle}>
            มีบัญชีอยู่แล้ว ?{' '}
            <Link href="/login">
              <span className={styles.link}>เข้าสู่ระบบ</span>
            </Link>
          </p>
        </div>

        {/* Error Message */}
        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.form}>
          {/* Google Sign Up */}
          <button
            onClick={handleGoogleSignUp}
            className={`${styles.button} ${styles.buttonGoogle}`}
          >
              <svg className={styles.googleIcon} viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92..."
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            <span>ลงทะเบียนด้วย Google</span>
          </button>

          {/* Divider */}
          <div className={styles.divider}>
            <div className={styles.dividerLine}>
              <div className={styles.dividerLineInner}></div>
            </div>
            <div className={styles.dividerText}>
              <span className={styles.dividerTextInner}>หรือลงทะเบียนด้วยอีเมล</span>
            </div>
          </div>

          {/* Username */}
          <div className={styles.formGroup}>
            <label className={styles.label}>ชื่อ-นามสกุล</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className={styles.input}
              placeholder="กรอกชื่อ-นามสกุล"
            />
          </div>

          {/* Email */}
          <div className={styles.formGroup}>
            <label className={styles.label}>อีเมล</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={styles.input}
              placeholder="your@email.com"
            />
          </div>

          {/* Phone */}
          <div className={styles.formGroup}>
            <label className={styles.label}>เบอร์โทรศัพท์</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={styles.input}
              placeholder="0XX-XXX-XXXX"
            />
          </div>

          {/* Password */}
          <div className={styles.formGroup}>
            <label className={styles.label}>รหัสผ่าน</label>
            <div className={styles.inputWrapper}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className={`${styles.input} ${styles.inputWithIcon}`}
                placeholder="········"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={styles.iconButton}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <p className={styles.passwordHint}>รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร</p>
          </div>

          {/* Confirm Password */}
          <div className={styles.formGroup}>
            <label className={styles.label}>ยืนยันรหัสผ่าน</label>
            <div className={styles.inputWrapper}>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className={`${styles.input} ${styles.inputWithIcon}`}
                placeholder="········"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className={styles.iconButton}
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`${styles.button} ${styles.buttonPrimary}`}
          >
            {loading ? 'กำลังลงทะเบียน...' : 'ลงทะเบียน'}
          </button>

          {/* Footer */}
          <p className={styles.footerText}>
            การลงทะเบียนแสดงว่าคุณยอมรับ{' '}
            <span className={styles.link}>ข้อกำหนดการใช้งาน</span> และ{' '}
            <span className={styles.link}>นโยบายความเป็นส่วนตัว</span>
          </p>
        </div>
      </div>
    </div>
  );
}
