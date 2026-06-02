import React from 'react';
import './AuthLayout.css';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="auth-layout-container" dir="rtl">
      {/* Outer Wrapper with Shadow and Rounded Corners matching Geometric Balance */}
      <div className="auth-card-wrapper">
        
        {/* Sidebar Panel (sidebar-gradient + geometric-pattern) */}
        <div className="sidebar-gradient-panel text-white">
          <div className="geometric-pattern" />
          
          <div className="sidebar-content">
            <div className="logo-box">
              <div className="circular-logo-inner" />
            </div>
            
            <div className="sidebar-text-group">
              <h1 className="sidebar-main-title">نظام الإدارة المتكامل</h1>
              <p className="sidebar-subtitle">
                قم بتسجيل الدخول للوصول إلى لوحة التحكم والبيانات الخاصة بالموظفين والمشاريع.
              </p>
            </div>
            
            <div className="sidebar-footer">
              &copy; 2026 جميع الحقوق محفوظة لمدير العمل.
            </div>
          </div>
        </div>

        {/* Login Page Form Container */}
        <div className="form-page-container">
          <div className="form-content-inner">
            {/* Header text */}
            <div className="form-header-box">
              <h2 className="form-title">مرحباً بك مجدداً</h2>
              <p className="form-subtitle">الرجاء إدخال بياناتك للمتابعة</p>
            </div>

            {/* Content Slot / Children (LoginForm) */}
            {children}
            
            {/* Footer Support info */}
            <div className="form-footer-support">
              <p className="support-text animate-fade-in">
                تواجه مشكلة في الدخول؟{' '}
                <a href="#support" className="support-link underline decoration-2 decoration-indigo-300">
                  تواصل مع الدعم الفني
                </a>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
