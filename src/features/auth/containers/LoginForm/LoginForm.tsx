import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Check } from 'lucide-react';
import EmailBox from '../../components/EmailBox';
import PasswordBox from '../../components/PasswordBox';
import LoginButton from '../../components/LoginButton';
import RegisterButton from '../../components/RegisterButton';
import './LoginForm.css';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState('');
  const [generalSuccess, setGeneralSuccess] = useState('');

  // Form Validation
  const validateForm = () => {
    let isValid = true;
    setEmailError('');
    setPasswordError('');
    setGeneralError('');
    setGeneralSuccess('');

    if (!email) {
      setEmailError('الرجاء إدخال البريد الإلكتروني');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('صيغة البريد الإلكتروني غير صحيحة');
      isValid = false;
    }

    if (!password) {
      setPasswordError('الرجاء إدخال كلمة المرور');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('كلمة المرور يجب أن لا تقل عن 6 خانات');
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API call for the frontend page demo
    setTimeout(() => {
      // Simulate successful verification (For frontend visual perfection)
      if (email === 'admin@vaultguard.com' && password === 'admin123') {
        setGeneralSuccess('تمت عملية المصادقة بنجاح! جاري التوصيل بخوادم VaultGuard...');
        setIsSubmitting(false);
      } else {
        // If they enter any other correct format, let them sign in normally for the demo,
        // unless they enter invalid credentials specifically.
        if (password === 'wrongpass') {
          setGeneralError('اسم المستخدم أو كلمة المرور غير مطابقة للسجلات الآمنة');
          setIsSubmitting(false);
        } else {
          setGeneralSuccess('تم التحقق من بيانات الهوية الرقمية بأمان!');
          setIsSubmitting(false);
        }
      }
    }, 1800);
  };

  const handleForgotPassword = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setGeneralSuccess('');
    setGeneralError('تم إرسال رابط استعادة البيانات لبريدك الإلكتروني المسجل لدينا');
  };

  const handleRegister = () => {
    setGeneralSuccess('');
    setGeneralError('التسجيل المباشر معطل حالياً من قبل الإدارة. يرجى مراجعة مسؤول الأنظمة.');
  };

  return (
    <form onSubmit={handleSubmit} className="login-form-container">
      {/* Alert Messaging */}
      {generalError && (
        <div className="alert-message alert-error">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-400" />
          <p className="flex-grow">{generalError}</p>
        </div>
      )}

      {generalSuccess && (
        <div className="alert-message alert-success">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
          <p className="flex-grow">{generalSuccess}</p>
        </div>
      )}

      {/* Input Fields */}
      <div className="fields-wrapper">
        <EmailBox
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError('');
          }}
          error={emailError}
          placeholder="investor@vaultguard.com"
          label="البريد الإلكتروني التجاري"
        />

        <PasswordBox
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (passwordError) setPasswordError('');
          }}
          error={passwordError}
          onForgotPassword={handleForgotPassword}
          placeholder="••••••••"
          label="رمز المرور الآمن"
        />
      </div>

      {/* Options Row (Remember Me Checkbox) */}
      <div className="options-row mb-2">
        <label className="remember-me-label">
          <span className="font-sans">تذكر هذا الجهاز آمن</span>
          <div className="relative flex items-center">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="remember-checkbox sr-only"
              id="remember-me-chk"
            />
            <div className="custom-checkbox">
              <Check className="check-icon" />
            </div>
          </div>
        </label>
      </div>

      {/* Action Submit Button */}
      <LoginButton isLoading={isSubmitting} label="تسجيل الدخول الآمن" />

      {/* Divider */}
      <div className="divider-container">
        <div className="divider-line" />
        <span className="divider-text">مؤسسي</span>
        <div className="divider-line" />
      </div>

      {/* Alternate Navigation Create Account Button */}
      <RegisterButton onClick={handleRegister} label="إنشاء حساب بصفة شريك" />
    </form>
  );
}
