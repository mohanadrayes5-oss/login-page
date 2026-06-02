import React from 'react';
import { Lock } from 'lucide-react';
import './LoginButton.css';

interface LoginButtonProps {
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  label?: string;
}

export default function LoginButton({
  isLoading = false,
  disabled = false,
  onClick,
  label = 'تسجيل الدخول'
}: LoginButtonProps) {
  return (
    <div className="login-btn-container">
      <button
        type="submit"
        disabled={disabled || isLoading}
        onClick={onClick}
        className="login-submit-btn focus:outline-none focus:ring-2 focus:ring-[#4edea3]/50 focus:ring-offset-2 focus:ring-offset-black"
      >
        {isLoading ? (
          <span className="spinner-icon" aria-hidden="true" />
        ) : (
          <Lock className="w-[18px] h-[18px]" />
        )}
        <span>{isLoading ? 'جاري التحقق...' : label}</span>
      </button>
    </div>
  );
}
