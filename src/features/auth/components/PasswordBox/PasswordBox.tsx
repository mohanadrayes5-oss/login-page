import React, { useState } from 'react';
import { Key } from 'lucide-react';
import './PasswordBox.css';

interface PasswordBoxProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  onForgotPassword?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  id?: string;
}

export default function PasswordBox({
  value,
  onChange,
  placeholder = '••••••••',
  label = 'كلمة المرور',
  error,
  onForgotPassword,
  id = 'password-input-field'
}: PasswordBoxProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleToggleShow = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className="password-box-container">
      <div className="password-label-row">
        {onForgotPassword ? (
          <a
            href="#forgot-password"
            onClick={onForgotPassword}
            className="forgot-password-link text-xs font-semibold"
          >
            نسيت كلمة المرور؟
          </a>
        ) : (
          <span className="text-xs text-[#4edea3]/80 hover:text-[#4edea3] cursor-pointer">
            نسيت كلمة المرور؟
          </span>
        )}
        
        <label htmlFor={id} className="password-label">
          {label}
        </label>
      </div>

      <div className={`password-input-wrapper ${isFocused ? 'focused' : ''} ${error ? 'border-red-500/50' : ''}`}>
        {/* Toggle view button */}
        <button
          type="button"
          onClick={handleToggleShow}
          className="toggle-visibility-btn focus:outline-none"
          title={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
        >
          {showPassword ? (
            /* Eye Off SVG */
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-[18px] h-[18px]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
            </svg>
          ) : (
            /* Import / Draw Eye SVG (Using the eye-icon.svg structure) */
            <img src="/src/assets/icons/eye-icon.svg" className="w-[18px] h-[18px] opacity-70 hover:opacity-100" alt="إظهار" />
          )}
        </button>

        <input
          id={id}
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="password-input flex-grow focus:ring-0 focus:outline-none"
          required
        />
        <Key className="password-icon w-5 h-5 ml-2 mr-1" />
      </div>

      {error && (
        <span className="text-red-400 text-xs font-medium px-1 text-right mt-1 animate-pulse">
          {error}
        </span>
      )}
    </div>
  );
}
