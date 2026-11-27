'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, LogIn, AlertCircle, Key } from 'lucide-react';

export default function CMSLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push('/cms');
      } else {
        setError(data.error || 'Email atau kata sandi salah. Silakan coba lagi.');
      }
    } catch {
      setError('Terjadi kendala koneksi server. Coba beberapa saat lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail('admin@leticiaarinbi.com');
    setPassword('admin123');
    setError(null);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F3ED',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        fontFamily: 'var(--font-body)',
        color: '#49382D'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '440px',
          background: '#FFFFFF',
          borderRadius: '12px',
          border: '1px solid #E8DED0',
          boxShadow: '0 20px 48px rgba(73, 56, 45, 0.08)',
          padding: '40px 36px'
        }}
      >
        {/* Brand Logo & Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '10px',
              background: '#49382D',
              color: '#F7F3ED',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
              fontFamily: 'var(--font-heading)',
              fontSize: '26px',
              marginBottom: '16px',
              boxShadow: '0 4px 16px rgba(73, 56, 45, 0.15)'
            }}
          >
            LA
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '26px',
              fontWeight: 600,
              color: '#49382D',
              margin: '0 0 8px'
            }}
          >
            CMS Administrator
          </h1>
          <p style={{ fontSize: '13px', color: '#8C7B6D', margin: 0, lineHeight: 1.5 }}>
            Masuk untuk mengelola karya, media unggahan, dan konten portofolio.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            style={{
              background: '#FFF5F5',
              border: '1px solid #F8D7DA',
              borderRadius: '6px',
              padding: '12px 16px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#DC3545',
              fontSize: '13px'
            }}
          >
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Email Input */}
          <div>
            <label
              htmlFor="email"
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 600,
                color: '#A88768',
                letterSpacing: '0.04em',
                marginBottom: '6px'
              }}
            >
              Email Administrator
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Mail
                size={16}
                color="#8C7B6D"
                style={{ position: 'absolute', left: '12px', pointerEvents: 'none' }}
              />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@leticiaarinbi.com"
                style={{
                  width: '100%',
                  padding: '11px 12px 11px 36px',
                  borderRadius: '6px',
                  border: '1px solid #E8DED0',
                  fontSize: '14px',
                  background: '#FFFFFF',
                  color: '#49382D',
                  outline: 'none',
                  transition: 'border-color 0.2s ease'
                }}
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label
              htmlFor="password"
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 600,
                color: '#A88768',
                letterSpacing: '0.04em',
                marginBottom: '6px'
              }}
            >
              Kata Sandi
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Lock
                size={16}
                color="#8C7B6D"
                style={{ position: 'absolute', left: '12px', pointerEvents: 'none' }}
              />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '11px 40px 11px 36px',
                  borderRadius: '6px',
                  border: '1px solid #E8DED0',
                  fontSize: '14px',
                  background: '#FFFFFF',
                  color: '#49382D',
                  outline: 'none',
                  transition: 'border-color 0.2s ease'
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  color: '#8C7B6D'
                }}
                aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '13px',
              borderRadius: '6px',
              background: '#49382D',
              color: '#F7F3ED',
              border: 'none',
              fontSize: '14px',
              fontWeight: 500,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.75 : 1,
              transition: 'background 0.2s ease, transform 0.2s ease',
              marginTop: '4px'
            }}
          >
            <LogIn size={16} />
            <span>{loading ? 'Memverifikasi...' : 'Masuk ke Dashboard'}</span>
          </button>
        </form>

        {/* Demo Credentials Box */}
        <div
          style={{
            marginTop: '28px',
            padding: '14px 16px',
            borderRadius: '6px',
            background: '#F7F3ED',
            border: '1px solid #E8DED0',
            fontSize: '12px',
            color: '#8C7B6D'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontWeight: 600, color: '#49382D', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Key size={13} color="#A88768" />
              <span>Akun Default CMS:</span>
            </span>
            <button
              type="button"
              onClick={handleFillDemo}
              style={{
                background: 'none',
                border: 'none',
                color: '#A88768',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '11px',
                padding: 0,
                textDecoration: 'underline'
              }}
            >
              Gunakan Akun Ini
            </button>
          </div>
          <p style={{ margin: '2px 0' }}>Email: <code style={{ color: '#49382D' }}>admin@leticiaarinbi.com</code></p>
          <p style={{ margin: '2px 0' }}>Password: <code style={{ color: '#49382D' }}>admin123</code></p>
        </div>

        {/* Back to Home Link */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '13px',
              color: '#8C7B6D',
              textDecoration: 'none',
              transition: 'color 0.2s ease'
            }}
          >
            <ArrowLeft size={14} />
            <span>Kembali ke Website Portofolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
